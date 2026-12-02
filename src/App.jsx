import { useEffect, useState } from 'react'
import PerfumCard from './components/PerfumCard'
import apiConfig from './data/data.json'
import './App.css'

const {
  apiKey: RAPIDAPI_KEY = '',
  host: RAPIDAPI_HOST = '',
  baseUrl: RAW_BASE_URL = '',
  searchPath: SEARCH_PATH = '/indexes/fragrances_en/search',
  limit: SEARCH_LIMIT = 20,
} = apiConfig.api || {}

const API_BASE = RAW_BASE_URL.replace(/\/$/, '')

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

function App() {
  const [perfumes, setPerfumes] = useState([])
  const [query, setQuery] = useState('oud')
  const [lede, setLede] = useState('')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  async function buscarPerfumes(termino) {
    const texto = termino.trim()
    if (!texto) return

    if (!RAPIDAPI_KEY || !RAPIDAPI_HOST || !API_BASE) {
      setError('Configura apiKey, host y baseUrl en src/data/data.json.')
      setPerfumes([])
      return
    }

    try {
      setCargando(true)
      setError(null)

      const normalizedSearchPath = SEARCH_PATH.startsWith('/')
        ? SEARCH_PATH
        : `/${SEARCH_PATH}`

      const url = `${API_BASE}${normalizedSearchPath}`
      const response = await fetch(url, {
        method: 'POST',
        headers: getRapidApiHeaders(),
        body: JSON.stringify({
          q: texto,
          filter: 'status = published',
          sort: ['popularityScore:desc'],
          limit: SEARCH_LIMIT,
        }),
      })

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} en ${url}`)
      }

      const json = await response.json()
      const listaBruta = Array.isArray(json)
        ? json
        : json.hits || json.results || json.data || []

      const total = json.estimatedTotalHits ?? listaBruta.length
      setLede(
        listaBruta.length > 0
          ? `Mostrando ${listaBruta.length} de ${total} resultados`
          : ''
      )
      setPerfumes(listaBruta.map(normalizarPerfume))
    } catch (err) {
      setError(`No se pudieron cargar los perfumes: ${err.message}`)
      setPerfumes([])
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    buscarPerfumes(query)
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    buscarPerfumes(query)
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Nota Oculta</h1>
        <p>Buscador de pirámides olfativas con Fragrance API (RapidAPI)</p>
      </header>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Busca un perfume (ej. Layton, Aventus, vainilla, oud...)"
        />
        <button type="submit" disabled={cargando}>
          {cargando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {lede && !cargando && !error && (
        <p className="status-msg">{lede}</p>
      )}

      {cargando && <p className="status-msg">Cargando fragancias...</p>}
      {error && <div className="error-banner">{error}</div>}

      {!cargando && !error && (
        <section className="results-grid">
          {perfumes.length > 0 ? (
            perfumes.map((perfume, index) => (
              <PerfumCard
                key={perfume.id ?? index}
                perfume={perfume}
              />
            ))
          ) : (
            <p className="status-msg">No se encontraron perfumes.</p>
          )}
        </section>
      )}
    </main>
  )
}

export default App