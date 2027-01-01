
import MediaEditorial from './MediaEditorial'
import YouTubePlayer from './YouTubePlayer'
import { useEffect, useRef, useState } from 'react'
import cityCover from '../assets/spatial-design/01-over-visualized-city/images/微信图片_20261024182928_398_80.jpg'
import natureCover from '../assets/spatial-design/02-nature-and-spatial-experience/images/项目一封面图（已p）.jpg'
import divergenceCover from '../assets/spatial-design/04-divergence-and-dispersal/images/微信图片_20260927145740_348_80.jpg'
import brickCover from '../assets/spatial-design/03-jiangnan-brick-and-tile/images/黑色背景中的抽象建筑塔阁.png'
import tongliCover from '../assets/research/tongli-research/images/微信图片_20261205142606_464_80.jpg'
import tongliGis from '../assets/research/tongli-research/images/gis-conflicts.jpg'
import tongliWidth1 from '../assets/research/tongli-research/images/street-width-1.jpg'
import tongliWidth2 from '../assets/research/tongli-research/images/street-width-2.jpg'
import tongliIpadMap from '../assets/research/tongli-research/images/ipad-map.jpg'
import tongliActivity from '../assets/research/tongli-research/images/activity-record.jpg'
import tongliSurveyRelationship from '../assets/research/tongli-research/images/survey-relationship.jpg'
import tongliSurveyConflicts from '../assets/research/tongli-research/images/survey-conflicts.jpg'
import tongliSurveyTime from '../assets/research/tongli-research/images/survey-time.jpg'
import aboutPortrait from '../assets/about/portrait.jpg'
import urbanBalancePoster from '../assets/research/urban-balance/images/prototype-poster.jpg'
import urbanBalanceSketch from '../assets/research/urban-balance/images/simulation-sketch.jpg'
import urbanBalanceRender from '../assets/research/urban-balance/images/simulation-render.jpg'
import urbanBalanceDiagram from '../assets/research/urban-balance/images/simulation-diagram.jpg'
import rider01 from '../assets/research/urban-balance/images/rider-01.png'
import rider02 from '../assets/research/urban-balance/images/rider-02.png'
import rider03 from '../assets/research/urban-balance/images/rider-03.png'
import rider04 from '../assets/research/urban-balance/images/rider-04.png'
import rider05 from '../assets/research/urban-balance/images/rider-05.png'
import trendsettersCover from '../assets/fashion-and-media/trendsetters/images/TRENDSETTERS 25-26上学期学期末总结(1)_05.png'
import hosaCover from '../assets/fashion-and-media/hosa-psa/images/微信图片_20261205150626_468_80.jpg'
import neonPoster from '../assets/other-interests/dance/images/NEON-poster.jpg'
import getAGuitarPoster from '../assets/other-interests/dance/images/Get-a-guitar-poster.jpg'
import getAGuitarSoloPoster from '../assets/other-interests/dance/images/Get-a-guitar-SOLO-poster.jpg'
import ballet1 from '../assets/other-interests/dance/images/ballet-1.jpg'
import ballet2 from '../assets/other-interests/dance/images/ballet-2.jpg'
import balletCertificate from '../assets/other-interests/dance/images/ballet-certificate.jpg'
import polonaisePoster from '../assets/other-interests/music/images/Polonaise-poster.jpg'
import pianoCertificate from '../assets/other-interests/music/images/piano-certificate.jpg'
import wokeUpPoster from '../assets/other-interests/music/images/Woke-Up-poster.jpg'
import fieldTripSuzhou from '../assets/other-interests/geographical-explorations/images/field-trip-suzhou.jpg'
import fieldTripWuhanMinerals from '../assets/other-interests/geographical-explorations/images/field-trip-wuhan-minerals.jpg'
import fieldTripWuhanGroup from '../assets/other-interests/geographical-explorations/images/field-trip-wuhan-group.jpg'
import drawing1 from '../assets/other-interests/geographical-explorations/images/observation-drawing-1.jpg'
import drawing2 from '../assets/other-interests/geographical-explorations/images/observation-drawing-2.jpg'
import drawing3 from '../assets/other-interests/geographical-explorations/images/observation-drawing-3.jpg'
import drawing4 from '../assets/other-interests/geographical-explorations/images/observation-drawing-4.jpg'
import drawing5 from '../assets/other-interests/geographical-explorations/images/observation-drawing-5.jpg'
import SpatialDesign from './SpatialDesign'
import ScentWalk from './ScentWalk'
import { spatialThemes, workAnchor } from './spatialThemes'
import './App.css'

// 所有视频统一使用 YouTube 外链；封面仍沿用本地海报图。
const youtubeIds = {
  musical: 'kAXIljgM2MI',       // 01 Come Alive
  psa: '4oWSjBzKfeo',           // 02 iHOSA PSA
  guitarSolo: 'iOxDkOtOu8Q',    // 04 Dance - Get a Guitar (SOLO) (Shorts)
  guitar: 'KcVoPjPJ85c',        // 05 Dance - Get a Guitar
  neon: '3Q5IX-vl0pQ',          // 06 Dance - NEON A2O lite
  piano: 'kwbRbCkWZNM',         // 07 Music - Polonaise Piano
  urbanBalance: '41DO2l9_wKg',  // 09 Urban Balance Arduino Prototype
}
const vimeoIds = {
  rap: '1259062231',            // 08 Music - Rap (Vimeo)
}

const slimeImages = import.meta.glob('../assets/research/urban-balance/images/slime-mold/*.jpg', {
  eager: true, query: '?url', import: 'default',
})
const slimeImage = (name) => slimeImages['../assets/research/urban-balance/images/slime-mold/' + name + '.jpg']
// 导航与左右切换顺序：Urban Overload → Urban Balance → Reassembling Jiangnan → Woven into Nature → Divergence & Dispersal
const architectureThemes = [
  spatialThemes.find(({ id }) => id === '01-over-visualized-city'),
  { id: '05-urban-balance', name: 'Urban Balance' },
  spatialThemes.find(({ id }) => id === '03-jiangnan-brick-and-tile'),
  spatialThemes.find(({ id }) => id === '02-nature-and-spatial-experience'),
  spatialThemes.find(({ id }) => id === '04-divergence-and-dispersal'),
]

