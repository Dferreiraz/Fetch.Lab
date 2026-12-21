const API_URL = "https://ben10.fandom.com/api.php"
const REQUEST_TIMEOUT_MS = 12000
const RESULTS_PER_PAGE = 10

const container = document.getElementById("cards-grid")
const form = document.getElementById("search-form")
const input = document.getElementById("search-input")
const pagination = document.getElementById("pagination")
const prevButton = document.getElementById("prev-page")
const nextButton = document.getElementById("next-page")
const pageLabel = document.getElementById("page-label")

let activeRequestId = 0
let activeController = null
let currentTerm = ""
let currentOffset = 0
let nextOffset = null
let currentResultsCount = 0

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

const cleanSnippet = (value) => {
    const raw = textOr(value, "")
    if (!raw) return ""
    return raw
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/gi, " ")
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'")
        .replace(/&amp;/gi, "&")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .replace(/\s+/g, " ")
        .trim()
}

const fallbackImage = (title) => {
    const initials = escapeHtml((title || "?").trim().slice(0, 2).toUpperCase())
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#0d0d0d"/><ellipse cx="160" cy="102" rx="52" ry="58" fill="#00ff00" fill-opacity="0.85"/><circle cx="140" cy="96" r="10" fill="#000000"/><circle cx="180" cy="96" r="10" fill="#000000"/><path d="M132 132 Q160 152 188 132" stroke="#000000" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M146 48 L132 28" stroke="#00ff00" stroke-width="4" stroke-linecap="round"/><circle cx="130" cy="25" r="6" fill="#00ff00"/><path d="M174 48 L188 28" stroke="#00ff00" stroke-width="4" stroke-linecap="round"/><circle cx="190" cy="25" r="6" fill="#00ff00"/><text x="160" y="188" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#00ff00" text-anchor="middle">${initials}</text><text x="160" y="214" font-family="Arial, sans-serif" font-size="14" fill="#9db8a3" text-anchor="middle">Imagem indisponível</text></svg>`
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const buildSearchUrl = (term, offset) => {
    const params = new URLSearchParams({
        action: "query",
        list: "search",
        srsearch: term,
        srlimit: String(RESULTS_PER_PAGE),
        sroffset: String(offset),
        srprop: "snippet",
        format: "json",
        origin: "*"
    })
    return `${API_URL}?${params.toString()}`
}

const buildImagesUrl = (pageIds) => {
    const params = new URLSearchParams({
        action: "query",
        prop: "pageimages",
        piprop: "thumbnail",
        pithumbsize: "400",
        pageids: pageIds.join("|"),
        format: "json",
        origin: "*"
    })
    return `${API_URL}?${params.toString()}`
}

const fetchJson = async (url, signal) => {
    const response = await fetch(url, {
        signal,
        headers: { Accept: "application/json" }
    })

    if (!response.ok) {
        const error = new Error(`HTTP ${response.status}`)
        error.kind = "http"
        error.status = response.status
        throw error
    }

    return response.json()
}

const fetchThumbnails = async (items, signal) => {
    const pageIds = items
        .map((item) => item?.pageid)
        .filter((pageId) => pageId !== undefined && pageId !== null)
        .map(String)

    if (pageIds.length === 0) return new Map()

    try {
        const data = await fetchJson(buildImagesUrl(pageIds), signal)
        const thumbnails = new Map()
        Object.values(data?.query?.pages ?? {}).forEach((page) => {
            const source = page?.thumbnail?.source
            if (isUrl(source)) thumbnails.set(String(page.pageid), source.trim())
        })
        return thumbnails
    } catch {
        // A busca continua útil sem thumbnails: cada card usa o SVG local.
        return new Map()
    }
}

const renderInitial = (message = "Pesquise um alienígena para começar") => {
    container.removeAttribute("aria-busy")
    container.innerHTML = `
        <div class="col-span-full flex flex-col items-center gap-3 rounded-[15px] border-2 border-line bg-card px-6 py-14 text-center" role="status">
            <span class="flex h-16 w-16 items-center justify-center rounded-full border-4 border-omni bg-black text-[1.4rem] font-black text-omni" aria-hidden="true">10</span>
            <p class="text-[1.1rem] font-bold text-omni">${escapeHtml(message)}</p>
            <p class="max-w-[520px] text-[0.95rem] text-muted">Digite um nome como Heatblast, XLR8 ou Diamondhead.</p>
        </div>
    `
}

const renderLoading = () => {
    container.setAttribute("aria-busy", "true")
    container.innerHTML = `
        <div class="col-span-full flex flex-col items-center gap-4 rounded-[15px] border-2 border-omni/50 bg-card px-6 py-14 text-center" role="status" aria-live="polite">
            <span class="h-9 w-9 animate-spin rounded-full border-2 border-line border-t-omni motion-reduce:animate-none" aria-hidden="true"></span>
            <p class="text-[1rem] font-semibold text-muted">Pesquisando por “${escapeHtml(currentTerm)}”…</p>
        </div>
    `
}

const renderError = (message, detail) => {
    container.removeAttribute("aria-busy")
    pagination.hidden = true
    container.innerHTML = `
        <div class="col-span-full flex flex-col items-center gap-4 rounded-[15px] border-2 border-omni/50 bg-card px-6 py-12 text-center" role="alert">
            <p class="text-[1.15rem] font-bold text-omni">Não foi possível concluir a busca</p>
            <p class="max-w-[560px] text-[0.95rem] text-muted">${escapeHtml(message)}</p>
            <p class="text-[0.75rem] font-semibold uppercase tracking-[1.2px] text-muted/80">${escapeHtml(detail)}</p>
            <button type="button" data-retry class="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-omni px-6 py-3 text-[0.95rem] font-bold text-black transition duration-200 hover:bg-omni-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-omni focus-visible:ring-offset-2 focus-visible:ring-offset-card">Tentar novamente</button>
        </div>
    `
    container.querySelector("[data-retry]").addEventListener("click", () => loadResults(currentTerm, currentOffset))
}

const renderNoResults = (term) => {
    container.removeAttribute("aria-busy")
    container.innerHTML = `
        <p class="col-span-full rounded-[15px] border-2 border-line bg-card px-6 py-12 text-center text-[0.95rem] text-muted" role="status">
            Nenhum artigo encontrado para “${escapeHtml(term)}”. Tente outro termo.
        </p>
    `
}

const createCard = (item, thumbnails) => {
    const title = textOr(item?.title, "Artigo sem título")
    const wordcount = textOr(item?.wordcount, "")
    const snippetText = cleanSnippet(item?.snippet)
    const snippet = snippetText || `Artigo da Ben 10 Wiki${wordcount ? ` · ${wordcount} palavras` : ""}.`
    const thumbnail = textOr(thumbnails.get(String(item?.pageid)) ?? item?.thumbnail?.source, "")
    const fallback = fallbackImage(title)
    const articleUrl = `https://ben10.fandom.com/wiki/${encodeURI(title.replace(/ /g, "_"))}`

    const card = document.createElement("article")
    card.className = "flex flex-col rounded-[10px] border-2 border-omni/40 bg-card p-3 shadow-[0_0_15px_rgba(0,255,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-omni hover:shadow-glow sm:rounded-[15px] sm:p-4"
    card.innerHTML = `
        <div class="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-line bg-surface">
            <img src="${escapeHtml(isUrl(thumbnail) ? thumbnail : fallback)}" alt="Imagem de ${escapeHtml(title)}" loading="lazy" decoding="async" class="h-full w-full object-contain object-top">
        </div>

        <div class="mt-4 flex flex-1 flex-col gap-2">
            <h3 class="text-[1rem] font-bold leading-[1.2] text-omni sm:text-[1.1rem]">${escapeHtml(title)}</h3>
            <p class="line-clamp-2 text-[0.88rem] text-muted" title="${escapeHtml(snippet)}">${escapeHtml(snippet)}</p>
            <a href="${escapeHtml(articleUrl)}" target="_blank" rel="noopener noreferrer" class="mt-auto inline-flex min-h-[44px] items-center gap-2 self-start pt-2 text-[0.85rem] font-semibold text-fg underline decoration-omni/60 underline-offset-4 transition hover:text-omni focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-omni focus-visible:ring-offset-2 focus-visible:ring-offset-card">
                Ver artigo completo <span aria-hidden="true">↗</span>
            </a>
        </div>
    `

    const image = card.querySelector("img")
    image.addEventListener("error", () => {
        if (image.dataset.fallbackApplied === "true") return
        image.dataset.fallbackApplied = "true"
        image.src = fallback
        image.alt = `Imagem de ${title} indisponível`
    })

    return card
}

const updatePagination = () => {
    pagination.hidden = currentResultsCount === 0
    prevButton.disabled = currentOffset === 0
    nextButton.disabled = nextOffset === null
    pageLabel.textContent = `Página ${Math.floor(currentOffset / RESULTS_PER_PAGE) + 1}`
}

const renderCards = (items, thumbnails) => {
    container.removeAttribute("aria-busy")
    container.innerHTML = ""
    currentResultsCount = items.length

    const fragment = document.createDocumentFragment()
    items.forEach((item) => fragment.appendChild(createCard(item, thumbnails)))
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
            message: `A API respondeu com erro (HTTP ${error.status}). Os artigos não foram carregados.`,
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
        message: "Ocorreu um erro inesperado ao montar a lista de artigos.",
        detail: "Erro de execução"
    }
}

