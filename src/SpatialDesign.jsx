import { useRef, useState } from 'react'
import { spatialImage, workAnchor } from './spatialThemes'
import './SpatialDesign.css'

function Views({ item, theme, onEnlarge }) {
  const [index, setIndex] = useState(0)
  const view = item.views[index]

  return (
    <div className={`spatial-group spatial-views spatial-views--${item.layout}`}>
      <div className="spatial-view-panel" aria-live="polite">
        {item.views.map((option, next) => (
          <div
            key={option.name}
            className={next === 0 ? 'spatial-view-images' : 'spatial-view-images spatial-view-images--alternate'}
            hidden={next !== index}
          >
            {option.photos.map((photo) => <Plate key={photo.file} item={photo} theme={theme} onEnlarge={onEnlarge} eager />)}
          </div>
        ))}
        <p className="spatial-view-caption">{view.caption || view.name}</p>
      </div>
      <div className="spatial-view-controls" role="group" aria-label={item.label}>
        {item.views.map(({ name, photos }, next) => (
          <button key={name} type="button" aria-pressed={next === index} onClick={() => setIndex(next)}>
            {item.layout !== 'river' && <img src={spatialImage(theme, photos[0].file)} alt="" loading="lazy" />}
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

function Plate({ item, theme, onEnlarge, eager = false }) {
  if (item.views) return <Views item={item} theme={theme} onEnlarge={onEnlarge} />

  if (item.items) {
    return (
      <div className={item.layout ? `spatial-group spatial-group--${item.layout}` : 'spatial-group'}>
        {item.label && <p className="spatial-label">{item.label}</p>}
        <div className="spatial-grid" style={{ '--plate-columns': item.columns }}>
          {item.items.map((child, index) => (
            <Plate key={index} item={child} theme={theme} onEnlarge={onEnlarge} />
          ))}
        </div>
      </div>
    )
  }

  const { file, caption, inset, framing } = typeof item === 'string' ? { file: item } : item
  const image = spatialImage(theme, file)
  const label = caption || 'Project image'

  return (
    <figure className="spatial-figure">
      <div className="spatial-image">
        <button
          className={framing ? 'spatial-crop' : undefined}
          type="button"
          onClick={() => onEnlarge(image, label)}
          aria-label={`Enlarge ${label}`}
        >
          <img src={image} alt={label} loading={eager ? 'eager' : 'lazy'} style={framing && {
            '--crop-position': framing.position,
            '--crop-scale': framing.scale,
            '--crop-ratio': framing.ratio,
          }} />
        </button>
        {inset && (
          <button
            className="spatial-inset"
            type="button"
            aria-label={`Enlarge alternate view of ${label}`}
            onClick={() => onEnlarge(spatialImage(theme, inset), `${label} · Alternate View`)}
          >
            <img src={spatialImage(theme, inset)} alt="" loading={eager ? 'eager' : 'lazy'} />
          </button>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function PlateFrame({ item, children }) {
  if (!item.note) return children
  const side = item.noteSide === 'right' ? 'right' : 'left'
  const note = <p className="spatial-note">{item.note}</p>
  const body = <div className="spatial-note-body">{children}</div>
  return (
    <div className={`spatial-note-frame spatial-note-frame--${side}`}>
      {side === 'right' ? <>{body}{note}</> : <>{note}{body}</>}
    </div>
  )
}

function DetailsLine({ text }) {
  const match = text.match(/^(.*?)(\s*·\s*\d+\s*×\s*\d+\s*×\s*\d+\s*cm\s*·\s*\d{4}[^·]*)$/)
  if (!match) return text
  return <>{match[1]}<span className="spatial-details-meta">{match[2]}</span></>
}

export default function SpatialDesign({ theme }) {
  const dialogRef = useRef(null)
  const [zoomed, setZoomed] = useState(null)

  function enlarge(image, label) {
    setZoomed({ image, label })
    dialogRef.current.showModal()
  }

  return (
    <div className="spatial-page" aria-label={theme.name}>
      {theme.works.map((work) => (
        <article
          key={work.title}
          id={workAnchor(work.title)}
          className={work.dark ? 'spatial-work spatial-work--dark' : 'spatial-work'}
        >
          <h2>{work.title}</h2>
          {work.details && <p className="spatial-details"><DetailsLine text={work.details} /></p>}
          {work.description && <p className="spatial-description">{work.description}</p>}
          {work.plates.map((plate, index) => (
            <PlateFrame key={index} item={plate}>
              <Plate item={plate} theme={theme.id} onEnlarge={enlarge} />
            </PlateFrame>
          ))}
        </article>
      ))}
      <dialog ref={dialogRef} className="spatial-dialog" aria-label="Enlarged project image" onClose={() => setZoomed(null)}>
        <form method="dialog"><button type="submit">Close ×</button></form>
        {zoomed && <figure><img src={zoomed.image} alt={zoomed.label} /><figcaption>{zoomed.label}</figcaption></figure>}
      </dialog>
    </div>
  )
}