const homeProjects = [
  { title: "THE CITY'S SECOND SKIN", cover: cityCover, href: '#01-over-visualized-city', work: 'The City’s Second Skin' },
  { title: 'WOVEN INTO NATURE', cover: natureCover, href: '#02-nature-and-spatial-experience', work: 'Woven into Nature' },
  { title: 'DIVERGENCE & DISPERSAL', cover: divergenceCover, position: 'center top', href: '#04-divergence-and-dispersal', work: 'Divergence & Dispersal' },
  { title: 'BRICK, TILE, JOINT', cover: brickCover, position: 'center top', href: '#03-jiangnan-brick-and-tile', work: 'Brick, Tile, Joint' },
  { title: 'TONGLI RESEARCH: Competing for and Sharing Street Space', cover: tongliCover, position: '50% 32%', href: '#tongli-research' },
  { title: 'TRENDSETTERS', cover: trendsettersCover, position: '50% 6%', href: '#trendsetters' },
  { title: 'iHOSA PSA: Small Habits, Big Impact', cover: hosaCover, position: '100% 35%', href: '#ihosa-psa' },
]

function HomeCarousel({ onOpenProject }) {
  const [index, setIndex] = useState(0)
  const stripRef = useRef(null)
  const work = homeProjects[index]
  const total = homeProjects.length

  useEffect(() => {
    const strip = stripRef.current
    const frame = strip.getBoundingClientRect()
    const item = strip.children[index].getBoundingClientRect()
    const offset = Math.min(0, item.left - frame.left) + Math.max(0, item.right - frame.right)
    if (offset) strip.scrollBy({ left: offset, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, [index])

  return (
    <section className="carousel-layout" aria-label="Portfolio works" aria-roledescription="carousel">
      <div className="work-carousel">
        <article className="selected-work" aria-live="polite">
          <a className="selected-work-link" href={work.href} onClick={() => onOpenProject(work.work)} aria-label={`View project: ${work.title}`}>
            <img key={work.cover} src={work.cover} alt="" style={{ '--cover-position': work.position }} />
            <h2>{work.title}</h2>
            <span className="selected-work-cta">View project ↗</span>
          </a>
          <span className="carousel-count">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        </article>
        <button type="button" className="carousel-arrow carousel-arrow-prev" aria-label="Previous work" onClick={() => setIndex((current) => (current + total - 1) % total)}>←</button>
        <button type="button" className="carousel-arrow carousel-arrow-next" aria-label="Next work" onClick={() => setIndex((current) => (current + 1) % total)}>→</button>
      </div>
      <div className="carousel-thumbnails" ref={stripRef} role="group" aria-label="Choose a work">
        {homeProjects.map(({ title, cover, position }, next) => (
          <button key={title} type="button" className="carousel-thumbnail" aria-label={title} aria-current={next === index ? 'true' : undefined} onClick={() => setIndex(next)}>
            <img src={cover} alt="" style={{ '--cover-position': position }} />
          </button>
        ))}
      </div>
    </section>
  )
}

const trendPhotos = Object.entries(import.meta.glob('../assets/fashion-and-media/trendsetters/images/*.jpg', { eager: true, query: '?url', import: 'default' }))
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([, url]) => url)

const categories = {
  research: 'Research',
  'yuanpei-research': 'Research',
  'tongli-research': 'Research',
  'hip-hop-city': 'Hip-Hop & City',
  '05-urban-balance': 'Urban Balance',
  'fashion-and-media': 'Fashion & Media',
  trendsetters: 'Trendsetters',
  'ihosa-psa': 'iHOSA PSA: Small Habits, Big Impact',
  'school-musical': 'School Musical: Come Alive',
  'other-interests': 'Other Interests',
  'interest-geography': 'Geographical observations',
  'interest-dance': 'Dance',
  'interest-music': 'Music',
  about: 'About',
}

// 每个栏目内的项目顺序与顶部导航下拉保持一致，左右切换直接跳到相邻项目。
const navGroups = [
  architectureThemes.map(({ id, name }) => [id, name]),
  [['yuanpei-research', 'Yuanpei Project'], ['tongli-research', 'Tongli Research'], ['hip-hop-city', 'Hip-Hop & City']],
  [['trendsetters', categories.trendsetters], ['ihosa-psa', categories['ihosa-psa']], ['school-musical', categories['school-musical']]],
  [['interest-geography', 'Geographical observations'], ['interest-dance', 'Dance'], ['interest-music', 'Music']],
]

function ProjectSwitcher({ items, index }) {
  const total = items.length
  const prev = (index - 1 + total) % total
  const next = (index + 1) % total
  return (
    <div className="project-switcher" aria-label="Switch project">
      <a className="project-switch project-switch--prev" href={`#${items[prev][0]}`}
        aria-label={`Previous project: ${items[prev][1]}`}>
        <svg viewBox="0 0 24 48" aria-hidden="true"><path d="M17 6 6 24 17 42" /></svg>
        <span>{String(prev + 1).padStart(2, '0')}</span>
      </a>
      <a className="project-switch project-switch--next" href={`#${items[next][0]}`}
        aria-label={`Next project: ${items[next][1]}`}>
        <svg viewBox="0 0 24 48" aria-hidden="true"><path d="M7 6 18 24 7 42" /></svg>
        <span>{String(next + 1).padStart(2, '0')}</span>
      </a>
    </div>
  )
}

function AboutIntro() {
  return (
    <>
      <p className="about-greeting">Hi, I'm Cecilia Ma.</p>

      <p>
        I grew up in Suzhou, spent time in the U.S., and have traveled to different parts of the world. Over time, I’ve realized that there’s so much to discover in cities, and so many ways to do it.
      </p>

      <p>
        Often, I discover small joys in cities: two street cleaners under a streetlight sharing hot meals, or dogs meeting for the first time at a neighborhood pet station. But not everyone experiences a city in the same way. Walking home from dance practice at 10 p.m. in Boston, I felt uneasy on streets that might have seemed perfectly ordinary to someone else.
      </p>

      <p>
        I feel lucky to see these things and listen to voices I might otherwise have overlooked. Some of my observations make it into drawings, models, and research; others simply stay with me. This archive brings together these explorations, as well as other things I love.
      </p>

      <p>
        I feel like I will always love cities and the people in them. They remind me that our world is alive, with a heartbeat.
      </p>
    </>
  )
}

function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-content">
        <AboutIntro />
        <a className="about-email" href="mailto:cecilia.jy.ma@outlook.com">
          cecilia.jy.ma@outlook.com ↗
        </a>
      </div>
      <figure className="about-portrait">
        <img src={aboutPortrait} alt="Cecilia Ma" />
      </figure>
    </section>
  )
}


