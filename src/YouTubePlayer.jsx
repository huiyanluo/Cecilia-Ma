import { useState } from 'react'
import './YouTubePlayer.css'

export function YouTubeFrame({ id, title }) {
  return (
    <iframe
      className="yt-frame"
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  )
}

export default function YouTubePlayer({ id, title, poster, className = '' }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={`yt-player ${className}`.trim()}>
      {playing ? <YouTubeFrame id={id} title={title} /> : (
        <button
          type="button"
          className="yt-cover"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          style={poster ? { backgroundImage: `url(${poster})` } : undefined}
        >
          <span className="yt-play" aria-hidden="true">▶</span>
        </button>
      )}
    </div>
  )
}
