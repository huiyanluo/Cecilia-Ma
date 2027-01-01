import { useRef, useState } from 'react'
import { YouTubeFrame } from './YouTubePlayer'
import './MediaEditorial.css'

const images = import.meta.glob('../assets/fashion-and-media/trendsetters/editorial/*.jpg', { eager: true, query: '?url', import: 'default' })
const image = (name) => images['../assets/fashion-and-media/trendsetters/editorial/' + name + '.jpg']
import studyTrip1 from '../assets/fashion-and-media/trendsetters/images/study-trip-1.jpg'
import studyTrip2 from '../assets/fashion-and-media/trendsetters/images/study-trip-2.jpg'



const captions = {
  materials: 'Materials at the worktable', assembly: 'Arranging the display', finished: 'Finished accessory studies', booth: 'The January 8 booth',
}

export default function MediaEditorial({ photos, youtubeId, poster, musical }) {
  const [playing, setPlaying] = useState(false)
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)

  function picture(src, label) {
    if (!src) return null
    return <button className="editorial-image" type="button" key={src} aria-label={'Enlarge ' + label} onClick={() => {
      setSelected({ src, label })
      dialog.current.showModal()
    }}><img src={src} alt={label} loading="lazy" /></button>
  }

  if (musical || youtubeId) return (
    <section className="film-feature"><div className="psa-player">
      {playing ? (
        <div className="psa-embed">
          <YouTubeFrame
            id={youtubeId}
            title={musical ? 'School Musical: Come Alive' : 'iHOSA PSA: Small Habits, Big Impact'}
          />
        </div>
      ) : poster ? (
        <button type="button" className="psa-cover" onClick={() => setPlaying(true)}>
          <img src={poster} alt="" />
          <span className="film-cover-title">{musical ? 'School Musical: Come Alive' : 'Small Habits, Big Impact'}</span>
          <span className="film-cover-play">▶ Play film</span>
        </button>
      ) : (
        <button type="button" className="psa-cover psa-cover--pending" onClick={() => setPlaying(true)} aria-label="Play School Musical: Come Alive">
          <span className="film-cover-title">School Musical: Come Alive</span>
          <span className="film-cover-play">▶ Play film</span>
        </button>
      )}
    </div>
      {musical ? (
        <div>
          <h2>School Musical: Come Alive</h2>
          <p><strong>Script Editor &amp; Performer</strong></p>
          <p>For our school musical film, we recorded our own version of “Come Alive” from <em>The Greatest Showman</em>. I helped edit the script and played a role.</p>
          <p>The film was released on our school’s official WeChat Channels account.</p>
        </div>
      ) : <div>
        <h2>Small Habits, Big Impact</h2>
        <p><strong>iHOSA PSA · Lead Scriptwriter and Video Editor</strong></p>
        <p>Inspired by my meditation practice, I led scriptwriting and editing for our 30-second PSA on adolescent brain health. We used mindfulness and cognitive reframing to make the topic approachable in a short film.</p>
        <p><strong>National Bronze · Global Round Qualifier</strong></p>
        <p>We presented the film in Changsha, placed 11th nationally and advanced to the global round. The PSA received about 60,000 online views.</p>
      </div>}
    </section>
  )

  return (
    <article className="editorial">
      <header className="editorial-masthead">
        <h2>TRENDSETTERS</h2>
        <p>I founded and led Trendsetters, my school fashion club, from Grade 10 through Grade 12.</p>
      </header>
      <section className="editorial-spread">
        <div><h3>Making the Display Boards</h3><p>Before each new display, we gather materials, arrange members’ pieces and test how textures and colors work together. These worktable photos show how a board takes shape.</p></div>
        <div className="editorial-plates">{['making', 'materials', 'assembly'].map((name) => picture(image(name), captions[name]))}</div>
      </section>
      <section className="editorial-spread editorial-boards">
        <div><h3>Display Board Archive</h3><p>Each board brings together different contributions from the club. The displays change as members bring in new designs, materials and ways of presenting their work.</p></div>
        <div className="editorial-plates">{photos.filter((src) => /_(471|485|486)_80/.test(src)).map((src, index) => picture(src, 'Club display board ' + (index + 1)))}</div>
      </section>
      <section className="editorial-spread editorial-members">
        <div><h3>Member Designs</h3><p>I made this collage to bring several members’ designs together. The different silhouettes, fabrics and accessories show how differently we each approached making fashion.</p></div>
        {picture(photos.find((src) => src.includes('_484_80')), 'Collage of fashion designs by Trendsetters members')}
      </section>
      <section className="editorial-spread">
        <div><h3>At the Booth</h3><p>The booth brought our display board, garments and handmade accessories together in one place.</p></div>
        <div className="editorial-plates editorial-booth"><div className="editorial-booth-stack">{picture(image('finished'), captions.finished)}{picture(image('booth'), 'Club booth display')}</div>
          {picture(photos.find((src) => src.includes('_473_80')), 'Additional work from the club archive')}
        </div>
      </section>
      <section className="editorial-spread editorial-study-trip">
        <div><h3>Study Trip</h3><p>Shanghai Fashion Week</p></div>
        <div className="editorial-plates editorial-study-trip-plates">
          {picture(studyTrip1, 'Shanghai Fashion Week')}
          {picture(studyTrip2, 'Trendsetters study trip at Shanghai Fashion Week')}
        </div>
      </section>
      <dialog className="spatial-dialog" ref={dialog} aria-label="Enlarged Trendsetters image" onClose={() => setSelected(null)}>
        <form method="dialog"><button>Close ×</button></form>
        {selected && <figure><img src={selected.src} alt={selected.label} /><figcaption>{selected.label}</figcaption></figure>}
      </dialog>
    </article>
  )
}




