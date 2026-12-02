# Design System Hub

One shared component base, many distinct design systems.

`@dsh/core` is the middle layer: accessible React components plus a token contract. Every design system in this repo is a small package that fills in that contract and adds a little personality CSS. The showcase app renders all of them side by side so you can compare and pick one for a project.

```
packages/
  core/                 @dsh/core: components, token schema, base styles
  themes/
    mist/               Soft light through frosted glass
    grit/               Neo-brutalist: thick lines, hard shadows
    folio/              Editorial: ink on paper, serif type
    terra/              Organic: clay, olive, sand, leaf corners
    grid/               Swiss precision for dense software
    phosphor/           Retro CRT terminal (dark only)
    konstrukt/          Bauhaus geometry in primary colors
    sorbet/             Y2K candy: glossy bubbles, bouncy motion
    noir/               Couture luxury: Didone, gold hairlines
    blueprint/          Technical drafting: graph paper, crop marks
    riso/               Risograph print: two inks, halftones (light only)
    dial/               Tactile hardware: raised keys, LCD readouts
    kumo/               Japanese minimalism: sumi ink, vermilion seal
    arcade/             8-bit pixel art (dark only)
    clarity/            Accessibility first: large legible type, big targets
    pow/                Comic book: ink, halftones, speech bubbles
    origami/            Folded paper corners and layered sheets
    aurora/             Dark SaaS: gradient hairlines, aurora glow (dark only)
    sketch/             Hand-drawn notebook / chalkboard
    deco/               Art Deco: emerald, brass, stepped corners
    graphite/           E-ink: pure black and white, dithering, no motion
    harbor/             Nautical: slab serif, rope rules, pennants
    puff/               Claymorphism: inflated, squishy pastel shapes
    cyber/              Sci-fi HUD: chamfered corners, hazard yellow (dark only)
    vapor/              Vaporwave: neon floor grid, chrome type (dark only)
    bevel/              1990s desktop: raised bevels, title bars (light only)
    botanica/           Herbarium: pressed ferns, Caslon italics, specimen tags
    ledger/             Bookkeeping: green-bar paper, tabular figures
    tube/               Neon signs: glowing glass tubes on brick (dark only)
    vesper/             Gothic: blackletter, oxblood, pointed arches (dark only)
    squiggle/           Memphis: confetti, wavy underlines (light only)
    kraft/              Packaging: kraft paper, stencils, rubber stamps (light only)
    wash/               Watercolor: pigment blooms, painted buttons
    tropic/             Tropical: palm green, hibiscus, scalloped waves
    fjord/              Scandinavian: wool, birch, a knitted band
    tile/               Mediterranean tiles: cobalt glaze, tile frames
    atomic/             Mid-century: starbursts, boomerangs, kidney shapes
    rivet/              Steampunk: copper plates, rivets, brass (dark only)
    marquee/            Theatre: chasing bulbs, ticket buttons (dark only)
    holo/               Holographic foil: iridescent edges, shimmer
    wire/               Wireframe: grayscale, crossed placeholders
    bento/              Bento grid: big rounded tiles, lime highlight
    contour/            Topo map: contour lines, trail blazes, compass
    transit/            Wayfinding: sign bands, line roundels
    receipt/            Thermal receipt: torn edges, barcodes (light only)
    groove/             1970s: stacked stripes, fat type
    relief/             Soft UI: shapes pressed out of one surface
    sprint/             Sports: slanted italics, speed stripes
    nouveau/            Art Nouveau: arches, whiplash vines, peacock and gilt
    element/            Laboratory: periodic-table tiles, graduated measures
    leadlight/          Stained glass: jewel panes in thick lead lines
    beton/              Concrete brutalism: board-formed panels, tie holes
    floe/               Polar ice: faceted highlights, hairline type
    dune/               Desert: sand ripples, wide caps, long shadows
    gazette/            Tabloid newsprint: banner heads, column rules (light only)
    trace/              Circuit board: copper traces, gold pads (dark only)
    orbit/              Space age: orbital rings, mission patches
    bezel/              Watchmaking: guilloche, minute tracks, lume
    catalog/            Library cards: ruled cards, typewriter, stamps (light only)
    lava/               Lava lamp: morphing blobs, gooey motion
    plain/              Plain text: visible Markdown syntax, one mono
    frontier/           Wanted poster: wood type, nails, tin stars (light only)
    acid/               Blacklight rave: lime and UV, marching ants (dark only)
    flap/               Split-flap board: hinged tiles, flip-in (dark only)
    abyss/              Deep sea: bioluminescence, sonar pings (dark only)
    post/               Postal: perforated stamps, airmail borders
    cork/               Corkboard: pinned notes, tape, polaroids (light only)
    darkroom/           Photo darkroom: safelight, film sprockets (dark only)
    stud/               Toy bricks: studs on top, click-down presses
    press/              Letterpress: debossed type on cotton paper (light only)
    optic/              Op art: concentric rings, zebra stripes, one red
    hive/               Honeycomb: hexagon cells, honey drips
    sticker/            Die-cut stickers: white edges, peeling corners
    denim/              Workwear denim: twill, topstitching, pockets
    codex/              Illuminated manuscript: gilded initials, interlace (light only)
    iso/                Isometric blocks: extruded faces, cube avatars
    patch/              Modular synth: patch cables, jacks, knobs (dark only)
    mixtape/            Cassette tapes: striped labels, spinning reels
    hoop/               Cross-stitch: aida cloth, X stitches, hoops (light only)
    casino/             Card table: baize, poker chips, card corners (dark only)
    terrazzo/           Terrazzo: stone-chip speckle, brass inlay
    marble/             Classical: veined marble, inscriptions, fluting
    capsule/            Pharmacy: capsule buttons, blister packs, Rx labels
    lino/               Linocut: gouge marks, carved edges (light only)
    tartan/             Tartan: woven plaid, fringed edges
    spray/              Graffiti: overspray, drips, splats (dark only)
    gingham/            Picnic gingham: checks, rickrack, jar lids (light only)
    syntax/             Code editor: gutters, syntax colors, squiggles
    tarot/              Tarot: gilded card frames, stars, moons (dark only)
    swatch/             Paint chips: color blocks, label strips, fan decks
    kintsugi/           Kintsugi: gold-mended cracks on glaze
    labeler/            Label maker: embossed tape, raised letters
    bigtop/             Circus: striped canopies, valances, bunting (light only)
    peg/                Letter board: ribbed felt, plastic letters (dark only)
    thermal/            Thermal camera: ironbow heat, blooms (dark only)
    isobar/             Weather map: isobars, fronts, pressure centers
    batik/              Batik: wax crackle, kawung circles, indigo and soga
    tessera/            Mosaic: tesserae borders, gold smalti, set stones
    ukiyo/              Woodblock print: seigaiha waves, bokashi fades
    lacquer/            Carved lacquer: cinnabar gloss, gold cloud scrolls
    mudcloth/           Mud cloth: painted dashes, dots and crosses (light only)
    parquet/            Wood floors: herringbone oak, walnut, brass
    girih/              Geometric stars: eight-point lattice, interlaced straps
    solar/              Solarpunk: leaf green, sunlight gold, growing vines
    tone/               Manga: screentone, speed lines, ink panels (light only)
    vhs/                Videotape: OSD labels, tracking noise, blue screen (dark only)
    punch/              Punched cards: manila stock, clipped corners (light only)
    silent/             Silent film: intertitle frames, grain, iris-in (dark only)
    mahjong/            Game tiles: ivory faces, jade backs, clack-down presses
    washi/              Dot-grid journal: washi tape strips (light only)
    herald/             Heraldry: shields, tinctures, swallowtail banners
    mint/               Banknote: intaglio lines, rosette seals, serials
    pulse/              ECG paper: pink grid, heartbeat traces
    tailor/             Sewing pattern: cut lines, notches, tape measure (light only)
    detour/             Roadworks: barricade stripes, cones, arrow boards
    petri/              Microbiology: agar dishes, stained colonies
    crossword/          Crossword: letter cells, clue numbers (light only)
    bingo/              Bingo: dauber dots, numbered balls (light only)
    match/              Matchbox labels: framed art, striker strips (light only)
    enamel/             Enamel signs: glossy glaze, rolled edges, chips
    xray/               Radiograph: lightbox glow, film clips (dark only)
    flash/              Tattoo flash: bold outlines, banner scrolls (light only)
    varsity/            Letterman: chenille letters, felt patches, rib knit
    damask/             Flocked wallpaper: damask, gilt frames, velvet
    ply/                Laser-cut plywood: ply edges, finger joints, etching
    pool/               Swimming pool: aqua tiles, lane ropes, depth markers
    teletext/           Broadcast text: eight colors, mosaic blocks (dark only)
    nile/               Papyrus and faience: cartouches, block friezes (light only)
    quilt/              Patchwork: pieced triangles, running stitches, hexies
    blinds/             Film noir: venetian-blind shadows, lamp light, smoke
    skeuo/              Skeuomorphic: linen, stitched leather, glossy gel buttons
    metro/              Flat live tiles: thin lowercase type, pivot tabs, tilt
    webring/            Early personal web: starfield tiles, rainbow rules, hit counters
    aero/               Glossy sky and water: glass panels, wet highlights, bubbles
    nixie/              Nixie tubes: glowing orange numerals behind anode mesh (dark only)
    vinyl/              Records: grooved discs, centre labels, album sleeves
    hifi/               Stereo components: brushed aluminium, walnut, VU meters
    picado/             Papel picado: cut tissue flags, punched banners (light only)
    cameo/              Victorian cameos: shell relief, beaded gilt bezels, pearls
    ebru/               Paper marbling: combed endpapers, swirled stone patterns
    kente/              Kente cloth: strip-woven blocks of gold, green, red
    kilim/              Kilim rugs: stepped diamonds, lozenge borders, wool (light only)
    spore/              Mushroom forest: toadstool caps, gills, mycelium threads
    strata/             Geology: banded rock layers, drill cores, pebbles
    geode/              Geodes: agate bands, amethyst facets, druzy sparkle
    anatomy/            Engraved textbook plates: hatching, callouts, leader lines (light only)
    icing/              Patisserie: piped icing beads, macarons, rosettes (light only)
    tiki/               Tiki bar: bamboo frames, carved wood, torchlight (dark only)
    crate/              Fruit-crate labels: pine slats, sunrise rays, citrus (light only)
    gambit/             Chess: checkered boards, notation, turned pieces
    pinball/            Pinball: pop bumpers, chrome rails, lit inserts (dark only)
    meeple/             Board games: wooden meeples, track spaces, dice
    jigsaw/             Jigsaw puzzles: knobs and sockets, die-cut edges
    spiro/              Spirograph: gel-pen rosettes, gear rings, loops
    crayon/             Crayons: waxy strokes, paper wrappers, scribbles (light only)
    tin/                Wind-up tin toys: rolled edges, litho print, keys (light only)
    copybook/           Penmanship copybooks: guide lines, slant lines, script (light only)
    ransom/             Ransom-note collage: torn magazine scraps, mixed cut-outs (light only)
    gilt/               Sign-painter gold leaf: outlined, shaded, on glass (dark only)
    psych/              Psychedelic posters: vibrating rings, melting shapes
apps/
  showcase/             Vite + React gallery, compare view, token docs
scripts/
  check-contrast.ts     Fails if any theme misses WCAG contrast targets
```