const syncUrl = (term) => {
    try {
        const url = new URL(window.location.href)
        url.searchParams.set("q", term)
        window.history.replaceState(null, "", url)
    } catch {
        // Em file:// alguns navegadores restringem history; a busca continua funcionando.
    }
}

async function loadResults(term, offset) {
    const requestId = ++activeRequestId
    activeController?.abort()
    activeController = new AbortController()
    const controller = activeController
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    currentTerm = term
    currentOffset = offset
    pagination.hidden = true
    renderLoading()

    try {
        const data = await fetchJson(buildSearchUrl(term, offset), controller.signal)
        if (requestId !== activeRequestId) return

        if (!data?.query || !Array.isArray(data.query.search)) {
            renderError("A resposta da API veio em um formato inesperado.", "Contrato da API")
            return
        }

        const items = data.query.search
        nextOffset = typeof data?.continue?.sroffset === "number" ? data.continue.sroffset : null

        if (items.length === 0) {
            currentResultsCount = 0
            renderNoResults(term)
            updatePagination()
            return
        }

        const thumbnails = await fetchThumbnails(items, controller.signal)
        if (requestId !== activeRequestId) return

        renderCards(items, thumbnails)
        updatePagination()
    } catch (error) {
        if (requestId !== activeRequestId) return
        const { message, detail } = describeError(error)
        renderError(message, detail)
        console.error("Falha ao carregar a Ben 10 Fandom API:", error)
    } finally {
        clearTimeout(timeout)
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault()
    const term = input.value.trim()

    if (!term) {
        input.focus()
        renderInitial("Digite um nome de alienígena para pesquisar")
        pagination.hidden = true
        return
    }

    syncUrl(term)
    loadResults(term, 0)
})

prevButton.addEventListener("click", () => {
    if (currentOffset === 0) return
    loadResults(currentTerm, Math.max(0, currentOffset - RESULTS_PER_PAGE))
})

nextButton.addEventListener("click", () => {
    if (nextOffset === null) return
    loadResults(currentTerm, nextOffset)
})

const initialTerm = textOr(new URLSearchParams(window.location.search).get("q"), "")
if (initialTerm) {
    input.value = initialTerm
    loadResults(initialTerm, 0)
} else {
    renderInitial()
}
