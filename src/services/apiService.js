import apiConfig from '../data/data.json'

const {
    apiKey: RAPIDAPI_KEY = '',
    host: RAPIDAPI_HOST = '',
    baseUrl: RAW_BASE_URL = '',
    searchPath: SEARCH_PATH = '/indexes/fragrances_en/search',
    limit: SEARCH_LIMIT = 20,
} = apiConfig.api || {}

const API_BASE = RAW_BASE_URL.replace(/\/$/, '')

export const PERFUMES_POR_PAGINA = SEARCH_LIMIT

function getRapidApiHeaders() {
    return {
        'Content-Type': 'application/json',
        'x-rapidapi-key': RAPIDAPI_KEY,
        'x-rapidapi-host': RAPIDAPI_HOST,
    }
}

function normalizarPerfume(item, index) {
    const house =
        typeof item?.brand === 'string'
            ? item.brand
            : item?.brand?.name || item?.house || 'Marca desconocida'

    const family =
        item?.family ||
        item?.accords?.[0]?.name ||
        item?.mainAccord ||
        ''

    const imageUrl =
        typeof item?.image === 'string'
            ? item.image
            : item?.image?.url ||
            item?.image?.imageData?.base64 ||
            item?.imageUrl ||
            item?.thumbnail ||
            ''

    const perfumers = Array.isArray(item?.perfumers)
        ? item.perfumers.map((p) => p?.name).filter(Boolean).join(', ')
        : ''

    return {
        id: item?.id ?? item?._id ?? item?.slug ?? index,
        name: item?.name || item?.title || 'Fragancia sin nombre',
        house,
        family,
        perfumers,
        image: imageUrl,
        page: item?.url || item?.page || item?.webUrl || '',
        raw: item,
    }
}

// Consulta la API y devuelve los perfumes o un error.
export async function fetchPerfumes(
    signal,
    texto = '',
    limite = SEARCH_LIMIT,
    offset = 0
) {
    try {
        // Evita que la pantalla se quede cargando si la API no responde.
        const tiempoLimite = AbortSignal.timeout(15000);
        const requestSignal = signal
            ? AbortSignal.any([signal, tiempoLimite])
            : tiempoLimite;

        const response = await fetch(`${API_BASE}${SEARCH_PATH}`, {
            method: 'POST',
            headers: getRapidApiHeaders(),
            signal: requestSignal,
            body: JSON.stringify({
                q: texto,
                filter: 'status = published',
                sort: ['popularityScore:desc'],
                limit: limite,
                offset,
            }),
        });

        if (!response.ok) {
            throw new Error(`No se pudieron cargar los perfumes (${response.status})`);
        }

        const json = await response.json();

        // Adaptamos la respuesta al formato de nuestras tarjetas.
        const lista = Array.isArray(json)
            ? json
            : json.hits ?? json.results ?? json.data;

        if (!Array.isArray(lista)) {
            throw new Error('La API no ha devuelto una lista de perfumes');
        }

        return {
            data: lista.map((item, index) => normalizarPerfume(item, offset + index)),
        };
    } catch (error) {
        return {
            error: {
                name: error.name,
                message: error.name === 'TimeoutError'
                    ? 'La API ha tardado demasiado en responder. Recarga la página para volver a intentarlo.'
                    : error.message,
            },
        };
    }
}

export async function fetchAllPerfumes(signal, texto = '') {
    const perfumes = [];
    const ids = new Set();
    let offset = 0;

    while (true) {
        const result = await fetchPerfumes(
            signal,
            texto,
            PERFUMES_POR_PAGINA,
            offset
        );

        if (result.error) return result;
        if (result.data.length === 0) break;

        const nuevosPerfumes = result.data.filter((perfume) => {
            const id = String(perfume.id);
            if (ids.has(id)) return false;
            ids.add(id);
            return true;
        });

        if (offset > 0 && nuevosPerfumes.length === 0) {
            return {
                error: {
                    name: 'PaginationError',
                    message: 'La API no avanzó al solicitar la siguiente página del catálogo.',
                },
            };
        }

        perfumes.push(...nuevosPerfumes);

        if (result.data.length < PERFUMES_POR_PAGINA) break;
        offset += result.data.length;
    }

    return { data: perfumes };
}