## Run it

```bash
pnpm install
pnpm dev              # showcase at http://localhost:5173
pnpm build            # static site in apps/showcase/dist
pnpm typecheck
pnpm check:contrast
```

## The systems

| System | Feel | Good for | Modes |
| --- | --- | --- | --- |
| **Mist** | Frosted glass, lavender light, pill controls, spring motion | Wellness, productivity, consumer apps | Light, dark |
| **Grit** | Heavy outlines, offset shadows that press in, flat bright color | Indie tools, launch pages, creative apps | Light, dark |
| **Folio** | Serif type, hairline rules, small-caps labels, ruled inputs | Journals, newsletters, docs, portfolios | Light, dark |
| **Terra** | Earthy palette, leaf-shaped corners, paper grain | Food, travel, sustainability, lifestyle | Light, dark |
| **Grid** | Tight grotesque, strict 4px rhythm, one signal red, dense controls | Admin panels, analytics, finance | Light, dark |
| **Phosphor** | Green glow, scanlines, monospace, `[ BRACKETED ]` buttons | Dev tools, status pages, retro games | Dark only |
| **Konstrukt** | Bauhaus primaries, geometric sans, quarter-circle panel corners | Museums, schools, events, architecture | Light, dark |
| **Sorbet** | Glossy bubble buttons, plum outlines, confetti, springy motion | Social apps, games, creator tools | Light, dark |
| **Noir** | Didone headlines, wide-tracked labels, gold hairlines, slow motion | Fashion, hospitality, premium brands | Light, dark |
| **Blueprint** | Graph paper, crop marks, condensed type, safety orange | Hardware, CAD, infrastructure, maker tools | Vellum light, cyanotype dark |
| **Riso** | Fluorescent pink and blue overprint, halftones, misregistration | Zines, music events, indie publishers | Light only |
| **Dial** | Molded plastic, keys that press in, LCD readouts, LED toggles | Audio tools, smart home, gadget apps | Light, dark |
| **Kumo** | Mincho headlines, ink-wash grays, a vermilion seal, wide margins | Tea, craft, wellness, travel | Light, dark |
| **Arcade** | Stepped pixel corners, pixel fonts, starfield, blinking cursor | Games, game jams, streaming overlays | Dark only |
| **Clarity** | Hyperlegible 18px type, 52px targets, thick yellow focus, ON/OFF labels | Healthcare, government, education | Light, dark |
| **Pow** | Inked panels, Ben-Day dots, starburst badges, speech-bubble tooltips | Entertainment, kids' learning, fandoms | Light, dark |
| **Origami** | Folded-corner sheets, stacked paper shadows, creased buttons | Notes, planning, education | Light, dark |
| **Aurora** | Near-black glass, gradient hairline borders, drifting aurora glow | Developer platforms, AI products | Dark only |
| **Sketch** | Wobbly pen outlines, handwriting, highlighter, notebook / chalkboard | Wireframes, teaching, journaling | Notebook light, chalkboard dark |
| **Deco** | Tall geometric caps, ziggurat corners, sunburst, brass double rules | Hotels, theaters, events, perfume | Light, dark |
| **Graphite** | 1-bit black and white, dither patterns for tone, zero animation | Reading, focus tools, e-paper | Light, dark |
| **Harbor** | Slab serif, navy and signal red, rope dividers, porthole avatars | Outdoors, logistics, coastal hospitality | Light, dark |
| **Puff** | Inflated clay shapes, pressed-in wells, squish on press | Kids' apps, beginner finance, onboarding | Light, dark |
| **Cyber** | Chamfered plates, hazard stripes, HUD brackets, hover glitch | Games, esports, cockpit-style dashboards | Dark only |
| **Vapor** | Purple dusk, perspective floor grid, chrome pink-to-cyan headlines, striped sun | Music, nightlife, creator tools, retro games | Dark only |
| **Bevel** | Gray raised and sunken bevels, navy title bars, block progress, teal desktop | Nostalgic games, playful internal tools, web toys | Light only |
| **Botanica** | Parchment, fern and ochre, Caslon italics, taped specimen cards, fleurons | Plant shops, wellness, nature journals, archives | Light, dark |
| **Ledger** | Green-bar bands, red margin rules, tabular figures, double total rules | Accounting, invoicing, budgeting, back offices | Light, dark |
| **Tube** | Glowing glass-tube outlines, flicker-on headlines, brick wall | Bars and venues, events, streaming overlays | Dark only |
| **Vesper** | Blackletter titles, bone and oxblood, gold hairlines, pointed arches | Fantasy games, tabletop, music, dark academia | Dark only |
| **Squiggle** | Memphis confetti, wavy underlines, patterned color-block shadows | Creative studios, parties, education, playful marketing | Light only |
| **Kraft** | Kraft paper fibers, stencil type, rubber-stamp badges, packing tape | E-commerce, shipping, coffee and craft brands | Light only |
| **Wash** | Watercolor blooms, painted buttons, highlighter headings, soft edges | Journaling, stationery, children's books, art classes | Light, dark |
| **Tropic** | Palm green and hibiscus, leaf corners, wave dividers, cabana stripes | Travel, hospitality, food and drink, summer campaigns | Light, dark |
| **Fjord** | Oat and birch neutrals, stitched seams, knitted pattern band | Home goods, notes and productivity, public services | Light, dark |
| **Tile** | Cobalt and saffron, painted tile pattern, checkered tile frames, glaze | Restaurants, hotels, ceramics, cultural sites | Light, dark |
| **Atomic** | Teal, mustard and coral, starbursts, boomerang badges, kidney panels | Interiors, diners, retro launches, cheerful apps | Light, dark |
| **Rivet** | Leather and copper, rivets on every corner, brass levers and gauges | Adventure games, workshops, breweries, storytelling | Dark only |
| **Marquee** | Red velvet, chasing light-bulb frames, ticket-stub buttons | Cinemas, theatres, ticketing, live events | Dark only |
| **Holo** | Iridescent foil edges, shimmer sweep on hover, prism progress | Fashion, beauty, collectibles, launch pages | Light, dark |
| **Wire** | Grayscale dashed boxes, crossed placeholders, blue annotation notes | Prototypes, UX workshops, undecided builds | Light, dark |
| **Bento** | Big borderless tiles, giant tight headings, lime highlight | Product pages, launches, dashboards, link pages | Light, dark |
| **Contour** | Topographic lines, trail blazes, waypoint badges, compass rose | Hiking and outdoor apps, parks, fitness, gear | Light, dark |
| **Transit** | Black sign bands, line-color roundels, station-stop progress | Mobility, maps, venues, glanceable interfaces | Light, dark |
| **Receipt** | Thermal paper, torn zigzag edges, dotted rules, barcode progress | Point of sale, expenses, menus, order summaries | Light only |
| **Groove** | Orange, mustard and brown stacked stripes, fat swash type | Coffee and food, record shops, vintage fashion | Light, dark |
| **Relief** | Soft UI: raised and pressed shapes from one matte surface | Smart home, music players, calm dashboards | Light, dark |
| **Sprint** | Forward slant, heavy italics, speed stripes, jersey avatars | Fitness, leagues, live scores, energetic launches | Light, dark |
| **Nouveau** | Arched panels and buttons, whiplash vine rules, peacock teal with gilt keylines | Florists, perfumers, galleries, boutique hotels, weddings | Light, dark |
| **Element** | Periodic-table tiles, graduated ticks on progress and sliders, cobalt and sodium yellow | Science education, lab notebooks, health data, biotech | Light, dark |
| **Leadlight** | Thick lead lines, jewel-tone glass panes, buttons lit from behind, rose-window avatars | Heritage sites, fantasy and puzzle games, craft studios | Light, dark |
| **Beton** | Raw concrete grain, board-formed panels with tie holes, controls that sink into the slab | Architecture, galleries, urban projects, serious editorial | Light, dark |
| **Floe** | Faceted crystal highlights, cleaved corners, hairline type, a glint sweep on hover | Weather and climate, winter sports, clean fintech | Light, dark |
| **Dune** | Wind ripples, ultra-wide caps, a setting sun, long low shadows, heat-haze motion | Travel, retreats, film festivals, slow-living brands | Light, dark |
| **Gazette** | Banner headlines over thick-and-thin rules, halftone, drop caps, red EXTRA flash | News, newsletters, bulletins, campaign pages | Light only |
| **Trace** | Solder-mask green, copper traces and vias, gold pads, chip avatars, silkscreen labels | Electronics, IoT dashboards, hardware startups | Dark only |
| **Orbit** | Orbital ellipses, mission-patch avatars, a satellite spinner, rocket orange | Astronomy, launches, travel booking, product pages | Light, dark |
| **Bezel** | Guilloche dials, minute-track ticks, knurled crown switch, sweeping second hand | Luxury goods, wealth, time tracking, premium hardware | Light, dark |
| **Catalog** | Ruled index cards with a rod hole, typewriter heads, drawer tabs, due-date stamps | Libraries, archives, reading trackers, research notes | Light only |
| **Lava** | Morphing blob shapes, magenta and tangerine wax, gooey overshoot, rising bubbles | Music and mood apps, drinks, playful portfolios | Light, dark |
| **Plain** | One monospace, visible Markdown (# headings, [x] boxes, > quotes), no shadows | Developer docs, writing apps, README-style sites | Light, dark |
| **Frontier** | Wood-type headlines with inline shadow, nailed posters, tin-star avatars | Barbecue and whiskey, rodeos, western games | Light only |
| **Acid** | Acid lime and UV on black, outlined echo type, marching ants, strobe steps | Club nights, festivals, streetwear drops | Dark only |
| **Flap** | Split-flap tiles with a hinge line, flip-in motion, segmented progress cells | Transport, schedules, queues, status boards | Dark only |
| **Abyss** | Depth gradient, drifting particles, bioluminescent glow, bubble avatars, sonar spinner | Sleep and meditation, ocean causes, ambient music | Dark only |
| **Post** | Perforated stamp edges, airmail borders, postmark badges, cancellation-wave rules | Messaging, stationery, travel journals, greetings | Light, dark |
| **Cork** | Speckled cork, pinned crooked cards, sticky notes, tape badges, polaroid avatars | Team boards, retros, classrooms, family planners | Light only |
| **Darkroom** | Safelight red, film-strip sprockets and edge codes, dialogs that develop | Photography, film festivals, editing tools | Dark only |
| **Stud** | Studs on buttons and panels, glossy primaries, bricks that click down, brick progress | Kids and families, STEM, games, product tours | Light, dark |
| **Press** | Debossed type and controls in cotton paper, blind impressions, one spot red | Invitations, stationers, wine and spirits | Light only |
| **Optic** | Concentric rings, zebra stripes, checker switch, target avatars, one red | Galleries, fashion, record labels, campaigns | Light, dark |
| **Hive** | Hexagon avatars and badges, honeycomb backdrop, honey drips, a little buzz | Food and farm, co-ops, team tools, kids' learning | Light, dark |
| **Sticker** | Thick white die-cut edges, peeling card corners, tilted badges, a slap-on bounce | Creator tools, merch shops, kids' apps, community pages | Light, dark |
| **Denim** | Indigo twill, double orange topstitching, back-pocket cards, leather-patch badges | Apparel, workwear, makers, outdoor and craft brands | Light, dark |
| **Codex** | Uncial hand, gold-leaf initial capitals, rubric red, lapis blue, knotwork borders | Archives, museums, scripture and poetry apps, fantasy reading | Light only |
| **Iso** | Solid extruded blocks on an isometric grid, cube avatars, presses that sink flush | Games, city and logistics sims, dev platforms, explainers | Light, dark |
| **Patch** | Black synth panels, sagging patch-cable dividers, jack-socket radios, knob sliders, LEDs | Audio and music tools, creative coding, node editors, labs | Dark only |
| **Mixtape** | Striped cassette labels with ruled lines, handwritten titles, spinning reels, tape-window progress | Music and podcasts, playlists, radio, nostalgic social apps | Light, dark |
| **Hoop** | Aida cloth weave, rows of X stitches, embroidery-hoop avatars, checkboxes that stitch an X | Craft and hobby shops, family apps, pattern libraries, cosy games | Light only |
| **Casino** | Green baize, poker-chip avatars, playing-card corner indices, a roulette spinner, gold trim | Card and board games, trivia, sweepstakes, game nights | Dark only |
| **Terrazzo** | Multicolor stone-chip speckle, brass inlay strips, polished pebble avatars and badges | Interiors, cafes, boutique retail, galleries | Light, dark |
| **Marble** | Veined marble slabs, inscribed tracked capitals, fluted-column dividers, cameo avatars | Law and finance, museums, universities, premium editorial | Light, dark |
| **Capsule** | Two-tone capsule buttons and badges, blister-pack progress, Rx label cards, scored-tablet avatars | Health and pharmacy, telemedicine, care plans, reminders | Light, dark |
| **Lino** | Rough carved edges, gouge-mark hatching, speckled ink fills, black and one red on cream | Bookshops, breweries, folk music, makers' markets | Light only |
| **Tartan** | Woven plaid setts in hunter green, red and gold, fringed panel edges, kilt-pin badges | Heritage brands, whisky and tea, golf, winter retail | Light, dark |
| **Spray** | Fuzzy overspray halos, paint drips under headings and buttons, splat avatars, tag-style type | Streetwear, skate and music scenes, youth campaigns, events | Dark only |
| **Gingham** | Red gingham checks, rickrack ribbon dividers, jam-jar lid avatars, a folded tablecloth corner | Bakeries, recipes, farmers' markets, family events | Light only |
| **Syntax** | Line-number gutters on cards, keyword purple and string teal, lint squiggles, editor tabs, a block caret | Developer tools, docs, learn-to-code, API consoles | Light, dark |
| **Tarot** | Gilded card frames with a star cartouche and name plate, starry indigo sky, sun medallion avatars, moon-phase spinner | Astrology and wellness, games, journaling, storytelling | Dark only |
| **Swatch** | Paint-chip cards with a color block and label strip, fan-deck tint ladders, chip codes in mono | Design tools, paint and decor retail, brand guides, palettes | Light, dark |
| **Kintsugi** | Gold seams running through glazed cards, cracked-gold dividers, soft bowl shapes, cream or raku black | Wellness and therapy, ceramics and craft, tea, mindful journaling | Light, dark |
| **Labeler** | Glossy embossed label tape with raised white letters and notched ends on buttons, badges and headings | Organizing and inventory, workshops, school and office tools | Light, dark |
| **Bigtop** | Red-and-cream canopy stripes with scalloped valances, bunting dividers, ring avatars, a barber-pole progress bar | Festivals and fairs, kids' events, ticketing, playful promos | Light only |
| **Peg** | Ribbed black felt, white plastic letters pressed into the grooves, oak-framed cards | Cafes and menus, announcements, event boards, signage | Dark only |
| **Thermal** | Ironbow heat gradients, heat-bloom hovers, temperature-scale strips, heat-signature avatars, spot-meter crosshairs | Energy and climate data, sensors, fitness, inspection tools | Dark only |
| **Isobar** | Isobar contours behind the page, stationary-front dividers with triangles and half-moons, pressure-center avatars | Weather and climate, aviation and sailing, agriculture, data journalism | Light, dark |
| **Batik** | Wax-crackle veins, kawung medallion avatars, parang diagonal dividers, indigo and soga brown | Textile and fashion labels, cultural centers, craft marketplaces | Light, dark |
| **Tessera** | Tesserae borders, gold smalti glints, set-stone avatars, tile-by-tile progress | Museums, heritage sites, restaurants, interiors | Light, dark |
| **Ukiyo** | Seigaiha wave fills, bokashi gradient fades, cartouche headings, wave-crest dividers | Travel and hospitality, tea and food, galleries | Light, dark |
| **Lacquer** | Glossy cinnabar buttons, carved bevels, gold cloud-scroll corners, key-fret dividers | Tea houses, restaurants, luxury gifts, festivals | Light, dark |
| **Mudcloth** | Hand-painted dash borders, dot and cross rows, zigzag dividers, earth brown and rust | Home goods, interiors, craft markets, cafes | Light only |
| **Parquet** | Herringbone backdrop, planed-board cards, brass threshold dividers, walnut buttons | Furniture, interiors, real estate, hotels | Light, dark |
| **Girih** | Eight-point star lattice, star avatars and badges, interlaced strap borders, star-chain dividers | Cultural institutions, architecture, travel, ceramics | Light, dark |
| **Solar** | Solar-cell fills, vine progress with leaves, a turning-sun spinner, sunbeam hovers | Climate tech, energy dashboards, community gardens | Light, dark |
| **Tone** | Ink panel borders and gutters, screentone shading, speed-line hovers, sound-effect headings | Comics and webtoons, fan communities, games | Light only |
| **VHS** | Chroma-bleed headings, PLAY-style OSD labels, drifting tracking noise, REC badges, blue-screen dialogs | Video and streaming tools, retro horror games, music videos | Dark only |
| **Punch** | Manila cards with clipped corners, column digits, punched-hole progress and checkboxes | Data tools, computing history, batch-job consoles | Light only |
| **Silent** | Intertitle frames with corner flourishes, flickering grain, iris-in dialogs, vignette avatars | Film archives and festivals, storytelling, period games | Dark only |
| **Mahjong** | Ivory tiles with jade backs, clack-down presses, bamboo-stick dividers, tile-wall progress | Tile and board games, puzzle apps, game nights | Light, dark |
| **Washi** | Dot-grid paper, washi tape strips on cards, torn-tape badges, pastel ink checks | Planners, habit trackers, study apps, stationery | Light only |
| **Herald** | Shield avatars per pale, swallowtail banner badges, chief bands on cards, counterchanged fess dividers | Clubs and guilds, schools and teams, fantasy games | Light, dark |
| **Mint** | Intaglio hairlines, serial-numbered cards, rosette-seal avatars, microprint dividers | Fintech and banking, payments, certificates | Light, dark |
| **Pulse** | Millimeter grid paper, heartbeat-trace dividers, blip progress, a beating spinner | Health and fitness, clinics, wearables | Light, dark |
| **Tailor** | Pattern tissue, dashed cut lines with notches, scissor dividers, tape-measure progress | Sewing and fashion, craft courses, pattern libraries | Light only |
| **Detour** | Barricade-stripe dividers, diamond work-zone badges, cone avatars, an arrow-board spinner | Status and maintenance pages, field-service tools, logistics | Light, dark |
| **Petri** | Agar-dish avatars and cards, stained-colony fills, a dividing-cell spinner, fluorescent focus | Biotech, lab notebooks, health research, science teaching | Light, dark |
| **Crossword** | Letter-cell inputs, corner clue numbers, black-square dividers, highlighter-yellow active states | Puzzles and word games, newsletters, quizzes | Light only |
| **Bingo** | Dauber-blot checks, numbered-ball avatars and badges, five-color header bands, a rolling-ball spinner | Community events, raffles, classrooms, fundraising | Light only |
| **Match** | Framed label cards, gritty striker strips, match-head avatars and a flaring spinner | Bars and restaurants, small-batch brands, print shops | Light only |
| **Enamel** | Glossy signs with rolled edges, corner mounting holes, chipped glaze, domed enamel buttons | Transport heritage, hardware stores, breweries, garages | Light, dark |
| **X-Ray** | Backlit films on a lightbox, clip tops, lead L and R markers, measuring scales, a scan-sweep spinner | Medical imaging, dental and veterinary tools, inspection | Dark only |
| **Flash** | Bold black outlines, banner-scroll headings, swallowtail badges, stipple shading, sun avatars | Tattoo and barber shops, music merch, streetwear | Light only |
| **Varsity** | Chenille headings, felt-patch badges and avatars, rib-knit cuffs and collar-stripe dividers | Schools and alumni, sports clubs, campus life | Light, dark |
| **Damask** | Damask medallion backdrop, gilt-moulded cards, velvet buttons, oval picture-frame avatars | Boutique hotels, theaters, wine bars, weddings | Light, dark |
| **Ply** | Stacked ply edges, finger-joint teeth, living-hinge fills, burnt etching, cut-disc avatars | Maker spaces, furniture studios, education kits | Light, dark |
| **Pool** | Aqua tile backdrop, lane-rope dividers, depth-marker badges, caustic-light hovers | Fitness and swim schools, hotels and resorts, summer events | Light, dark |
| **Teletext** | Eight flat colors on black, colored header bars, mosaic block graphics, fast-text colored buttons | Info boards, retro TV projects, games, status pages | Dark only |
| **Nile** | Woven papyrus fibers, cartouche avatars, block-frieze dividers and bands, glazed faience buttons | Museums and education, travel and tours, history games | Light only |
| **Quilt** | Pieced hourglass borders, running-stitch outlines, flying-geese dividers, hexie avatars, sewing-button switches | Craft shops, community groups, recipes, cozy planners | Light, dark |
| **Blinds** | Venetian-blind light stripes, hard lamp-cast shadows, door-glass buttons, vignette avatars, a ceiling-fan spinner | Mystery games, podcasts, storytelling, moody portfolios | Light, dark |
| **Skeuo** | Woven linen backdrop, stitched leather header strips, glossy gel buttons, sunken input wells, letterpressed labels | Notes and journals, utilities, nostalgic apps | Light, dark |
| **Metro** | Thin oversized lowercase headings, pivot tabs, solid tile avatars, perspective tilt on press, flying-dot progress | Dashboards, media apps, kiosks, touch-first tools | Light, dark |
| **Webring** | Tiled starfield, rainbow word-art headings, ridged borders, rainbow-bar dividers, hit-counter avatars, a blinking NEW badge | Fan sites, personal pages, indie web projects | Light, dark |
| **Aero** | Sky gradient with bokeh bubbles, glass cards with sheen, wet-highlight pill buttons, aqua gel bars, glossy orb avatars | Media players, consumer software, weather and travel | Light, dark |
| **Nixie** | Glowing tube-numeral headings, smoked-glass tube avatars with anode mesh, lit segment progress, copper rules | Clocks and timers, audio gear, maker projects, readouts | Dark only |
| **Vinyl** | Grooved record avatars with centre labels, a 33rpm spinner, sleeve cards with ring wear, groove dividers, play-head progress | Music stores, labels, playlists, radio shows | Light, dark |
| **Hi-Fi** | Brushed-aluminium faceplates, walnut side cheeks, knurled knob avatars, a VU-meter progress bar, push-button tabs | Audio and podcast tools, smart-home panels, music gear | Light, dark |
| **Picado** | Strings of scalloped tissue flags, punched banner tops, flag avatars with cut-outs, pinked tags, fluttering buttons | Celebrations and events, restaurants, festivals, invitations | Light only |
| **Cameo** | Oval cameo avatars in beaded bezels, carved-relief headings, beaded card borders, seed-pearl dividers | Jewellery and vintage shops, weddings, genealogy, heritage | Light, dark |
| **Ebru** | Combed marbled endpaper frames, swirled stone-pattern avatars and fills, nonpareil comb dividers, an ink-swirl spinner | Bookshops and binderies, art studios, poetry, cultural sites | Light, dark |
| **Kente** | Woven strip dividers and card tops, square woven-panel avatars, block-by-block progress, selvedge button edges | Cultural organisations, celebrations, education, community brands | Light, dark |
| **Kilim** | Stepped-diamond dividers, woven lozenge borders, stepped-corner buttons and badges, diamond medallion avatars | Interiors and rug dealers, travel, handmade marketplaces, museums | Light only |
| **Spore** | Spotted toadstool avatars, radiating gill fills, branching mycelium dividers, hyphal progress, spore-print halos | Foraging and nature groups, organic food, herbal shops | Light, dark |
| **Strata** | Banded strata under raised cards, drill-core progress bars, tumbled pebble avatars, fine-bedded dividers | Science and education, survey tools, parks, data stories | Light, dark |
| **Geode** | Halved-geode avatars, crystal facet clusters on cards, druzy glint on hover, faceted seams, agate-band progress | Wellness, jewellery, gaming, creative studios | Light, dark |
| **Anatomy** | Cross-hatched fills and avatars, numbered callout badges, leader-line tooltips and dividers, a ruled-scale progress bar | Medical education, natural history, reference, science publishing | Light only |
| **Icing** | Piped royal-icing bead borders, glazed beaded buttons, macaron avatars, rosette dividers, sprinkle progress | Bakeries and cafés, recipes, gifting, parties | Light only |
| **Tiki** | Knotted bamboo frames, carved wood grain, chiselled plaque buttons with torch glow, carved-mask avatars, a flickering flame | Bars and restaurants, summer events, games, retro hospitality | Dark only |
| **Crate** | Planed pine-slat backdrop, lithographed label cards with inset frames, sunrise-ray fills, citrus-slice avatars, oval seals | Grocers and farm brands, juice bars, markets, packaging | Light only |
| **Gambit** | Checkered board fills, rank-and-file coordinates on cards, turned-piece avatars, notation badges, a rank-of-squares divider | Games and puzzles, clubs and coaching, strategy tools | Light, dark |
| **Pinball** | Pop-bumper avatars that light up, chrome-rail card frames, glowing arrow-insert badges, a spinning target, tilt shake on press | Games, arcades and bars, events, leaderboards | Dark only |
| **Meeple** | Wooden meeple avatars, board-space track around raised cards, chunky token buttons that press down, pawn-on-track progress | Game shops and cafés, tabletop tools, family apps | Light, dark |
| **Jigsaw** | Puzzle-piece cards with a knob and a socket, socketed avatars, die-cut wavy dividers, snap-in hovers, interlocking progress | Onboarding and setup flows, learning apps, team tools | Light, dark |
| **Spiro** | Gel-pen rosette avatars and card corners, a toothed gear spinner, looping circle dividers, wavy pen-line progress | Kids' learning, creative tools, playful brands, generative art | Light, dark |
| **Crayon** | Waxy diagonal-stroke fills, crayon-tip avatars in paper wrappers, thick waxy outlines, scribbled zigzag dividers and tabs | Children's learning, art classes, family apps | Light only |
| **Tin** | Rolled tin card edges, lithographic misregistered headings, embossed lid avatars, a wind-up key on the switch, clockwork spinner | Toy shops, kids' games, retro brands, product pages | Light only |
| **Copybook** | Ascender, waist and baseline guides with slant lines, copperplate script headings, baseline inputs, red-ink checks | Handwriting and language learning, invitations, journaling | Light only |
| **Ransom** | Torn-paper heading strips in clashing colours, snipped scrap buttons at odd angles, jagged glued-down cards, cut-letter avatars | Zines and music, fashion and editorial campaigns, creative studios | Light only |
| **Gilt** | Burnished gold-leaf headings with outline and shade, gilded buttons with a light sweep, bevelled glass cards, pinstripe flourishes | Barbers and bars, tattoo studios, craft brands, storefronts | Dark only |
| **Psych** | Vibrating concentric-ring fills and avatars, stacked echo-outline headings, melting liquid buttons, wavy ribbon dividers | Music and festivals, art events, record shops, bold brands | Light, dark |

Every theme passes the contrast checks in `packages/core/src/tokens/contrast.ts` (4.5:1 for body text and primary button labels, 3:1 for large text and UI parts) in every mode it supports.

## How it works

1. **Components** in `@dsh/core` handle structure and behavior: keyboard support, ARIA wiring, focus rings, reduced motion. They render stable class names (`ds-button`) and data attributes (`data-variant="soft"`), never hard-coded colors.
2. **Base styles** (`@dsh/core/styles.css`) style those classes using only `--ds-*` CSS variables.
3. **A theme** is a `ThemeDefinition` object (color, type, shape, elevation, space, motion) plus an optional `theme.css` scoped to `[data-ds-theme="<id>"]` for details tokens can't express.
4. **`<DesignSystemProvider theme={…} mode="light|dark">`** turns the theme into CSS variables on a wrapper element. Providers can be nested or placed side by side.

### Components

Button, IconButton, Input, Textarea, Select, Field (label + hint + error), Checkbox, RadioGroup, Switch, Slider, Tabs, Accordion, Dialog, Tooltip, Alert, Badge, Card, Avatar, Progress, Spinner, Heading, Text, Code, Kbd, Divider.

## Use a system in another project

```tsx
import "@dsh/core/styles.css";
import "@dsh/theme-grit/theme.css";
import { DesignSystemProvider, Button } from "@dsh/core";
import { grit } from "@dsh/theme-grit";

export function App() {
  return (
    <DesignSystemProvider theme={grit} mode="light">
      <Button>Ship it</Button>
    </DesignSystemProvider>
  );
}
```

Packages export TypeScript source, so any modern bundler (Vite, Next.js with `transpilePackages`, etc.) can consume them directly from a workspace or a git dependency. Not using React? Open a system's **Tokens** tab in the showcase and copy its CSS variables.

Each theme lists its web fonts in `meta.fontsHref`; add that stylesheet to your page or self-host the same families.

## Create a new design system

1. Copy a theme folder, for example `packages/themes/mist` to `packages/themes/<name>`, and rename the package to `@dsh/theme-<name>`.
2. Edit `src/index.ts`. `defineTheme` type-checks every token, so missing values are compile errors. Set a unique `meta.id`.
3. Rewrite `src/theme.css` (or delete most of it). Scope every rule to `[data-ds-theme="<id>"]`.
4. Register it in `apps/showcase/src/registry.ts` (import the theme and its CSS, add to `THEMES`), add it to `apps/showcase/package.json`, and add it to `scripts/check-contrast.ts`.
5. `pnpm install && pnpm check:contrast && pnpm dev`.

Tips for a system that feels distinct rather than recolored: pick a strong type pairing first, decide on one signature detail (Grit's pressable shadows, Folio's ruled inputs, Terra's leaf corners), and let motion match the personality (Phosphor uses `steps()` easing, Mist uses spring overshoot).
