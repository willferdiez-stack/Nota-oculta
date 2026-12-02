import { useState } from 'react'

function extraerNombresNotas(lista) {
  if (!Array.isArray(lista)) return []
  return lista
    .map((n) => (typeof n === 'string' ? n : n?.name))
    .filter(Boolean)
}

function construirDetalle(raw = {}) {
  const top = extraerNombresNotas(
    raw.topNotes || raw.pyramid?.top || raw.notes_top || raw.top
  )
  const heart = extraerNombresNotas(
    raw.middleNotes ||
    raw.heartNotes ||
    raw.pyramid?.heart ||
    raw.notes_middle ||
    raw.middle ||
    raw.heart
  )
  const base = extraerNombresNotas(
    raw.baseNotes || raw.pyramid?.base || raw.notes_base || raw.base
  )
  const generalNotes = extraerNombresNotas(raw.notes)

  return {
    concentration: raw.concentration || raw.type || '',
    character: raw.description || raw.character || '',
    pyramid: { top, heart, base },
    generalNotes,
  }
}

export default function PerfumCard({ perfume }) {
  const [mostrarNotas, setMostrarNotas] = useState(false)
  const detalle = construirDetalle(perfume.raw)

  const tienePiramide =
    detalle.pyramid.top.length > 0 ||
    detalle.pyramid.heart.length > 0 ||
    detalle.pyramid.base.length > 0

  const tieneAlgunaNota = tienePiramide || detalle.generalNotes.length > 0

  return (
    <article className="perfume-card">
      <div className="perfume-body">
        {perfume.image && (
          <img
            src={perfume.image}
            alt={perfume.name}
            className="perfume-img"
            loading="lazy"
          />
        )}

        <div className="perfume-meta">
          <span className="perfume-brand">{perfume.house}</span>
          {perfume.family && (
            <span className="perfume-family">{perfume.family}</span>
          )}
        </div>

        <h3 className="perfume-title">{perfume.name}</h3>
        {perfume.perfumers && (
          <p className="perfume-perfumer">
            <strong>Perfumista:</strong> {perfume.perfumers}
          </p>
        )}

        {mostrarNotas && (
          <div className="pyramid-box">
            {detalle.concentration && (
              <p className="perfume-conc">
                <strong>Concentración:</strong> {detalle.concentration}
              </p>
            )}
            {detalle.character && (
              <p className="perfume-desc">{detalle.character}</p>
            )}

            {tienePiramide ? (
              <div className="pyramid-levels">
                {detalle.pyramid.top.length > 0 && (
                  <div>
                    <strong>Salida:</strong>{' '}
                    <span>{detalle.pyramid.top.join(', ')}</span>
                  </div>
                )}
                {detalle.pyramid.heart.length > 0 && (
                  <div>
                    <strong>Corazón:</strong>{' '}
                    <span>{detalle.pyramid.heart.join(', ')}</span>
                  </div>
                )}
                {detalle.pyramid.base.length > 0 && (
                  <div>
                    <strong>Fondo:</strong>{' '}
                    <span>{detalle.pyramid.base.join(', ')}</span>
                  </div>
                )}
              </div>
            ) : detalle.generalNotes.length > 0 ? (
              <div className="pyramid-levels">
                <div>
                  <strong>Notas:</strong>{' '}
                  <span>{detalle.generalNotes.join(', ')}</span>
                </div>
              </div>
            ) : (
              <p className="error-mini">
                Esta fragancia no tiene notas registradas en la API.
              </p>
            )}
          </div>
        )}

        <div className="card-actions">
          <button
            type="button"
            className="btn-pyramid"
            onClick={() => setMostrarNotas((prev) => !prev)}
          >
            {mostrarNotas ? 'Ocultar notas' : 'Ver pirámide olfativa'}
          </button>

          {perfume.page && (
            <a
              href={perfume.page}
              target="_blank"
              rel="noreferrer"
              className="btn-link"
            >
              Ver ficha ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}