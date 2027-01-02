const images = import.meta.glob('../assets/spatial-design/0[1-4]-*/images/*.{jpg,jpeg,png}', {
  eager: true,
  import: 'default',
  query: '?url',
})

const row = (columns, ...items) => ({ columns, items })
const photo = (file, caption, inset) => ({ file, caption, inset })
const view = (name, ...files) => ({ name, photos: files.map((file) => photo(file)) })
const crop = (file, position, scale, caption, inset, ratio = '1') => ({
  ...photo(file, caption, inset),
  framing: { position, scale, ratio },
})

export const spatialThemes = [
  {
    id: '01-over-visualized-city',
    name: 'Urban Overload',
    works: [
      {
        title: 'Spatial Echoes',
        dark: true,
        details: 'Bamboo skewers, flexible mirror sheet, clear plastic tubing, cardstock · 30 × 20 × 20 cm · 2026.7',
        description: 'Cities are saturated with information, and navigating fragmented, overlapping visual messages can easily lead to sensory overload. This architectural model aims to simulate how overwhelming amounts of information, colors, and visual stimuli travel through the city like echoes.',
        plates: [
          { layout: 'study', ...row('repeat(3, 1fr)', photo('_407_80', 'Interior Detail View'), '_406_80', photo('_404_80', 'Mirror Reflections')) },
          { layout: 'hero', ...row('1fr', photo('_405_80', 'Final Model')) },
        ],
      },
      {
        title: 'Two Faces of the City',
        dark: true,
        details: 'Foam blocks, projector · 30 × 25 × 10 cm · 2026.8',
        description: 'Cities have a bustling side, filled with densely packed billboards and vibrant neon lights, but also a quiet side, defined by residential neighborhoods and peaceful streets. Through projections cast from two different 45-degree angles, this architectural model explores the duality of urban life and the striking contrast between its chaotic and tranquil sides.',
        plates: [
          { layout: 'faces-comparison', ...row('0.58fr 1fr 1fr',
            photo('_435_80', 'Original White Block Model'),
            crop('_437_80', '48% 55%', 1.05, 'The First Face: Bustling City'),
            crop('_436_80', '51% 54%', 1.04, 'The Second Face: Quiet City'),
          ) },
          { layout: 'hero', ...row('1fr', photo('_434_80', 'Final Model: Two Faces Combined')) },
        ],
      },
      {
        title: 'The City’s Second Skin',
        details: 'Wood brick, printed paper, flexible mirror sheet, acrylic sheet · 30 × 20 × 10 cm · 2026.9',
        description: 'Billboards can be seen as the second skin of a city. In this project, I studied Shibuya, Tokyo, focusing on its iconic neon lights, billboards, and pedestrian flows. Transparent acrylic panels represent this seemingly weightless layer of advertisements floating above the city, contrasting with and simultaneously shaping its underlying urban elements: paths, edges, districts, nodes, and landmarks.',
        plates: [{ layout: 'model', label: 'Second Skin views', views: [
          view('Overall Model', '_394_80'),
          view('City Center', '_396_80'),
          view('Mirror Reflection', '_398_80'),
        ] }],
      },
    ],
  },
  {
    id: '02-nature-and-spatial-experience',
    name: 'Woven into Nature',
    works: [
      {
        title: 'From Bark to Space',
        description: 'I used ink and cotton paper to capture the textures of tree bark, transforming them into 2D patterns and eventually developing them into 3D models to explore new spatial relationships. I applied artificial bark paper to the surfaces to recreate the irregular, rough texture of natural bark.',
        plates: [
          { layout: 'bark-process', ...row('0.58fr 1fr',
            crop('_138_80', '50% 45%', 1, 'Tree Bark Imprinting', undefined, '2.36'),
            photo('_409_80', 'Process Model'),
          ) },
          { layout: 'study', ...row('repeat(3, 1fr)',
            photo('_294_722', 'Ink Rubbing of Tree Bark'),
            photo('_292_722', '2D Transformation Of Tree Bark Texture Printing'),
            photo('_139_80', 'Tree Bark Study'),
          ) },
          { layout: 'detail-final', ...row('repeat(3, 1fr)',
            photo('_411_80', 'Detail Views From Different Angles I'),
            photo('_414_80', 'Detail Views From Different Angles II'),
            photo('_412_80', 'Final Model · PVC foam board, bark paper · 20 × 30 × 20 cm · 2025.11'),
          ) },
        ],
      },
      {
        title: 'Woven into Nature',
        description: 'In this project, I wanted to emphasize the integration of architecture and nature, so I conducted extensive site research. From overlapping leaf shadows to combinations of leaf rubbings and material experiments, I sought to incorporate elements of the natural environment into every stage of model development.',
        plates: [
          { label: 'Leaf Overlap Analysis', layout: 'flat', ...row('repeat(3, 1fr)',
            photo('_195_80', 'Leaf Overlap Analysis I'),
            photo('_194_80', 'Leaf Overlap Analysis II'),
            photo('_196_80', 'Leaf Overlap Analysis III'),
          ) },
          { label: 'Drawing Analysis', layout: 'flat', ...row('repeat(3, 1fr)',
            photo('_193_80', 'Drawing Analysis I'),
            photo('_192_80', 'Drawing Analysis II'),
            photo('_235_80', 'Drawing Analysis III'),
          ) },
          { label: 'Collage', layout: 'flat', ...row('1fr 1fr',
            photo('_228_80', 'Layered Leaves Collage'),
            photo('_140_80', 'Environmental Texture Imprinting Collage'),
          ) },
          { label: 'Material Experimentation', layout: 'compact', ...row('1fr 1fr',
                { label: 'Elastic Fabric', ...row('repeat(3, 1fr)', crop('_218_80', '50% 53%', 1.04), crop('_219_80', '50% 50%', 1.02), crop('_220_80', '51% 51%', 1.03)) },
                { label: 'Paper Sheets', ...row('repeat(3, 1fr)', crop('图片编辑需求 (4)', '50% 69%', 1.09), crop('图片编辑需求 (5)', '49% 67%', 1.1), crop('图片颜色修改 (2)', '50% 66%', 1.06)) },
                { label: 'Bamboo Strips', ...row('repeat(3, 1fr)', crop('_229_80', '49% 57%', 1.03), crop('_230_80', '51% 57%', 1.03), crop('_231_80', '50% 58%', 1.04)) },
                { label: 'Mixed Material', ...row('repeat(3, 1fr)', crop('图片编辑需求 (6)', '50% 65%', 1.07), crop('图片颜色修改 (1)', '51% 62%', 1.04), crop('图片颜色修改', '49% 66%', 1.06)) },
          ) },
          {
            layout: 'woven',
            label: 'Woven into Nature views',
            noteSide: 'left',
            note: 'The final model is situated on a lakeside slope in a wetland park. It combines elastic fabric, bamboo strips, and cardstock to evoke the sense of breathing found in nature, particularly the water. Arches formed by interwoven materials create pathways that guide pedestrian movement. The overall structure blends into and responds to its natural surroundings.',
            views: [
              view('Final Model', '项目一封面图（已p）'),
              view('Top View', '俯视图已p'),
              view('Model Detail I', 'woven-view-1'),
              view('Model Detail II', 'woven-view-2'),
              view('Overall Model', 'woven-view-3'),
            ],
          },
        ],
      },
    ],
  },
  {
    id: '03-jiangnan-brick-and-tile',
    name: 'Reassembling Jiangnan',
    works: [
      {
        title: 'Stacking Jiangnan',
        details: 'Corrugated cardboard, wooden strips, PVC foam board, bamboo skewers, fuse beads · 30 × 25 × 15 cm · 2025.12',
        description: 'This project extracts two representative architectural elements from the traditional water towns of Jiangnan, China: bricks and roof tiles. Through transformation, stacking, and recombination, these elements form walls punctuated by traditional Chinese garden-style windows, bringing together different features of vernacular architecture.',
        plates: [
          { label: 'Traditional Element Extraction', layout: 'comparison', ...row('repeat(4, 1fr)',
            crop('_118_80', '49% 52%', 1.46), crop('_119_80', '49% 55%', 1.13),
            crop('_92_80', '50% 52%', 1.03), crop('_93_80', '51% 54%', 1.01),
          ) },
          { layout: 'process', ...row('1fr', photo('_399_80', 'Overall Model')) },
          { layout: 'hero', ...row('1fr', photo('_400_80', 'Final Model')) },
        ],
      },
      {
        title: 'Brick, Tile, Joint',
        dark: true,
        details: 'Bamboo skewers, PVC foam board, cardstock · 45 × 25 × 25 cm · 2026.2–2026.3',
        description: 'Continuing my exploration of architectural elements from Jiangnan water towns, I applied their traditional arrangement patterns to the surfaces of small house models. I then experimented with new compositions, progressively developing these elements from lines to planes and finally to 3D volumes.',
        plates: [
          { layout: 'spread', ...row('0.8fr 1fr 1fr',
            photo('suzhou-reference-web', 'Traditional Architecture Of Suzhou Style'),
            { label: 'Traditional Element Arrangements', ...row('repeat(3, 1fr)', '161037_951', '161043_681', '161046_597') },
            { label: 'Patterns Applied To House Surfaces', ...row('repeat(3, 1fr)', '2', '图层 1', '3') },
          ) },
          { label: 'Line Plane Volume views', layout: 'drawing-views', views: [
            { name: 'Line', photos: [crop('_123_80', '49% 61%', 1.04, undefined, '_125_80', '4 / 3')] },
            { name: 'Plane', photos: [crop('_126_80', '53% 63%', 1.03, undefined, '_134_80', '4 / 3')] },
            { name: 'Volume', photos: [crop('_129_80', '50% 63%', 1.07, undefined, '_132_80', '4 / 3')] },
          ] },
          { layout: 'model-spread', ...row('0.65fr 1.35fr',
            row('1fr', row('1fr 1fr', '_179_80', '_180_80'), photo('_178_80', 'Concept Collage')),
            photo('封面图', 'Perspective View Of Overall Model'),
          ) },
          {
            layout: 'model-spread chapter-finish',
            noteSide: 'right',
            note: 'The final model combines a variety of materials to create a roofless pavilion: an open assembly of interconnected modules that offers a contemporary reinterpretation of traditional architectural elements.',
            ...row('0.55fr 1.45fr', photo('design-sketch-web', 'Design Process Sketch'), photo('图层 0', 'Overall Model')),
          },
        ],
      },
      {
        title: 'Interlock',
        details: 'Inspired by traditional Chinese mortise-and-tenon joinery, I designed three components with complementary shapes that interlock to form a single three-dimensional module. By repeating and connecting these modules horizontally and vertically, I explored how repetition generates spatial order and complexity.',
        plates: [
          { layout: 'interlock-pair', ...row('4fr 9fr', 'interlock-6', 'interlock-1') },
          { layout: 'interlock-main', ...row('1fr', 'interlock-4') },
          { layout: 'interlock-trio', ...row('repeat(3, 1fr)', 'interlock-2', 'interlock-3', 'interlock-5') },
        ],
      },
    ],
  },
  {
    id: '04-divergence-and-dispersal',
    name: 'Divergence & Dispersal',
    works: [
      {
        title: 'Divergence & Dispersal',
        dark: true,
        description: 'In the early stages of this project, I analyzed how rivers diverge and disperse, as well as how water flows are reflected when encountering obstacles. I created a dot diagram of a river delta to illustrate branching patterns and examined differences in flow velocity and elevation between the upper, middle, and lower reaches of a river.',
        plates: [
          { layout: 'spread', ...row('1.4fr 1fr', photo('一张实拍delta', 'Inspiration: Colorado River Delta'),
              { label: 'Dot Diagram: River Branching', ...row('repeat(3, 1fr)', '1', '2', '3', '4', '5', '6', '7', '8', '9') },
          ) },
          { layout: 'spread-analysis', ...row('0.65fr 1.35fr',
            { label: 'River sections', layout: 'river-flat', ...row('1fr',
              { label: 'Upstream · Steep slope and large elevation drop', ...row('repeat(3, 1fr)', '11', '_253_80', '_255_80') },
              { label: 'Midstream · River splits into channels', ...row('repeat(3, 1fr)', '22', '_254_80', '_256_80') },
              { label: 'Downstream · Water spreads over low, flat terrain', ...row('repeat(3, 1fr)', '33', '_252_80', '_257_80') },
            ) },
            photo('_462_80', 'Reflection Analysis Drawing'),
          ) },
          { label: 'Flow Around Obstacles', layout: 'obstacles', ...row('repeat(4, 1fr)', '_318_80', '_319_80', '_317_80', '_52_80') },

          {
            layout: 'cube-spread',
            noteSide: 'left',
            note: 'The final model uses shrink plastic sheets to represent the turbulent currents of the upper reaches, curved bamboo strips to illustrate river branching, and sharply bent bamboo strips to express the relatively flat water surface of the lower reaches and the sudden redirection of water when it encounters obstacles. Together, these materials and forms capture the complexity of river divergence and dispersal.',
            ...row('2.25fr 1fr', { layout: 'final', label: 'Cube model views', views: [
            { ...view('Overall Model', '图层 0'), caption: 'Overall Model · 60 × 60 × 60 cm · 2026.3–2026.4' },
            view('Alternate View', '_351_80'),
          ] },
          { layout: 'details', ...row('1fr',
            row('1fr 1fr', photo('_349_80', 'Material and Rod Detail'), photo('_350_80', 'Connection Detail')),
            photo('_352_80', 'Material and Structure Detail'),
          ) }) },
        ],
      },
    ],
  },
]

export function workAnchor(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function spatialImage(theme, file) {
  const matches = Object.entries(images).filter(([path]) => {
    if (!path.includes(`/${theme}/images/`)) return false

    const name = path.split('/').at(-1).replace(/\.[^.]+$/, '')
    return file.startsWith('_') || /^1610/.test(file) ? name.endsWith(file) : name === file
  })
  if (matches.length !== 1) throw new Error(`Expected one image for ${theme}/${file}, found ${matches.length}`)
  return matches[0][1]
}



