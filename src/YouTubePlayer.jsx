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

export function VimeoFrame({ id, title }) {
  return (
    <iframe
      className="yt-frame"
      src={`https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0`}
      title={title}
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  )
}

export default function YouTubePlayer({ id, vimeoId, title, poster, className = '' }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={`yt-player ${className}`.trim()}>
      {playing ? (vimeoId ? <VimeoFrame id={vimeoId} title={title} /> : <YouTubeFrame id={id} title={title} />) : (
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