function HipHopCity() {
  return (
    <article className="hiphop-article">
      <header className="hiphop-hero">
        <p className="hiphop-kicker">RESEARCH / CULTURE &amp; URBAN STUDIES</p>
        <h1>From the Streets to the City——The Evolution of Hip-hop and Urban Change</h1>
        <p className="hiphop-subtitle">Individual research paper published in school journal Insights</p>
        <div className="hiphop-meta">
          <span>Hip-hop Culture</span>
          <span>Urban Geography</span>
          <span>New York · London · Seoul</span>
        </div>
      </header>

      <div className="hiphop-body">
        <section className="hiphop-section">
          <h2>01 — How Cities Nurture Hip-hop</h2>
          <p>The emergence of hip-hop cannot be separated from the urban transformations that New York City underwent in these decades. <strong>Suburbanization</strong> and <strong>racial segregation</strong> collectively reshaped the socioeconomic condition of the Bronx.</p>
          <p>Beginning in the 1930s, the US government conducted “risk assessments” of residential areas across numerous American cities (which were, in practice, forms of neighborhood discrimination based on income and race), a practice historically known as <strong>redlining</strong>. Such housing segregation led to reduced property and infrastructure investment in some areas, resulting in declining property values and further disinvestment in black and brown neighborhoods (Aaronson et al., 2021).</p>
          <p>Another example is the Cross Bronx Expressway, which initially aimed at connecting artery traffic but ended up displacing approximately 60,000 people and disrupting long-established neighborhood networks. Historical urban planning practices and projects, such as redlining and the Cross Bronx Expressway, gradually led to the <strong>marginalization</strong> of particular communities and the concentration of poverty.</p>
          <p>While the Bronx experienced severe economic and infrastructural decline, it was not culturally impoverished. Its diverse communities and neighborhood networks provided fertile ground for cultural innovation. African American and Latino residents took up a large proportion of the Bronx. Informal public spaces became venues for community gatherings, encouraging cultural exchange.</p>
          <p>A party held on August 11, 1973, in the recreation room of a residential building at 1520 Sedgwick Avenue, is widely regarded as the symbolic birth of hip-hop. At this party, DJ Kool Herc extended the percussion breaks in songs to allow dancers to dance continuously. These continuously repeated breaks formed the prototype of hip-hop music. The significance of this event lies not only in its musical innovation but also its setting. Hip-hop emerged from an ordinary residential community space in an impoverished, predominantly Black neighborhood, which reflected the grassroots nature and racial distinctiveness of hip-hop's origins.</p>
          <p>The four elements of hip-hop are DJ, MC, breaking, and graffiti. Throughout the development of hip-hop culture, DJs took charge of fragmenting, recombining, and recreating existing music; MCs expanded their roles from hosting parties to rhyming and storytelling; breakers showcased the dance traditions of black and brown communities to the music recreated by DJs; and graffiti evolved from personal signatures into an urban visual culture. These four elements shared common social backgrounds, groups of participants, community networks, and a desire for autonomous expression of urban life, and were eventually recognized by cultural pioneers as a <strong>unified cultural system</strong>.</p>
          <blockquote>The city was not merely the birthplace of hip-hop; its socioeconomic conditions, demographic composition, social networks, and physical spaces actively shaped the formation of the culture itself.</blockquote>
        </section>

        <section className="hiphop-section">
          <h2>02 — Hip-hop as an Expression of Urban Life</h2>
          <p>The Smithsonian describes the emergence of hip-hop as the result of the convergence of African American, Afro-Caribbean, and Afro-Latino cultural traditions after World War II (National Museum of African American History and Culture, n.d.). African American funk, soul, and blues, Jamaican sound system culture, and Latino rhythms and dance traditions came together, creating cultural hybridity. This reflects the demographic and cultural diversity of the city in which it emerged.</p>
          <p>Of course, cultural integration does not necessarily mean the loss of a culture’s core identity. Black culture remains dominant within hip-hop, particularly as reflected in its use of language. Hip-hop enables groups that have traditionally lacked a voice in mainstream urban narratives to represent the city from their own perspectives.</p>
          <p>Social reality is one of the major themes in hip-hop works. For example, <em>The Message</em>, released by Grandmaster Flash and the Furious Five in 1982, depicts poor living conditions, economic hardship, and the psychological burden that stressful urban life places on residents. Meanwhile, entertainment, social interaction, and self-expression also constitute important aspects of hip-hop culture. <em>Rapper’s Delight</em>, released by The Sugarhill Gang in 1979, captures the vitality of urban youth through humorous language and braggadocio.</p>
          <p>In addition, personal struggles, aspirations for wealth and success, a sense of belonging to one's hometown and community, interpersonal relationships, and personal emotions are frequent themes in hip-hop works. By emphasizing the cities, neighborhoods, or even specific streets they come from, many artists incorporate geographical space into the construction of their personal identities, reflecting a strong <strong>sense of place</strong> (Forman, 2000).</p>
        </section>

        <section className="hiphop-section">
          <h2>03 — The Spread and Localization of Hip-hop</h2>
          <p>In the late 1970s, hip-hop began to spread out of the United States. Through cultural exchange, the Internet, and the development of the music industry, hip-hop gradually became one of the mainstream music globally. Two representative examples of its <strong>spatial spread</strong> and <strong>localization</strong> are the United Kingdom in Europe and South Korea in Asia.</p>
          <h3>United Kingdom</h3>
          <p>London's immigration history and diverse ethnic composition created spatial conditions similar to those of the Bronx. In the early 2000s, East London developed <strong>Grime</strong>, which combined UK Garage, Jungle, and Caribbean musical traditions. In the early 2010s, South London combined Chicago Drill with local music, finally developing <strong>UK Drill</strong>.</p>
          <p>Besides musical style, accent is another important feature in British hip-hop. <strong>Multicultural London English (MLE)</strong> reflects long-term cultural exchanges between different ethnic groups in London. This also reflects artists' identification and respect for local culture. Interestingly, UK Drill later reinfluenced the development of Brooklyn Drill in the US, indicating that cultural diffusion between cities is not a one-way process (Barshad, 2020).</p>
          <h3>South Korea</h3>
          <p>In the early 1990s, musicians such as Seo Taiji and Boys blended hip-hop elements into K-pop. Meanwhile, Hongdae, Seoul, became a major center for South Korean underground hip-hop, due to its music clubs and concentration of young people (Song, 2019).</p>
          <p>The development of Korean hip-hop has also been significantly influenced by the film and television industry. Launched in 2012, the rap competition television show <em>Show Me the Money</em> provided underground rappers with a platform to showcase the niche music style to a wider audience. The South Korean example demonstrates that <strong>cultural localization</strong> is reflected not only in language and musical styles but also in the ways culture is produced and appreciated by the public.</p>
        </section>

        <section className="hiphop-section">
          <h2>04 — How Hip-hop Shapes the City</h2>
          <p>Graffiti in hip-hop culture transforms urban spaces such as building facades and streets into mediums of artistic expression, reshaping the visuals of cities. For example, 5Pointz in Queens, New York, was originally an industrial complex that gradually became an internationally famous graffiti art center.</p>
          <p>Breaking, street shows, and community music events have transformed the way urban public spaces are used. Streets, squares, and parks have turned into venues for performances, community gatherings, and cultural exchange (Hotz, 2022).</p>
          <p>These activities have made the public more accessible to art while strengthening social bonds within communities and further encouraging cultural development. Even without altering the physical structure of cities, hip-hop can give existing spaces new functions and social meanings.</p>
        </section>

        <section className="hiphop-section hiphop-conclusion">
          <h2>05 — Conclusion</h2>
          <p>Hip-hop has spread from the streets of New York to the world, continuously evolving and transforming within different cities, while also shaping urban spaces and cultural identities in return.</p>
          <p>As it has become commercialized, hip-hop has even become a resource driving the development of the entertainment industry and urban renewal.</p>
          <p>This process reflects the two-way relationship between cities and culture: cities are not only the medium in which culture emerges. Culture is also steadily affecting urban development through its fusion and diffusion.</p>
        </section>

        <section className="hiphop-references">
          <h2>References</h2>
          <ol>
            <li>Aaronson, D., Hartley, D., &amp; Mazumder, B. (2021). <a href="https://doi.org/10.1257/pol.20190414" target="_blank" rel="noreferrer">The Effects of the 1930s HOLC “Redlining” Maps.</a> <em>American Economic Journal: Economic Policy, 13</em>(4), 355–392.</li>
            <li>Smithsonian National Museum of African American History and Culture. (n.d.). <a href="https://www.searchablemuseum.com/hip-hop-origins/" target="_blank" rel="noreferrer">Hip-Hop Origins: From the Bronx to LA.</a></li>
            <li>Forman, M. (2000). <a href="https://doi.org/10.1017/S0261143000000015" target="_blank" rel="noreferrer">“Represent”: Race, Space and Place in Rap Music.</a> <em>Popular Music, 19</em>(1), 65–90.</li>
            <li>Barshad, A. (2020). <a href="https://www.theguardian.com/music/2020/jul/01/up-in-smoke-can-uk-drill-producers-maintain-their-us-success-pop-smoke-killing-drake-travis-scott" target="_blank" rel="noreferrer">After Pop Smoke’s Death, Can UK Drill Producers Maintain Their US Success?</a> The Guardian.</li>
            <li>Song, M. S. (2019). <a href="https://doi.org/10.1525/jpms.2019.31.4.16" target="_blank" rel="noreferrer">(Re)Defining Korean Hip Hop: A Conversation with MC Meta, Tiger JK, Deepflow, The Quiett, Nucksal, and Zico.</a> <em>Journal of Popular Music Studies, 31</em>(4), 16–31.</li>
            <li>Hotz, C. (2022). <a href="https://www.arch.columbia.edu/books/reader/836-m-s-historic-preservation" target="_blank" rel="noreferrer">Preserving Places of Hip-Hop in the Bronx, 1973–1983.</a> Columbia University, Graduate School of Architecture, Planning and Preservation.</li>
          </ol>
        </section>
      </div>
    </article>
  )
}




