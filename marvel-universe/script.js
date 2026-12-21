const API_URL = "https://akabab.github.io/superhero-api/api/all.json"
const REQUEST_TIMEOUT_MS = 12000

const container = document.getElementById("cards-grid")
const countBadge = document.getElementById("hero-count")

let activeRequestId = 0
let activeController = null

const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]))

const textOr = (value, fallback) => {
    if (Array.isArray(value)) {
        const items = value.map((item) => textOr(item, "")).filter(Boolean)
        return items.length > 0 ? items.join(", ") : fallback
    }
    if (value && typeof value === "object") return fallback
    const text = value === null || value === undefined ? "" : String(value).trim()
    return text || fallback
}

const isUrl = (value) => typeof value === "string" && /^https?:\/\/\S+$/i.test(value.trim())

const pickImageUrl = (images) => {
    const candidates = [images?.lg, images?.md, images?.sm, images?.xs]
    for (const candidate of candidates) {
        if (isUrl(candidate)) return candidate.trim()
    }
    return null
}

const fallbackImage = (name) => {
    const initials = escapeHtml((name || "?").trim().slice(0, 2).toUpperCase())
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#151515"/><circle cx="160" cy="98" r="42" fill="#1d1d1d" stroke="#e62429" stroke-opacity="0.6" stroke-width="2"/><text x="160" y="109" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#ffffff" text-anchor="middle">${initials}</text><text x="160" y="176" font-family="Arial, sans-serif" font-size="15" fill="#b3b3b3" text-anchor="middle">Imagem indisponível</text></svg>`
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const alignmentInfo = (alignment) => {
    const value = textOr(alignment, "").toLowerCase()
    if (value === "good") {
        return { label: "Herói", className: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300" }
    }
    if (value === "bad") {
        return { label: "Vilão", className: "border-marvel/40 bg-marvel/10 text-marvel" }
    }
    if (value === "neutral") {
        return { label: "Neutro", className: "border-gold/40 bg-gold/10 text-gold" }
    }
    return { label: "Alinhamento não informado", className: "border-line bg-surface text-muted" }
}

const renderLoading = () => {
    container.setAttribute("aria-busy", "true")
    container.innerHTML = `
        <div class="col-span-full flex flex-col items-center gap-4 rounded-[15px] border-2 border-marvel/50 bg-card px-6 py-14 text-center" role="status" aria-live="polite">
            <span class="h-9 w-9 animate-spin rounded-full border-2 border-line border-t-marvel motion-reduce:animate-none" aria-hidden="true"></span>
            <p class="text-[1rem] font-semibold text-muted">Carregando heróis e vilões da Marvel…</p>
        </div>
    `
}

const renderError = (message, detail) => {
    container.removeAttribute("aria-busy")
    container.innerHTML = `
        <div class="col-span-full flex flex-col items-center gap-4 rounded-[15px] border-2 border-marvel/50 bg-card px-6 py-12 text-center" role="alert">
            <p class="text-[1.15rem] font-bold text-marvel">Não foi possível carregar os personagens</p>
            <p class="max-w-[560px] text-[0.95rem] text-muted">${escapeHtml(message)}</p>
            <p class="text-[0.75rem] font-semibold uppercase tracking-[1.2px] text-muted/80">${escapeHtml(detail)}</p>
            <button type="button" data-retry class="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-marvel px-6 py-3 text-[0.95rem] font-bold text-white transition duration-200 hover:bg-marvel-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-card">Tentar novamente</button>
        </div>
    `
    container.querySelector("[data-retry]").addEventListener("click", loadHeroes)
}

const renderEmpty = () => {
    container.removeAttribute("aria-busy")
    container.innerHTML = `
        <p class="col-span-full rounded-[15px] border-2 border-marvel/50 bg-card px-6 py-12 text-center text-[0.95rem] text-muted" role="status">
            Nenhum personagem da Marvel Comics foi encontrado na resposta da API.
        </p>
    `
}

const createCard = (hero) => {
    const name = textOr(hero?.name, "Personagem sem nome")
    const publisher = textOr(hero?.biography?.publisher, "Editora não informada")
    const alignment = alignmentInfo(hero?.biography?.alignment)
    const intelligence = textOr(hero?.powerstats?.intelligence, "N/D")
    const strength = textOr(hero?.powerstats?.strength, "N/D")
    const speed = textOr(hero?.powerstats?.speed, "N/D")
    const imageUrl = pickImageUrl(hero?.images)
    const fallback = fallbackImage(name)

    const card = document.createElement("article")
    card.className = "flex flex-col rounded-[10px] border-2 border-marvel/40 bg-card p-3 shadow-[0_0_15px_rgba(230,36,41,0.2)] transition duration-300 hover:-translate-y-1 hover:border-marvel hover:shadow-glow sm:rounded-[15px] sm:p-4"
    card.innerHTML = `
        <div class="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-line bg-surface">
            <img src="${escapeHtml(imageUrl || fallback)}" alt="Imagem de ${escapeHtml(name)}" loading="lazy" decoding="async" class="h-full w-full object-contain object-top">
        </div>

        <div class="mt-4 flex flex-1 flex-col gap-2">
            <h3 class="text-[1rem] font-bold leading-[1.15] text-marvel sm:text-[1.15rem]">${escapeHtml(name)}</h3>
            <p class="text-[0.8rem] font-semibold uppercase tracking-[0.8px] text-muted">${escapeHtml(publisher)}</p>
            <span class="inline-flex w-fit items-center rounded-full border px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.8px] ${alignment.className}">${escapeHtml(alignment.label)}</span>

            <dl class="mt-1 grid grid-cols-3 gap-2 text-center">
                <div class="rounded-md border border-line bg-surface/70 px-1 py-2">
                    <dt class="text-[0.62rem] font-semibold uppercase tracking-[0.4px] text-muted">Inteligência</dt>
                    <dd class="text-[0.95rem] font-bold text-fg">${escapeHtml(intelligence)}</dd>
                </div>
                <div class="rounded-md border border-line bg-surface/70 px-1 py-2">
                    <dt class="text-[0.62rem] font-semibold uppercase tracking-[0.4px] text-muted">Força</dt>
                    <dd class="text-[0.95rem] font-bold text-fg">${escapeHtml(strength)}</dd>
                </div>
                <div class="rounded-md border border-line bg-surface/70 px-1 py-2">
                    <dt class="text-[0.62rem] font-semibold uppercase tracking-[0.4px] text-muted">Velocidade</dt>
                    <dd class="text-[0.95rem] font-bold text-fg">${escapeHtml(speed)}</dd>
                </div>
            </dl>
        </div>
    `

    const image = card.querySelector("img")
    image.addEventListener("error", () => {
        if (image.dataset.fallbackApplied === "true") return
        image.dataset.fallbackApplied = "true"
        image.src = fallback
        image.alt = `Imagem de ${name} indisponível`
    })

    return card
}

const renderCards = (heroes) => {
    container.removeAttribute("aria-busy")
    container.innerHTML = ""

    if (countBadge) countBadge.textContent = `${heroes.length} personagens Marvel`

    const fragment = document.createDocumentFragment()
    heroes.forEach((hero) => fragment.appendChild(createCard(hero)))
    container.appendChild(fragment)
}

const describeError = (error) => {
    if (error?.name === "AbortError") {
        return {
            message: `A API demorou mais de ${REQUEST_TIMEOUT_MS / 1000} segundos para responder. Nenhum dado foi exibido.`,
            detail: "Tempo esgotado"
        }
    }
    if (error?.kind === "http") {
        return {
            message: `A API respondeu com erro (HTTP ${error.status}). Os personagens não foram carregados.`,
            detail: `Erro HTTP ${error.status}`
        }
    }
    if (error instanceof TypeError) {
        return {
            message: "Não foi possível conectar à API. Verifique sua conexão e tente novamente.",
            detail: "Falha de rede"
        }
    }
    return {
        message: "Ocorreu um erro inesperado ao montar a lista de personagens.",
        detail: "Erro de execução"
    }
}

async function loadHeroes() {
    const requestId = ++activeRequestId
    activeController?.abort()
    activeController = new AbortController()
    const controller = activeController
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    renderLoading()

    try {
        const response = await fetch(API_URL, {
            signal: controller.signal,
            headers: { Accept: "application/json" }
        })

        if (requestId !== activeRequestId) return

        if (!response.ok) {
            const error = new Error(`HTTP ${response.status}`)
            error.kind = "http"
            error.status = response.status
            throw error
        }

        const allHeroes = await response.json()
        if (requestId !== activeRequestId) return

        if (!Array.isArray(allHeroes)) {
            renderError("A resposta da API veio em um formato inesperado.", "Contrato da API")
            return
        }

        const marvelHeroes = allHeroes
            .filter((hero) => hero?.biography?.publisher === "Marvel Comics")
            .sort((a, b) => textOr(a?.name, "").localeCompare(textOr(b?.name, "")))

        if (marvelHeroes.length === 0) {
            renderEmpty()
            return
        }

        renderCards(marvelHeroes)
    } catch (error) {
        if (requestId !== activeRequestId) return
        const { message, detail } = describeError(error)
        renderError(message, detail)
        console.error("Falha ao carregar a Superhero API:", error)
    } finally {
        clearTimeout(timeout)
    }
}

loadHeroes()
