import paperDocument from '../assets/research/yuanpei/full-paper.docx?url'
import acceptanceNotification from '../assets/research/yuanpei/acceptance-notification.pdf?url'

const paperPdf = Object.values(import.meta.glob('../assets/research/yuanpei/full-paper.pdf', { eager: true, query: '?url', import: 'default' }))[0]

import storefront from '../assets/research/yuanpei/image6.jpeg'
import therme from '../assets/research/yuanpei/image12.jpeg'
import dimChart from '../assets/research/yuanpei/image15.png'
import sensesChart from '../assets/research/yuanpei/image16.png'
import plan from '../assets/research/yuanpei/image18.jpg'
import fading from '../assets/research/yuanpei/image19.jpg'
import model from '../assets/research/yuanpei/image20.jpg'
import healing from '../assets/research/yuanpei/image24.jpg'
import recovery from '../assets/research/yuanpei/image25.jpg'

const roomFigures = [[
  [fading, 'Concept sketch of the fading light passage'],

], [
  [healing, 'Section through the main healing area'],
], [
  [recovery, 'Concept sketch of daylight returning along the exit route'],
]]

function StudyFigure({ src, caption }) {
  return (
    <figure className={src === storefront || src === therme || src === model ? "study-figure" : "study-figure study-paper"}>
      <a href={src} target="_blank" rel="noreferrer" aria-label={caption + ' (open full-size image)'}>
        <img src={src} alt={caption} loading="lazy" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

import './ScentWalk.css'

const chapters = [
  ['question', 'Research question'],
  ['methods', 'Methods'],
  ['survey', 'Survey findings'],
  ['proposal', 'Design proposal'],
  ['reflection', 'Reflection'],
]

export default function ScentWalk() {
  return (
    <article className="scent-study" id="research">
      <header className="study-heading"><div>
        <p className="study-kicker">Research / Yuanpei Project</p>
        <h2>Non-photogenic Architecture Through Multi-sensory Experience</h2>
        <p className="study-deck">A research project and conceptual aromatherapy store exploring what a building can offer beyond the photograph.</p>
        <p>Ma Jiayue · Research advisor: Zhang Jianing</p>
      </div>
        <a className="study-paper-link" href={paperPdf || paperDocument}
          target={paperPdf ? '_blank' : undefined} rel={paperPdf ? 'noreferrer' : undefined}
          download={paperPdf ? undefined : 'Ma-Jiayue-Full-Paper.docx'}>
          <div className="study-paper-preview" aria-hidden="true">
            <span className="study-paper-title">Can Olfactory-Driven Spatial Design Resist Photogenic Architecture?</span>
            <span>A Multi-Sensory Aromatherapy Store Proposal</span>
            <span>Ma Jiayue<br />Suzhou Foreign Language School</span>
            <b>Abstract</b>
            <span>In the era of social media, architecture is increasingly reduced to two-dimensional images, giving rise to “photogenic architecture”, which prioritizes visual effects over spatial experience.</span>
          </div>
          <span>Full paper · {paperPdf ? 'PDF' : 'Word'}</span>
          <strong>{paperPdf ? 'Read the full paper ↗' : 'Download the full paper ↓'}</strong>
        </a>
      </header>
      <section className="study-publication" aria-label="Publication details">
        <div>
          <h3>Publication Details</h3>
          <dl className="study-publication-list">
            <div><dt>Paper Title</dt><dd>Can Olfactory-Driven Spatial Design Resist Photogenic Architecture? A Multi-Sensory Aromatherapy Store Proposal</dd></div>
            <div><dt>Journal</dt><dd>Advances in Humanities</dd></div>
            <div><dt>DOI</dt><dd><a href="https://doi.org/10.54254/2753-7080/2026.40499" target="_blank" rel="noreferrer">10.54254/2753-7080/2026.40499</a></dd></div>
          </dl>
        </div>
        <a className="study-paper-link" href={acceptanceNotification} target="_blank" rel="noreferrer">
          <span>Notification of Acceptance · PDF</span>
          <strong>View acceptance letter ↗</strong>
        </a>
      </section>
      <nav aria-label="Research chapters">
        {chapters.map(([id, label]) => (
          <a key={id} href={'#study-' + id} onClick={(event) => {
            event.preventDefault()
            document.getElementById('study-' + id)?.focus()
          }}>{label}</a>
        ))}
      </nav>
      <section id="study-question" tabIndex={-1}><div className="study-spread"><div>
        <h3>Beyond the Photograph</h3>
        <p>In Seoul’s Seongsu-dong, visitors photograph pop-up stores and share the images online, encouraging others to visit and photograph the same spaces. This cycle raises a question: what happens to the qualities of a building that a camera cannot capture?</p>
        <p>I explored whether scent could rebalance the emphasis on vision in spatial design, and how movement, light and water could support that shift. I used an aromatherapy store as a setting where scent could shape an entire route through the building.</p>
      </div><StudyFigure src={storefront} caption="A storefront example from the project presentation" /></div></section>
      <section id="study-methods" tabIndex={-1}><div className="study-spread"><div>
        <h3>From Precedent to Design</h3>
        <p>I combined historical comparison, two architectural case studies, a questionnaire and a design proposal. The historical comparison traced how the Industrial Revolution, the Arts and Crafts Movement and Modernism each reshaped relationships among materials, production and experience.</p>
        <dl className="study-cases">
          <div><dt>Therme Vals</dt><dd>Dim light and water directed my attention toward temperature, humidity, sound and touch.</dd></div>
          <div><dt>Manisa Liberation Museum</dt><dd>Brick, transitions between rooms and changes in atmosphere helped me think about how a route can tell a story through movement.</dd></div>
        </dl>
        <p>Research on scent and autobiographical memory informed the proposal’s emphasis on how fragrance unfolds over time. Tanizaki’s <em>In Praise of Shadows</em> informed the gradual changes in light.</p>
      </div><StudyFigure src={therme} caption="Therme Vals, a precedent for designing with water and material" /></div></section>
      <section id="study-survey" tabIndex={-1}><div className="study-spread"><div>
        <h3>What Participants Noticed</h3>
        <p>The questionnaire collected 181 responses. Two questions helped me decide what the proposal should explore.</p>
        <dl className="study-cases study-data">
          <div><dt>42.0%</dt><dd>76 of 181 respondents said they would pay more attention to their bodily sensations in a dim space.</dd></div>
          <div><dt>17.1%</dt><dd>31 of 181 respondents selected scent as the first thing they notice when entering an unfamiliar space.</dd></div>
        </dl>
        <p>These questions described different situations. Together they gave me a starting point for exploring light and scent in the design. The results are self-reported and come from a convenience sample, mostly aged 15–35.</p>
      </div><aside className="study-charts"><StudyFigure src={dimChart} caption="Survey responses to a dimly lit space" /><StudyFigure src={sensesChart} caption="What respondents notice first in a new space" /></aside></div></section>
      <section id="study-proposal" tabIndex={-1}>
        <div className="study-spread"><div><h3>Designing the Scent Journey</h3>
        <p>In my aromatherapy store proposal, visitors pass through a dim corridor, pause in a room shaped by scent and the sound of water, then return to daylight. The route uses changes in light to draw attention to smell and sound.</p>
        </div><StudyFigure src={plan} caption="Aromatherapy store floor plan" /></div>
        <div className="study-figure-group">{roomFigures.flat().map(([src, caption]) => <StudyFigure key={src} src={src} caption={caption} />)}</div>
      </section>
      <section id="study-reflection" tabIndex={-1}><div className="study-spread"><div>
        <h3>Reflection</h3>
        <p>The project translated a question about architectural images into decisions about how people move, pause and sense a place. The store remains an unbuilt concept. A prototype could help test how visitors respond to the lighting and scent, and how comfortably they navigate the darker areas.</p>
        <details>
          <summary>Selected references</summary>
          <ul>
            <li>Juhani Pallasmaa, <em>The Eyes of the Skin</em> (2012).</li>
            <li>Jun’ichirō Tanizaki, <em>In Praise of Shadows</em> (2001 edition).</li>
            <li>Green et al., “The Proust effect: Scents, food, and nostalgia” (2023).</li>
            <li>Peter Zumthor, <em>Atmospheres</em> (2006).</li>
          </ul>
        </details>
      </div><StudyFigure src={model} caption="Physical study model of the curved passage" /></div></section>
    </article>
  )
}