function InterestVideo({ title, youtubeId, vimeoId, poster, portrait, showCaption = true }) {
  return (
    <figure className={`interests-video-item${portrait ? ' interests-video-item--portrait' : ''}`}>
      <YouTubePlayer
        id={youtubeId}
        vimeoId={vimeoId}
        title={title}
        poster={poster}
        className={`interests-video-player${portrait ? ' interests-video-player--portrait' : ''}`}
      />
      {showCaption && <figcaption>{title}</figcaption>}
    </figure>
  )
}

function InterestPhotoGallery({ items, className = 'interests-gallery', label = 'Enlarged image' }) {
  const [zoomed, setZoomed] = useState(null)
  const dialog = useRef(null)
  return (
    <>
      <div className={className}>
        {items.map((item) => (
          <figure className="interests-figure" key={item.src}>
            <button type="button" onClick={() => { setZoomed(item); dialog.current.showModal() }} aria-label={'Enlarge ' + item.label}>
              <img src={item.src} alt={item.label} loading="lazy" />
            </button>
            <figcaption>{item.label}</figcaption>
          </figure>
        ))}
      </div>
      <dialog className="spatial-dialog" ref={dialog} aria-label={label} onClose={() => setZoomed(null)}>
        <form method="dialog"><button>Close ×</button></form>
        {zoomed && <figure><img src={zoomed.src} alt={zoomed.label} /><figcaption>{zoomed.label}</figcaption></figure>}
      </dialog>
    </>
  )
}

