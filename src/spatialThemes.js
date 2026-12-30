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
        plates: [
          { layout: 'study', ...row('repeat(3, 1fr)', photo('_407_80', 'Interior Detail View'), '_406_80', photo('_404_80', 'Mirror Reflections')) },
          { layout: 'hero', ...row('1fr', photo('_405_80', 'Final Model')) },
        ],
      },
      {
        title: 'Two Faces of the City',
        dark: true,
        details: 'Foam blocks, projector · 30 × 25 × 10 cm · 2026.8',
        plates: [
          { layout: 'comparison', ...row('1fr 1fr',
            crop('_437_80', '48% 55%', 1.05, 'The First Face: Bustling City'),
            crop('_436_80', '51% 54%', 1.04, 'The Second Face: Quiet City'),
          ) },
          { layout: 'reference', ...row('1fr', photo('_435_80', 'Original White Block Model')) },
          { layout: 'hero', ...row('1fr', photo('_434_80', 'Final Model: Two Faces Combined')) },
        ],
      },
      {
        title: 'The City’s Second Skin',
        details: 'Wood brick, printed paper, flexible mirror sheet, acrylic sheet · 30 × 20 × 10 cm · 2026.9',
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
        plates: [
          { layout: 'bark', ...row('1fr 1fr', photo('_294_722', 'Tree Bark Imprinting'), photo('_292_722', '2D Transformation Of Tree Bark Texture Printing')) },
          { layout: 'process', ...row('1fr', photo('_409_80', 'Process Model')) },
          { layout: 'study', ...row('repeat(4, 1fr)', '_138_80', '_139_80', photo('_411_80', 'Detail Views From Different Angles'), '_414_80') },
          { layout: 'hero-side', ...row('1fr', photo('_412_80', 'Final Model · PVC foam board, bark paper · 20 × 30 × 20 cm · 2025.11')) },
        ],
      },
      {
        title: 'Woven into Nature',
        plates: [
          { layout: 'spread', ...row('1fr',
              { label: 'Leaf Overlap Analysis views', layout: 'drawing-views', views: [
                { ...view('Leaf Overlap Analysis I', '_195_80'), caption: 'Leaf Overlap Analysis' },
                { ...view('Leaf Overlap Analysis II', '_194_80'), caption: 'Leaf Overlap Analysis' },
                { ...view('Leaf Overlap Analysis III', '_196_80'), caption: 'Leaf Overlap Analysis' },
              ] },
              { label: 'Drawing Analysis views', layout: 'drawing-views', views: [
                { ...view('Drawing Analysis I', '_193_80'), caption: 'Drawing Analysis' },
                { ...view('Drawing Analysis II', '_192_80'), caption: 'Drawing Analysis' },
                { ...view('Drawing Analysis III', '_235_80'), caption: 'Drawing Analysis' },
              ] },
              { label: 'Collage views', layout: 'drawing-views', views: [
                { ...view('Layered Leaves', '_228_80'), caption: 'Layered Leaves Collage' },
                { ...view('Environmental Texture', '_140_80'), caption: 'Environmental Texture Imprinting Collage' },
              ] },
          ) },
          { label: 'Material Experimentation', layout: 'compact', ...row('1fr 1fr',
                { label: 'Elastic Fabric', ...row('repeat(3, 1fr)', crop('_218_80', '50% 53%', 1.04), crop('_219_80', '50% 50%', 1.02), crop('_220_80', '51% 51%', 1.03)) },
                { label: 'Paper Sheets', ...row('repeat(3, 1fr)', crop('图片编辑需求 (4)', '50% 69%', 1.09), crop('图片编辑需求 (5)', '49% 67%', 1.1), crop('图片颜色修改 (2)', '50% 66%', 1.06)) },
                { label: 'Bamboo Strips', ...row('repeat(3, 1fr)', crop('_229_80', '49% 57%', 1.03), crop('_230_80', '51% 57%', 1.03), crop('_231_80', '50% 58%', 1.04)) },
                { label: 'Mixed Material', ...row('repeat(3, 1fr)', crop('图片编辑需求 (6)', '50% 65%', 1.07), crop('图片颜色修改 (1)', '51% 62%', 1.04), crop('图片颜色修改', '49% 66%', 1.06)) },
          ) },
          { layout: 'woven', label: 'Woven into Nature views', views: [
            view('Final Model', '项目一封面图（已p）'),
            view('Top View', '俯视图已p'),
          ] },
        ],
      },
    ],
  },
  {
    id: '03-jiangnan-brick-and-tile',
    name: 'Brick, Tile, Joint',
    works: [
      {
        title: 'Stacking Jiangnan',
        details: 'Corrugated cardboard, wooden strips, PVC foam board, bamboo skewers, fuse beads · 30 × 25 × 15 cm · 2025.12',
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
          { layout: 'model-spread chapter-finish', ...row('0.55fr 1.45fr', photo('design-sketch-web', 'Design Process Sketch'), photo('图层 0', 'Overall Model')) },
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
        plates: [
          { layout: 'spread', ...row('0.85fr 1.15fr', photo('一张实拍delta', 'Inspiration: Colorado River Delta'),
              { label: 'Dot Diagram: River Branching', ...row('repeat(3, 1fr)', '1', '2', '3', '4', '5', '6', '7', '8', '9') },
          ) },
          { layout: 'spread', ...row('1.2fr 0.9fr',
            { label: 'River sections', layout: 'river', views: [
              { ...view('Upstream', '11', '_253_80', '_255_80'), caption: 'Upstream · Steep slope and large elevation drop' },
              { ...view('Midstream', '22', '_254_80', '_256_80'), caption: 'Midstream · River splits into channels' },
              { ...view('Downstream', '33', '_252_80', '_257_80'), caption: 'Downstream · Water spreads over low, flat terrain' },
            ] },
            photo('_462_80', 'Reflection Analysis Drawing'),
          ) },
          { layout: 'feature', ...row('1fr',
            { label: 'Material Studies', ...row('1fr',
              row('repeat(3, 1fr)', crop('_299_80', '50% 61%', 1.16), crop('_54_80', '50% 48%', 1.03), crop('_48_80', '52% 51%', 1.01)),
              row('repeat(3, 1fr)', crop('_292_80', '50% 51%', 1.32), crop('_293_80', '51% 57%', 1.14), crop('_295_80', '48% 50%', 1.04)),
              row('repeat(3, 1fr)', crop('_296_80', '48% 66%', 1.08), crop('_298_80', '51% 60%', 1.06), crop('_297_80', '53% 60%', 1.03)),
              row('repeat(3, 1fr)', crop('_300_80', '52% 54%', 1.01), crop('_301_80', '50% 56%', 1.06), crop('_303_80', '49% 54%', 1.04)),
            ) },
            { label: 'Flow Around Obstacles', layout: 'obstacles', ...row('repeat(4, 1fr)', '_318_80', '_319_80', '_317_80', '_52_80') },
          ) },

          { layout: 'cube-spread', ...row('2.25fr 1fr', { layout: 'final', label: 'Cube model views', views: [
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



