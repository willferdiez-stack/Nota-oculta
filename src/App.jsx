import { useEffect, useState } from 'react'
import PerfumCard from './components/PerfumCard'
import apiConfig from './data/data.json'
import './App.css';
import Header from './components/Header.jsx';
import PerfumDetail from './pages/PerfumDetail'
import './pages/PerfumDetail.css'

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
  return (
    <main className="muestra">
      <Header />
      <p className="etiqueta">Perfumes que conectan contigo</p>

      <h1 className="titulo-portada">
        Descubre
        <br />
        tu esencia.
      </h1>

      <p className="texto-intro">
        Tu ánimo, la estación, ese plan especial.
        Descubre una fragancia para lo que quieres vivir.
      </p>

      <div className="muestra__botones">
        <button type="button" className="boton boton--claro">
          Encontrar mi fragancia
        </button>

        <button type="button" className="boton boton--contorno-claro">
          Explorar perfumes
        </button>
      </div>
    </main>
  );
}

export default App;