const balletPhotos = [
  { src: ballet1, label: 'Ballet practice at the barre' },
  { src: ballet2, label: 'Ballet rehearsal with instructor' },
  { src: balletCertificate, label: 'Beijing Dance Academy Ballet Graded Examination certificate' },
]

function DancePage() {
  return (
    <article className="interests-page">
      <header className="interests-hero">
        <p className="interests-kicker">PERSONAL ARCHIVE / OTHER INTERESTS</p>
        <h1>Dance</h1>
        <p className="interests-lead">Core member of K-pop / Hip-hop Dance Club</p>
        <p className="interests-description">10 years of ballet &amp; 6 years of hip-hop</p>
      </header>
      <section className="interests-section">
        <div className="interests-video-grid">
          <InterestVideo title="NEON — A2O LITE" youtubeId={youtubeIds.neon} poster={neonPoster} />
          <InterestVideo title="Get a Guitar — RIIZE" youtubeId={youtubeIds.guitar} poster={getAGuitarPoster} />
          <InterestVideo title="Get a Guitar — Solo" youtubeId={youtubeIds.guitarSolo} poster={getAGuitarSoloPoster} portrait />
        </div>
      </section>
      <section className="interests-section">
        <div className="interests-section-heading"><h2>Ballet</h2></div>
        <InterestPhotoGallery items={balletPhotos} className="interests-gallery interests-gallery--ballet" label="Enlarged ballet image" />
      </section>
    </article>
  )
}

const fieldTripPhotos = [
  { src: fieldTripSuzhou, label: 'Shizishan (Lion Mountain), Suzhou — Geography club group' },
  { src: fieldTripWuhanMinerals, label: 'Rock and mineral specimens, China University of Geosciences, Wuhan' },
  { src: fieldTripWuhanGroup, label: '2025 Geography Club field trip, Wuhan' },
]

const observationDrawings = [
  { src: drawing1, label: 'Street perspective study' },
  { src: drawing2, label: 'Canal town watercolor study' },
  { src: drawing3, label: 'Street observation — overhead view' },
  { src: drawing4, label: 'Architectural detail — pencil study' },
  { src: drawing5, label: 'E-bikes in a narrow lane' },
]

function GeographyPage() {
  const [zoomed, setZoomed] = useState(null)
  const dialog = useRef(null)
  function enlarge(item) {
    setZoomed(item)
    dialog.current.showModal()
  }
  function gallery(items, className) {
    return <div className={className}>{items.map((item) => (
      <figure className="interests-figure" key={item.src}>
        <button type="button" onClick={() => enlarge(item)} aria-label={'Enlarge ' + item.label}>
          <img src={item.src} alt={item.label} loading="lazy" />
        </button>
        <figcaption>{item.label}</figcaption>
      </figure>
    ))}</div>
  }
  return (
    <article className="interests-page">
      <header className="interests-hero">
        <p className="interests-kicker">PERSONAL ARCHIVE / OTHER INTERESTS</p>
        <h1>Geographical observations</h1>
        <p className="interests-lead">Fieldwork, urban observation, and drawing.</p>
      </header>
      <section className="interests-section">
        <div className="interests-section-heading"><span>01</span><h2>Geography field trips</h2></div>
        <p>As the <strong>Geography Class Representative</strong> and <strong>Geography Club President</strong>, I organized and led two field trips.</p>
        <p>The first was to <strong>China University of Geosciences</strong> in <strong>Wuhan</strong>, where we explored an extensive collection of rock and mineral specimens, conducted experiments, and spoke with university graduates working in the jewelry industry.</p>
        <p>Our second trip was to <strong>Shizishan</strong> in <strong>Suzhou</strong>, joined by geography students from Grades 10 to 12.</p>
        {gallery(fieldTripPhotos, 'interests-gallery')}
      </section>
      <section className="interests-section">
        <div className="interests-section-heading"><span>02</span><h2>Observation Drawings</h2></div>
        <p>I enjoy <strong>observing cities</strong> and capturing their everyday details through drawing. This collection includes sketches from my fieldwork in <strong>Tongli Ancient Town</strong> and observations made while exploring <strong>Macau</strong>. Through drawing, I pay closer attention to street layouts, architecture, and how people interact with their surroundings, discovering details that might otherwise go unnoticed.</p>
        {gallery(observationDrawings, 'interests-drawings')}
      </section>
      <dialog className="spatial-dialog" ref={dialog} aria-label="Enlarged geography image" onClose={() => setZoomed(null)}>
        <form method="dialog"><button>Close ×</button></form>
        {zoomed && <figure><img src={zoomed.src} alt={zoomed.label} /><figcaption>{zoomed.label}</figcaption></figure>}
      </dialog>
    </article>
  )
}

function MusicPage() {
  return (
    <article className="interests-page">
      <header className="interests-hero interests-hero--music">
        <p className="interests-kicker">PERSONAL ARCHIVE / OTHER INTERESTS</p>
        <h1>Music</h1>
        <p className="interests-lead">13 years of Piano</p>
      </header>
      <section className="interests-section interests-section--music">
        <div className="interests-music-list">
          <div className="interests-music-item">
            <div><h3>Piano Performance</h3><p>Polonaise – Piano</p></div>
            <div className="interests-music-media">
              <InterestVideo title="Polonaise – Piano" youtubeId={youtubeIds.piano} poster={polonaisePoster} showCaption={false} />
              <figure className="interests-certificate">
                <button type="button" onClick={() => document.getElementById('piano-certificate-dialog').showModal()} aria-label="Enlarge piano certificate">
                  <img src={pianoCertificate} alt="Shanghai Conservatory of Music Piano Grade 10 certificate" loading="lazy" />
                </button>
              </figure>
              <dialog className="spatial-dialog" id="piano-certificate-dialog" aria-label="Enlarged piano certificate">
                <form method="dialog"><button>Close ×</button></form>
                <figure><img src={pianoCertificate} alt="Shanghai Conservatory of Music Piano Grade 10 certificate" /></figure>
              </dialog>
            </div>
          </div>
          <div className="interests-music-item">
            <div><h3>Rap</h3><p>SFLS’s Top 10 Singers — Third Place · Woke Up</p></div>
            <InterestVideo title="Woke Up — Cover Clip" vimeoId={vimeoIds.rap} poster={wokeUpPoster} portrait showCaption={false} />
          </div>
        </div>
      </section>
    </article>
  )
}

function TongliResearch() {
  const [zoomed, setZoomed] = useState(null)
  const dialog = useRef(null)
  const studies = [
    {
      number: '01', title: 'GIS Mapping of Conflict Hotspots', note: 'Mapping where pedestrian and e-bike conflicts occur across the historic town.',
      layout: 'wide',
      images: [{ src: tongliGis, label: 'GIS mapped distribution of conflicts in Tongli Ancient Town' }],
    },
    {
      number: '02', title: 'Street Width Measuring', note: 'On-site measurements documenting the limited width of shared streets.',
      layout: 'pair',
      images: [
        { src: tongliWidth1, label: 'Measuring the width of a shared street in Tongli Ancient Town' },
        { src: tongliWidth2, label: 'Recording paving and passage dimensions on site' },
      ],
    },
    {
      number: '03', title: 'iPad-drawn Map of Key Research Areas', note: 'A spatial overview of key streets, activity nodes and research areas.',
      layout: 'portrait',
      images: [{ src: tongliIpadMap, label: 'iPad-drawn map of main areas in Tongli Ancient Town' }],
    },
    {
      number: '04', title: 'Street Activity and Movement Patterns', note: 'Observations of how different groups use the streets throughout the day.',
      layout: 'portrait',
      images: [{ src: tongliActivity, label: 'Activity record: pedestrian dwell time, rest areas and delivery rider routes' }],
    },
    {
      number: '05', title: 'Survey Results (N=320)', note: 'Questionnaire findings on street use, perceived conflicts and user needs.',
      layout: 'charts',
      images: [
        { src: tongliSurveyRelationship, label: 'Relationship to Tongli Ancient Town — survey results (N=320)' },
        { src: tongliSurveyConflicts, label: 'Perceived seriousness and most troublesome spaces — survey results (N=320)' },
        { src: tongliSurveyTime, label: 'Time periods of pedestrian–vehicle conflicts — survey results (N=320)' },
      ],
    },
  ]

  function enlarge(item) {
    setZoomed(item)
    dialog.current.showModal()
  }

  return (
    <article className="tongli-article">
      <header className="tongli-hero">
        <p className="tongli-kicker">RESEARCH / URBAN STUDIES</p>
        <h1>Tongli Research: Pedestrian-e-bike conflicts</h1>
        <p className="tongli-intro">
          Who gets to use a street when everyone has a legitimate reason to be there? In my hometown, <strong>Tongli Ancient Town</strong>, tourists, residents, shop owners, and e-bike riders share narrow historic streets, often with competing needs. Through this <strong>4-month research</strong>, I discovered that these conflicts result not simply from traffic congestion, but from competing demands for limited public space. In response, I proposed time-based traffic management and spatial separation, and designed <a href="#05-urban-balance">Urban Balance</a>.
        </p>
      </header>
      <div className="tongli-study-list">
        {studies.map((study) => (
          <section className="tongli-study" key={study.number}>
            <div className="tongli-study-heading">
              <span>{study.number}</span>
              <div><h2>{study.title}</h2><p>{study.note}</p></div>
            </div>
            <div className={'tongli-media-grid tongli-media-grid--' + study.layout}>
              {study.images.map((item) => (
                <figure className="tongli-figure" key={item.src}>
                  <button type="button" onClick={() => enlarge(item)} aria-label={'Enlarge ' + item.label}>
                    <img src={item.src} alt={item.label} />
                  </button>
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
      <footer className="tongli-outcome">
        <span>RESEARCH OUTCOME</span>
        <h2>From understanding street conflicts to proposing spatial intervention.</h2>
        <p>My findings suggested that street conflicts varied by location and time of day. Rather than proposing a complete ban on e-bikes, I explored time-based traffic management and spatial separation to accommodate the needs of residents, visitors, shop owners, and delivery riders. This exploration led to the development of Urban Balance, a foldable modular street installation designed to support safer and more flexible use of shared streets.</p>
        <a href="#05-urban-balance">Explore Urban Balance ↗</a>
      </footer>
      <dialog className="spatial-dialog" ref={dialog} aria-label="Enlarged Tongli Research image" onClose={() => setZoomed(null)}>
        <form method="dialog"><button>Close ×</button></form>
        {zoomed && <figure><img src={zoomed.src} alt={zoomed.label} /><figcaption>{zoomed.label}</figcaption></figure>}
      </dialog>
    </article>
  )
}

function UrbanBalance() {
  const [zoomed, setZoomed] = useState(null)
  const dialog = useRef(null)

  function enlarge(item) {
    setZoomed(item)
    dialog.current.showModal()
  }

  const riderPhotos = [
    { src: rider01, label: 'Delivery rider riding along a street at night' },
    { src: rider02, label: 'Delivery rider waiting at a pickup point' },
    { src: rider03, label: 'Delivery rider checking an order on the phone' },
    { src: rider04, label: 'Delivery rider passing through a narrow lane' },
    { src: rider05, label: 'Two delivery riders sharing a side street' },
  ]
  const sketch = { src: urbanBalanceSketch, label: 'Site analysis sketch: pedestrian rest area, delivery rider rest area and conflict zones' }
  const diagram = { src: urbanBalanceDiagram, label: 'Four modular configurations of Urban Balance' }
  const render = { src: urbanBalanceRender, label: 'Urban Balance installation rendered in street context' }

  return (
    <article className="urban-balance-article">
      <header className="urban-balance-hero">
        <p className="urban-balance-kicker">SPATIAL DESIGN / URBAN INTERVENTION</p>
        <h1>Urban Balance</h1>
        <p className="urban-balance-intro">
          Based on my <strong>Tongli research</strong>, I designed <strong>Urban Balance</strong>, a foldable modular street installation that separates pedestrian and e-bike flows while providing seating and parking spaces. Invited by the local government, I presented my research and proposal.
        </p>
        <div className="urban-balance-addendum">
          <p>When closed, the installation takes the form of a single vertical panel. When unfolded, it provides either parking space for e-bikes or seating for pedestrians, effectively separating the two groups on opposite sides of the structure.</p>
          <p>The name Urban Balance reflects both its adaptable form and my attempt to balance the competing needs of pedestrians and e-bike riders in shared street space.</p>
          <p className="urban-balance-status">1:1 installation in progress</p>
        </div>
      </header>

      <section className="urban-balance-media-section urban-balance-photography">
        <div className="urban-balance-photo-layout">
          <div className="urban-balance-photo-copy">
            <span className="urban-balance-index">01</span>
            <h2>Photographic Series</h2>
            <p>This photographic series documents the daily routines of food delivery riders, capturing moments of order pickup and delivery at different times of the day.</p>
          </div>
          <div className="urban-balance-photos">
            <figure className="tongli-figure urban-balance-photo">
              <button type="button" onClick={() => enlarge(riderPhotos[0])} aria-label={'Enlarge ' + riderPhotos[0].label}>
                <img src={riderPhotos[0].src} alt={riderPhotos[0].label} loading="lazy" />
              </button>
            </figure>
            <div className="urban-balance-photo-row">
              {riderPhotos.slice(1, 4).map((item) => (
                <figure className="tongli-figure urban-balance-photo" key={item.src}>
                  <button type="button" onClick={() => enlarge(item)} aria-label={'Enlarge ' + item.label}>
                    <img src={item.src} alt={item.label} loading="lazy" />
                  </button>
                </figure>
              ))}
            </div>
            <figure className="tongli-figure urban-balance-photo urban-balance-photo--last">
              <button type="button" onClick={() => enlarge(riderPhotos[4])} aria-label={'Enlarge ' + riderPhotos[4].label}>
                <img src={riderPhotos[4].src} alt={riderPhotos[4].label} loading="lazy" />
              </button>
            </figure>
          </div>
        </div>
      </section>

      <section className="urban-balance-media-section urban-balance-slime-section" aria-label="Slime Mold Riders">
        <div className="urban-balance-media-heading">
          <span className="urban-balance-index">02</span>
          <div>
            <h2>Slime Mold Riders</h2>
            <p>Adaptive network simulation and physical model</p>
          </div>
        </div>
        <div className="slime-mold-copy">
          <p>As I traced delivery riders’ routes across the city, their branching patterns reminded me of slime mold. The resemblance felt particularly fitting given their shared connection to food. Using an algorithm that mimics how slime mold forms adaptive networks in search of food, I digitally simulated the dispersal of delivery riders across the urban landscape and translated the resulting patterns into a physical model.</p>
        </div>
        <div className="slime-mold-gallery slime-mold-gallery--grasshopper">
          <figure className="tongli-figure">
            <button type="button" onClick={() => enlarge({ src: slimeImage('grasshopper'), label: 'Grasshopper slime mold algorithm definition' })} aria-label="Enlarge Grasshopper definition">
              <img src={slimeImage('grasshopper')} alt="Grasshopper slime mold algorithm definition" loading="lazy" />
            </button>
          </figure>
        </div>
        <div className="slime-mold-gallery slime-mold-gallery--analysis">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
            const item = { src: slimeImage('analysis-' + n), label: 'Slime mold analysis process · step ' + n }
            return (
              <figure className="tongli-figure" key={item.src}>
                <button type="button" onClick={() => enlarge(item)} aria-label={'Enlarge ' + item.label}>
                  <img src={item.src} alt={item.label} loading="lazy" />
                </button>
              </figure>
            )
          })}
        </div>
        <div className="slime-mold-gallery slime-mold-gallery--model">
          {[
            ['model-1', 'Wireframe construction'],
            ['model-5', 'Physical model components and assembly'],
            ['model-6', 'Assembled block structure'],
            ['model-2', 'Final model with slime mold network — view I'],
            ['model-3', 'Final model with slime mold network — view II'],
            ['model-4', 'Final model with slime mold network — view III'],
          ].map(([file, label]) => {
            const item = { src: slimeImage(file), label }
            return (
              <figure className="tongli-figure" key={item.src}>
                <button type="button" onClick={() => enlarge(item)} aria-label={'Enlarge ' + label}>
                  <img src={item.src} alt={label} loading="lazy" />
                </button>
              </figure>
            )
          })}
        </div>
      </section>

      <section className="urban-balance-media-section">
        <div className="urban-balance-media-heading">
          <span className="urban-balance-index">03</span>
          <div>
            <h2>1:5 Arduino Prototype</h2>
            <p>Physical prototype and interaction demonstration</p>
          </div>
        </div>
        <div className="urban-balance-video-wrap">
          <YouTubePlayer
            id={youtubeIds.urbanBalance}
            title="1:5 Arduino Prototype"
            poster={urbanBalancePoster}
            className="urban-balance-video"
          />
        </div>
      </section>

      <section className="urban-balance-media-section urban-balance-simulation">
        <div className="urban-balance-media-heading">
          <span className="urban-balance-index">04</span>
          <div>
            <h2>Simulation</h2>
            <p>Spatial arrangement and street-use scenario</p>
          </div>
        </div>
        <div className="urban-balance-gallery urban-balance-gallery--sketch">
          <figure className="tongli-figure">
            <button type="button" onClick={() => enlarge(sketch)} aria-label={'Enlarge ' + sketch.label}>
              <img src={sketch.src} alt={sketch.label} />
            </button>
            <figcaption>{sketch.label}</figcaption>
          </figure>
        </div>
        <div className="urban-balance-gallery urban-balance-gallery--diagram">
          <figure className="tongli-figure">
            <button type="button" onClick={() => enlarge(diagram)} aria-label={'Enlarge ' + diagram.label}>
              <img src={diagram.src} alt={diagram.label} />
            </button>
            <figcaption>{diagram.label}</figcaption>
          </figure>
        </div>
        <div className="urban-balance-gallery urban-balance-gallery--render">
          <figure className="tongli-figure">
            <button type="button" onClick={() => enlarge(render)} aria-label={'Enlarge ' + render.label}>
              <img src={render.src} alt={render.label} />
            </button>
            <figcaption>{render.label}</figcaption>
          </figure>
        </div>
      </section>
      <dialog className="spatial-dialog" ref={dialog} aria-label="Enlarged Urban Balance image" onClose={() => setZoomed(null)}>
        <form method="dialog"><button>Close ×</button></form>
        {zoomed && <figure><img src={zoomed.src} alt={zoomed.label} /><figcaption>{zoomed.label}</figcaption></figure>}
      </dialog>
    </article>
  )
}

function closeOtherMenus(event) {
  if (!event.currentTarget.open) return
  document.querySelectorAll('.archive-header details.spatial-nav[open]').forEach((menu) => {
    if (menu !== event.currentTarget) menu.open = false
  })
}

function App() {
  const [page, setPage] = useState(() => window.location.hash.slice(1))
  const headerRef = useRef(null)
  const pendingAnchor = useRef(null)
  const category = Object.hasOwn(categories, page) ? categories[page] : null
  const theme = spatialThemes.find(({ id }) => id === page)
  const activeGroup = navGroups.find((group) => group.some(([id]) => id === page))
  const activeIndex = activeGroup ? activeGroup.findIndex(([id]) => id === page) : -1
  const isSpatial = Boolean(theme) || page === '05-urban-balance'
  const isEditorial = page === 'trendsetters' || page === 'ihosa-psa' || page === 'school-musical'
  const rootClass = [
    'archive',
    !category && !theme && page !== 'about' ? 'archive-home' : '',
    isSpatial ? 'archive-spatial' : '',
    isEditorial ? 'archive-editorial' : '',
  ].filter(Boolean).join(' ')

  useEffect(() => {
    function closeMenusOutside(event) {
      if (event.target.closest('.archive-header nav')) return
      document.querySelectorAll('.archive-header details.spatial-nav[open]').forEach((menu) => {
        menu.open = false
      })
    }
    document.addEventListener('click', closeMenusOutside)
    return () => document.removeEventListener('click', closeMenusOutside)
  }, [])

  useEffect(() => {
    function updatePage() {
      const nextPage = window.location.hash.slice(1)
      setPage(nextPage)
      if (Object.hasOwn(categories, nextPage) || spatialThemes.some(({ id }) => id === nextPage)) window.scrollTo(0, 0)
    }

    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  useEffect(() => {
    const anchor = pendingAnchor.current
    pendingAnchor.current = null
    if (!anchor) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(workAnchor(anchor))?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [page])

  useEffect(() => {
    const header = headerRef.current
    let previous = Math.max(0, window.scrollY)
    let direction = 0
    let distance = 0
    delete header.dataset.hidden

    function updateHeader() {
      const current = Math.max(0, window.scrollY)
      const delta = current - previous
      previous = current
      if (!delta) return
      if (Math.sign(delta) !== direction) {
        direction = Math.sign(delta)
        distance = 0
      }
      distance += Math.abs(delta)
      if (current < 12 || (direction < 0 && distance >= 5)) delete header.dataset.hidden
      if (direction > 0 && distance > 16 && current > header.offsetHeight && !header.matches(':focus-within, :has(details[open])')) header.dataset.hidden = 'true'
    }

    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [page])

  return (
    <div className={rootClass} id="home">
      <header className="archive-header" ref={headerRef}>
        <h1>
          <a href="#home" aria-current={!category && !theme ? 'page' : undefined}>
            Cecilia Ma <span>— Personal Archive</span>
          </a>
        </h1>

        <nav aria-label="Portfolio">
          {navGroups.map((items, groupIndex) => (
            <details className="spatial-nav" onToggle={closeOtherMenus} key={groupIndex}>
              <summary aria-current={groupIndex === 3 && page.startsWith('interest-') ? 'page' : undefined}>
                {['Spatial Design', 'Research', 'Fashion & Media', 'Other Interests'][groupIndex]}
              </summary>
              <div className="spatial-menu">
                {items.map(([id, label]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={page === id ? 'page' : undefined}
                    onClick={(event) => { event.currentTarget.closest('details').open = false }}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </details>
          ))}
          <a href="#about" aria-current={page === 'about' ? 'page' : undefined}>About</a>
        </nav>
      </header>

      <main>
        {theme ? (
          <SpatialDesign key={theme.id} theme={theme} />
        ) : (page === 'research' || page === 'yuanpei-research') ? (
          <ScentWalk />
        ) : page === '05-urban-balance' ? (
          <UrbanBalance />
        ) : page === 'hip-hop-city' ? (
          <HipHopCity />
        ) : page === 'tongli-research' ? (
          <TongliResearch />
        ) : page === 'trendsetters' ? (
          <MediaEditorial photos={trendPhotos} />
        ) : page === 'ihosa-psa' ? (
          <MediaEditorial key="hosa" youtubeId={youtubeIds.psa} poster={hosaCover} />
        ) : page === 'school-musical' ? (
          <MediaEditorial key="musical" youtubeId={youtubeIds.musical} musical />
        ) : page === 'interest-dance' ? (
          <DancePage />
        ) : page === 'interest-geography' ? (
          <GeographyPage />
        ) : page === 'interest-music' ? (
          <MusicPage />
        ) : page === 'about' ? (
          <AboutPage />
        ) : category ? (
          <section className="archive-section" id={page}>
            <h2>{category}</h2>
          </section>
        ) : (
          <>
            <section className="home-about" aria-label="About Cecilia Ma">
              <div className="home-about-text">
                <AboutIntro />
              </div>
              <figure className="about-portrait">
                <img src={aboutPortrait} alt="Cecilia Ma" />
              </figure>
            </section>
            <div className="home-selected-divider" aria-hidden="true">Selected Project</div>
            <HomeCarousel onOpenProject={(work) => { pendingAnchor.current = work || null }} />
          </>
        )}
      </main>
      {activeGroup && <ProjectSwitcher items={activeGroup} index={activeIndex} />}
    </div>
  )
}

export default App