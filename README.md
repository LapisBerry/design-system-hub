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
    agit/               Constructivist posters: diagonals, red wedges, slabs (light only)
    copier/             Photocopied zines: toner speckle, staples, fluoro pink (light only)
    portolan/           Sea charts: rhumb lines, wind roses, degree borders (light only)
    glasshouse/         Victorian glasshouse: glazing bars, arched panes, ferns
    rouge/              Cosmetics: powder compacts, lipstick bullets, swatches
    score/              Sheet music: staves, note heads, dynamics markings
    disco/              Disco: mirror balls, light spots, lit dance floors (dark only)
    dossier/            Classified files: manila folders, stamps, redaction bars (light only)
    triplicate/         Carbon-copy forms: stacked pink and yellow copies (light only)
    whiteboard/         Dry-erase boards: marker strokes, magnets, smudges (light only)
    seal/               Wax seals and letters: puddled seals, envelope flaps
    rune/               Runestones: granite speckle, carved slabs, amethyst (light only)
    links/              Golf clubs: fairway stripes, argyle, dimpled balls (light only)
    piste/              Ski resorts: corduroy snow, trail signs, lift tickets
    tackle/             Tackle boxes: compartments, bobbers, lures, reels (light only)
    alley/              Neon bowling: lane arrows, swirled balls, neon script (dark only)
    silks/              Racecourses: jockey silks, caps, saddlecloths, rails (light only)
    fresco/             Renaissance frescoes: lime plaster, halos, painted borders (light only)
    cave/               Cave paintings: rock walls, ochre hands, tally marks (light only)
    impasto/            Thick oil paint: ridged strokes, paint blobs, canvas (light only)
    fizz/               Soda fountains: rising bubbles, bottle caps, wave labels (light only)
    suds/               Laundromats: porthole avatars, soap bubbles, clotheslines (light only)
    motel/              Roadside motels: arrow signs, key fobs, starbursts (light only)
    exhibit/            Museum galleries: matted frames, wall labels, velvet ropes (light only)
    domino/             Domino tables: ivory tiles, pips, green baize (dark only)
    wrap/               Packaging: bubble wrap, FRAGILE tape, squishy buttons (light only)
    camo/               Military surplus: camo blobs, stencils, dog tags (light only)
    rain/               Rainy windows: streaks, droplets, umbrellas, ripples
    morse/              Telegraph offices: Morse dividers, ticker tape, keys (light only)
    exam/               Answer sheets: timing marks, pencil bubbles, red pen (light only)
    viewfinder/         Camera viewfinders: focus brackets, REC dot, thirds grid (dark only)
    alchemy/            Alchemy: squared-circle sigils, astrolabes, gilt, flasks (dark only)
    jingle/             Holiday decorations: baubles, ribbons, garlands
    pulp/               Pulp magazines: yellowed paper, price roundels, shouts (light only)
    quilling/           Paper quilling: rolled coils, standing strips, curls (light only)
    gumball/            Gumball machines: glass globes, glossy candy balls (light only)
    scratch/            Scratch-off tickets: silver foil, stubs, starbursts (light only)
    floppy/             Floppy disks: metal shutters, labels, pixel type (light only)
    clapper/            Clapperboards: striped sticks, chalk slates, film (dark only)
    testcard/           Test cards: colour bars, convergence grids, step wedges (dark only)
    pennant/            College pennants: felt flags, chenille letters, bunting (light only)
    reef/               Coral reefs: caustics, anemones, coral branches (light only)
    seaglass/           Sea glass: frosted pebbles, wet sand, shorelines
    leopard/            Animal print fashion: leopard rosettes, patent, gold (light only)
    obsidian/           Volcanic glass: oil-slick sheen, knapped shards, glints (dark only)
    macrame/            Macramé: square knots, cord fringe, twisted rope (light only)
    fuse/               Electrical panels: screws, hazard stripes, fuses (light only)
    apothecary/         Apothecaries: jar labels, amber bottles, prescriptions (light only)
    firehouse/          Vintage fire engines: gold pinstripes, shields, chrome (dark only)
    aisle/              Supermarkets: price tags, shelf strips, barcodes (light only)
    pegboard/           Workshop pegboards: hole grids, hooks, steel rules (light only)
    streamline/         Streamline moderne: speed lines, capsules, chrome (light only)
    grunge/             90s grunge: dripping paint, duct tape, flannel (dark only)
    rattan/             Rattan furniture: cane webbing, woven discs, bindings (light only)
    plasma/             Plasma globes: lightning tendrils, charged glow, arcs (dark only)
    kaleido/            Kaleidoscopes: mirrored discs, reflected triangles (light only)
    sparkler/           Fireworks and sparklers: starbursts, fuses, light script (dark only)
    breadboard/         Breadboards: power rails, contact holes, LEDs, jumpers (light only)
    rack/               Server racks: mounting ears, vent grilles, status LEDs (dark only)
    filament/           Edison bulbs: glowing filaments, cloth cords, brass (dark only)
    qr/                 QR codes: finder squares, module tiles, timing patterns (light only)
    corduroy/           70s corduroy: ribbed wales, elbow patches, topstitching (light only)
    cocoa/              Chocolatiers: bonbons in fluted cups, scored bars, foil (light only)
    lowpoly/            Low-poly 3D: flat-shaded facets, chamfers, gems (light only)
    morpho/             Morpho butterflies: iridescent scales, wing borders (dark only)
    photobooth/         Photo booths: four-frame strips, velvet curtains, flash (light only)
    hopscotch/          Playground chalk: asphalt grit, chalk boxes, smudges (light only)
    snowglobe/          Snow globes: glass domes, wooden bases, drifting flakes
    burrow/             Underground burrows: soil layers, arched chambers, roots (dark only)
    zipper/             Zip fasteners: interlocking teeth, pulls, canvas (light only)
    balloon/            Hot-air balloons: striped envelopes, baskets, clouds (light only)
    goban/              Go boards: kaya wood grids, star points, polished stones (light only)
    almanac/            Farmer's almanacs: moon phases, woodcut suns, tables (light only)
    runway/             Airfields: runway centrelines, approach lights, taxi signs (dark only)
    screenplay/         Screenplays: sluglines, brass brads, index cards (light only)
    cargo/              Shipping containers: corrugated doors, codes, stacks (light only)
    deck/               Skateboards: grip tape decks, wheels, stickers (dark only)
    barn/               Red barns: Z-braced doors, planks, hay bales, fences (light only)
    jukebox/            Diner jukeboxes: neon tubes, 45s, chrome selectors (dark only)
    hello/              Name-tag stickers: HELLO bands, sticker dots, felt-tip (light only)
    karaoke/            Karaoke bars: lyric wipes, neon screens, microphones (dark only)
    cloisonne/          Cloisonné enamel: gold wire cells, glossy enamel (light only)
    rosette/            Prize ribbons: pleated rosettes, forked tails, satin (light only)
    rotary/             Rotary telephones: finger dials, Bakelite, coiled cords (light only)
    abacus/             Abacuses: sliding beads, rods, lacquered frames (light only)
    spine/              Bookshelves: spines, cloth bands, marbled endpapers (light only)
    cutout/             Paper cut-outs: hand-cut sheets, leaf forms, scissor blobs (light only)
    bonsai/             Bonsai: clay pots, raked gravel, moss, wired branches (light only)
    vista/              Park posters: sunset bands, layered ridges, pine silhouettes (light only)
    blocks/             Alphabet blocks: bevelled wood, painted letters, end grain (light only)
    paintby/            Paint by numbers: outlined regions, printed numbers, half-painted cells (light only)
    vend/               Vending machines: glass fronts, spiral coils, LED codes, keypads (light only)
    lift/               Elevator panels: brushed bronze, brass call buttons, floor lamps (dark only)
    amphora/            Black-figure vases: glaze bands, key borders, silhouettes (light only)
    toile/              Toile de Jouy: engraved cartouches, cross-hatching, vines
    loom/               Weaving: basketweave, fringed warps, over-under threads (light only)
    sashiko/            Sashiko mending: indigo cloth, white running stitches
    lace/               Bobbin lace: scalloped edges, pierced eyelets, doilies (light only)
    radar/              Air-traffic radar: sweeping beam, range rings, blips (dark only)
    zest/               Juice bar: citrus wheels, segment dividers, pulp
    maki/               Sushi counter: maki rolls, nori bands, bamboo mats
    steamer/            Dim sum: bamboo steamer baskets, woven lids, steam (light only)
    noren/              Noodle shop: split noren curtains, raimon spirals, bowl rims
    truckart/           Truck art: hand-painted florals, mirror chips, chain fringes (light only)
    kolam/              Kolam: rice-flour dot grids, looping lines on earth
    henna/              Mehndi: fine henna lines, paisley buds, dotted fingertips
    otomi/              Otomi embroidery: single-colour satin-stitch birds and blooms (light only)
    cell/               Spreadsheet: lettered column headers, cell grids, fill handles
    mount/              35mm slide mounts: card frames, rounded windows, lightbox
    passport/           Passport pages: entry stamps, machine-readable lines, visas (light only)
    tintype/            Tintype studio: dark metal plates, sepia vignettes, brass mats (dark only)
    rubberhose/         1930s cartoon: bouncy rubber-hose shapes, film grain, inkwell black
    kawaii/             Kawaii stationery: blushing faces, puffy outlines, star stickers
    datamosh/           Datamosh glitch: RGB split, smeared blocks, sliced frames (dark only)
    safari/             Safari field kit: khaki canvas, acacia silhouettes, field-guide tabs
    sakura/             Hanami: cherry blossoms, drifting petals, spring haze
    lantern/            Paper lanterns: ribbed red globes, gold caps, silk tassels (dark only)
    murano/             Venetian glass: millefiori canes, swirled colour, gold aventurine
    candle/             Candlelight: tapers, wax drips, warm halos (dark only)
    granny/             Crochet granny squares: clustered stitches, bright yarn rounds (light only)
    tiedye/             Tie-dye: spiral rainbow bursts, crinkled folds, soft bleeding colour
    ikat/               Ikat weaving: feathered diamonds, blurred edges, resist-dyed threads
    paisley/            Paisley: curling teardrop boteh, bandana borders, boho florals
    pinstripe/          Bespoke suiting: chalk pinstripes, lapel notches, cufflinks
    sneaker/            Sneaker culture: chunky midsoles, flat laces, shoebox lids
    surf/               Longboard surf: resin tints, wax bumps, curling wave lips
    lucha/              Lucha libre: masked heroes, ring ropes, fight-night posters (light only)
    darts/              Pub darts: dartboard rings, chalk scoreboards, oche lines
    cue/                Billiard hall: numbered balls, diamond sights, rail cushions
    tennis/             Grass-court tennis: mown stripes, white lines, felt balls
    dugout/             Ballpark: red stitched seams, diamond infield, scoreboard script (light only)
    pitlane/            Motor racing: chequered flags, tyre treads, start lights
    boulder/            Climbing gym: coloured holds, chalk dust, plywood walls (light only)
    campfire/           Summer camp: crackling embers, felt patches, pine silhouettes (dark only)
    merit/              Merit badges: embroidered roundels, twill sashes, achievement rows
    jetset/             Jet-age airline: swoosh liveries, porthole windows, departure boards
    rarity/             Trading cards: framed art boxes, cost gems, rarity symbols
    pocket/             Handheld console LCD: four shades of pea green, pixel sprites (light only)
    typebar/            Manual typewriters: round glass keys, two-tone ribbon, carriage return (light only)
    eyechart/           Optometry: descending letter charts, test lenses, ruled lines
    insecta/            Entomology drawers: pinned specimens, hand labels, glass-topped cases (light only)
    starchart/          Celestial atlas: constellation lines, star magnitudes, coordinate grids (dark only)
    koi/                Koi pond: swimming carp, lily pads, spreading ripples
    aviary/             Ornithology: speckled eggs, barred feathers, field-note plates
    dairy/              Creamery: cow spots, glass milk bottles, foil caps (light only)
    bakery/             Artisan bakery: scored sourdough, floured linen, paper bags
    crema/              Espresso bar: tiger-striped crema, latte-art hearts, cup rings
    cellar/             Wine cellar: barrel staves, foil-capped labels, cork rounds (dark only)
    taproom/            Craft brewery taproom: tap handles, foam heads, keg rings, chalk lists
    nutrition/          Nutrition facts panels: heavy rules, bold numerals, percent columns (light only)
    scoop/              Ice-cream parlour: waffle cones, melting drips, rainbow sprinkles (light only)
    spice/              Spice market: heaped powder cones, brass scoops, burlap sacks
    boba/               Bubble tea: tapioca pearls, sealed cup film, fat straws (light only)
    dancheong/          Dancheong: painted temple eaves, lotus rosettes, five-colour bands
    bojagi/             Bojagi: translucent ramie patchwork, gekki seams, wrapping cloth (light only)
    kranok/             Thai temple art: gilded kranok flames, lai rot nam gold on black (dark only)
    matryoshka/         Nesting dolls: rounded doll shapes, painted aprons, folk florals (light only)
    stela/              Maya stelae: carved glyph blocks, stepped frets, jade and limestone (light only)
    saucer/             1950s B-movie: flying saucers, tractor beams, ray-gun chrome (dark only)
    theorem/            Mathematical papers: QED squares, numbered equations, proof boxes
    stomp/              Guitar pedals: hammered enclosures, footswitches, chicken-head knobs
    piano/              Grand piano: ebony and ivory keys, lacquer gloss, felt hammers
    bebop/              Jazz record sleeves: bold colour blocks, tall condensed type, offset shapes (light only)
    lofi/               Lo-fi study room: dusk window glow, cassette grain, steaming mug (dark only)
    verdigris/          Oxidised copper: verdigris bloom, cast ironwork, rivet bands
    corten/             Weathering steel: rust bloom, laser-cut perforations, welded seams (light only)
    license/            Licence plates: embossed characters, bolt holes, registration stickers (light only)
    barber/             Barbershop: spiralling poles, straight razors, chrome chairs
    carpet/             Arcade carpet: neon squiggles, planets and zigzags glowing on black (dark only)
    locker/             School lockers: painted steel doors, vent slats, combination dials
    interoffice/        Interoffice mail: string-tie envelopes, crossed-out routing grids (light only)
    tearoff/            Desk calendars: tear-off day pages, ring bindings, big date numerals (light only)
    seeds/              Seed packets: illustrated envelopes, planting charts, garden twine
    cubist/             Cubism: fractured planes, faceted shading, muted ochre and grey (light only)
    pointil/            Pointillism: stippled colour dots, optical mixing, sunlit parks (light only)
    colorfield/         Colour-field painting: soft-edged stacked rectangles, glowing washes
    ditto/              Spirit duplicator: purple ditto ink, fuzzy copies, hand-cranked sheets (light only)
    dos/                DOS text mode: blue screens, box-drawing frames, block shadows (dark only)
    reactor/            Control room: mint-green consoles, annunciator tiles, toggle guards (light only)
    bourse/             Trading terminal: amber data on black, dense tickers, flashing deltas (dark only)
    ballet/             Ballet: tulle layers, pointe-shoe satin ribbons, barre lines
    sauna/              Finnish sauna: cedar slat benches, hot stones, rising steam
    highway/            Interstate signs: green guide panels, route shields, exit tabs (light only)
    jali/               Jali screens: pierced stone lattice, dappled light, cusped arches
    kite/               Kite festival: diamond sails, ribbon tails, wind-blown string (light only)
    pinwheel/           Paper pinwheels: spinning four-blade vanes, striped sticks, fairground colour (light only)
    bracelet/           Friendship bracelets: knotted chevrons, letter beads, embroidery floss (light only)
    spooky/             Halloween: jack-o'-lanterns, bat wings, candy-corn stripes, cobwebs (dark only)
    mardi/              Carnival parade: bead strands, feathered masks, purple-green-gold
    evidence/           Forensics: evidence bags, chain-of-custody tags, crime-scene tape (light only)
    vault/              Bank vault: round steel doors, locking bolts, spoked wheel handles (dark only)
    lexicon/            Dictionaries: headword entries, pronunciation keys, thumb-index tabs
    directory/          Lobby letterboard: black ribbed felt, white push-in letters, brass frame (dark only)
    cheque/             Bank cheque: guilloché safety paper, signature lines, MICR numerals
    coupon/             Clip-out coupons: dashed cut lines, scissors, big red savings (light only)
    trunk/              Travel trunk: canvas and leather straps, brass corners, luggage labels (light only)
    hotrod/             Kustom car: licking flames, metalflake, chrome and whitewalls (dark only)
    aida/               Cross-stitch: aida cloth grid, X stitches, embroidery hoop, DMC floss (light only)
    forge/              Blacksmith forge: hot iron glow, anvil black, hammered scale (dark only)
    lavender/           Provence lavender fields: purple rows, sachets, sunlit stone
    fromage/            Cheese shop: rind and paste, wax-paper wraps, chalk price tags (light only)
    butcher/            Old-school butcher: pink paper, cuts chart, white tile, string (light only)
    fossil/             Natural history: ammonite spirals, limestone, specimen labels
    rococo/             Rococo salon: pastel boiserie, gilded shell scrolls, powder-puff froth (light only)
    longshadow/         Flat-design long shadows: 45° tails, bold icon tiles, saturated flats
    narrowboat/         Canal boat art: roses and castles, painted panels, lock-gate black (light only)
    scrimshaw/          Scrimshaw: ivory bone, fine black etching, hatching, ship's rope (light only)
    specials/           Café chalkboard: specials board, chalk lettering, wooden frame, doodles (dark only)
    sliderule/          Engineering slide rule: graduated scales, glass cursor with a hairline
    till/               Antique cash register: brass scrollwork, pop-up number flags, round keys (light only)
    manhole/            Decorated manhole covers: cast-iron discs, raised relief, painted inlays
    waffle/             Breakfast waffle: golden grid pockets, butter pats, maple drizzle (light only)
    jelly/              Party jelly: wobbly translucent moulds, glossy highlights, fruit inside (light only)
    sequin/             Sequin gown: overlapping scales of shimmer, champagne and midnight (dark only)
    seersucker/         Seersucker summer: puckered blue-and-white stripes, straw, bow ties (light only)
    polka/              Polka dots: retro swing-dress dots, cherry red, petticoat frills (light only)
    regatta/            Sailing regatta: nautical signal flags, sail numbers, rope and race buoys (light only)
    zoetrope/           Victorian zoetrope: slotted drum, frame strips, pre-cinema motion (dark only)
    shadowplay/         Shadow puppets: glowing amber screen, black lacy silhouettes, lamp flicker (light only)
    tatami/             Tatami room: woven rush mats, black cloth borders, shoji light
    hanafuda/           Hanafuda flower cards: bold flat flora, red backs, poetry ribbons (light only)
    nacre/              Mother-of-pearl: iridescent shell sheen, abalone swirls, inlay
    tortoise/           Tortoiseshell: mottled amber-brown, glossy lacquer, horn-rim frames
    hourglass/          Sand timer: glass bulbs, turned wooden ends, falling sand
    raku/               Raku pottery: smoke-blackened crackle, copper flash, ash glaze
    willow/             Willow-pattern china: blue transferware rims, pagodas, flying birds
    popup/              Pop-up books: folding tabs, pull tabs, paper engineering that stands up (light only)
    perler/             Fuse beads: pegboard pixel art, melted bead rings, ironed tiles (light only)
    shibori/            Shibori dyeing: indigo folds, clamped resist squares, arashi pole wraps
    suzani/             Suzani embroidery: big sun rosettes, chain-stitch vines, pomegranates
    mola/               Mola panels: layered reverse appliqué, cut channels, bright outlines (light only)
    tapa/               Tapa barkcloth: beaten bark, stamped black-brown geometry, grid panels
    pysanky/            Wax-resist eggs: dyed bands, wheat sprigs, eternity lines, tiny dots
    rosemaling/         Rosemaling: Norwegian painted C-scrolls, tulips, acanthus on blue-green
    houndstooth/        Houndstooth tailoring: broken checks, black and white wool, piped edges
    tweed/              Country tweed: herringbone wool, leather elbow patches, horn buttons
    drivein/            Drive-in movies: big screens under stars, window speakers, intermission ads (dark only)
    bodega/             Corner store: striped awnings, hand-lettered price signs, deli tickets (light only)
    lighthouse/         Lighthouses: red-white towers, sweeping beams, lantern rooms, foghorn calm
    pump/               Vintage filling station: glass pump globes, oil cans, round porcelain signs (light only)
    rink/               Ice hockey rink: blue lines, faceoff circles, boards and glass
    putt/               Mini golf: astroturf greens, windmill obstacles, pencil scorecards (light only)
    carousel/           Fairground carousel: gilded rounding boards, mirror panels, barley-twist poles
    florist/            Flower shop: kraft wraps, satin ribbon, stem tags, bucket stands
    celadon/            Celadon glaze: jade-green crackle, inlaid cranes, pale porcelain
    diesel/             Dieselpunk: gunmetal plates, rivet-free welds, searchlights, machine-age posters (dark only)
    shaker/             Shaker furniture: plain maple, peg rails, oval boxes, milk paint
    craftsman/          Arts and Crafts: quarter-sawn oak, hand-hammered copper, stylised ginkgo
    keycap/             Custom keyboards: sculpted keycaps, colourway modifiers, switch stems
    phono/              Gramophones: brass horns, mahogany cabinets, shellac records, needle tins
    wireless/           1930s radio sets: cathedral cabinets, speaker cloth, glowing tuning dials
    pullman/            Luxury rail cars: mahogany marquetry, brass luggage racks, punched tickets
    velo/               Road cycling: jersey stripes, chainring gears, spoke wheels, climb profiles
    mod/                1960s mod: target roundels, scooter mirrors, sharp Op-colour blocks
    matcha/             Matcha tea: whisked green foam, chasen tines, chawan bowls, bamboo scoops
    absinthe/           Belle Époque absinthe: green fairy posters, slotted spoons, louche swirl (dark only)
    cereal/             Breakfast cereal boxes: bursting bowls, milk splashes, prize starbursts (light only)
    sardine/            Tinned fish: printed tin lids, ring-pull keys, Iberian label art
    parfum/             Perfume counters: faceted crystal flacons, atomiser bulbs, silk tassels
    nib/                Fountain pens: steel nibs, ink blots, blotting paper, wet ink sheen
    backgammon/         Backgammon boards: inlaid triangles, stacked checkers, doubling cubes
    marbles/            Glass marbles: cat's-eye swirls, chalk rings, drawstring bags (light only)
    foliage/            Autumn leaves: maple reds, drifting leaf piles, wool scarves, crisp air
    boardwalk/          Seaside boardwalk: weathered planks, striped beach huts, saltwater taffy (light only)
    jungle/             Rainforest canopy: layered monstera leaves, hanging vines, misty light
    bayou/              Bayou at dusk: cypress knees, Spanish moss, fireflies, still black water (dark only)
    eclipse/            Total eclipse: black disc, pearly corona, diamond ring flash, totality hush (dark only)
    nebula/             Deep-space nebulae: glowing gas clouds, star nurseries, Hubble palettes (dark only)
    helix/              Molecular biology: double helices, gel bands, base-pair colour codes
    snare/              Drum kits: tensioned drumheads, chrome lugs, cymbal shimmer, sticks
    accordion/          Accordions: pleated bellows, mother-of-pearl buttons, musette dance halls
    steelpan/           Steel drums: hammered note domes, chrome bowls, carnival brights
    gamelan/            Gamelan orchestras: bronze gong kettles, carved red-and-gold frames
    storybook/          Fairy-tale books: decorated drop caps, vine borders, once-upon-a-time
    legalpad/           Yellow legal pads: blue rules, red double margin, torn perforated tops (light only)
    globe/              Antique globes: brass meridian rings, parchment oceans, graticules
    vfd/                Vacuum fluorescent displays: cyan segments, smoked glass, grid mesh (dark only)
    led/                LED matrix signs: glowing dot grids, scrolling messages, bus destination boards (dark only)
    microfiche/         Microfiche readers: blue film sheets, tiny page grids, magnifier glow (dark only)
    anaglyph/           Red-cyan 3D: offset colour channels, cardboard glasses, pop-out depth (light only)
    blockprint/         Hand block printing: carved teak stamps, indigo and madder repeats, misprints
    alebrije/           Alebrijes: painted fantasy creatures, dotted stripes, electric colour (light only)
    ankara/             Wax-print fabric: bold concentric motifs, crackle, saturated colour pairs
    ndebele/            Ndebele wall painting: thick black outlines, stepped geometry, flat brights (light only)
    alpine/             Alpine chalets: carved gingerbread trim, edelweiss, gingham, cowbells
    cuneiform/          Clay tablets: wedge-pressed script, lapis seals, ziggurat steps
    mesa/               Southwest mesas: adobe walls, turquoise inlay, saguaro, sunset bands
    promenade/          Wave-mosaic promenades: black-and-white stone waves, palms, beach kiosks
    highlighter/        Study notes: fluorescent highlighter swipes, ruled margins, sticky tabs (light only)
    birthday/           Birthday parties: frosted layer cake, candles, rainbow sprinkles
    lichen/             Lichen on granite: crusty rosettes, speckled stone, slow growth
    sunflower/          Sunflower fields: spiral seed heads, golden petals, tall green stems (light only)
    flamingo/           Florida flamingo kitsch: pink plastic birds, palm fronds, motel pools
    timber/             Lumberyards: stacked end grain, growth rings, stencilled grade marks
    candyfloss/         Fairground candyfloss: spun sugar clouds, paper cones, pastel puffs (light only)
    allsorts/           Liquorice allsorts: layered sweet stacks, coconut wheels, aniseed black (light only)
    hotsauce/           Hot sauce bottles: chilli labels, heat-scale peppers, wax-dipped caps
    biscuit/            Tea biscuits: stamped shortbread, docker holes, crinkled tin papers
    court/              Basketball courts: maple boards, painted key lines, orange leather
    gridiron/           American football: yard lines, hash marks, laced pigskin, stadium lights
    pingpong/           Table tennis: blue tables, white edge lines, nets, bouncing balls
    musicbox/           Wind-up music boxes: pinned brass cylinders, steel combs, velvet linings
    pinata/             Party piñatas: fringed tissue paper in rainbow bands, crepe streamers (light only)
    tapestry/           Medieval tapestries: millefleur grounds, woven borders, heraldic beasts
    aerobics/           Eighties aerobics: leotard gradients, leg-warmer stripes, sweatbands
    barnstorm/          Barnstorming airshows: biplane wings, painted roundels, sky banners (light only)
    cel/                Hand-inked animation cels: peg holes, registration bars, painted fills
    charcoal/           Charcoal life drawing: smudged tone, kneaded highlights, toothy paper
    savon/              French milled soap: embossed bars, pleated paper wraps, lavender and verbena (light only)
    gauge/              Analogue instrument panels: dial faces, needles, bezels, redlines (dark only)
    regalia/            Crown jewels: ermine trim, faceted gems, velvet cushions, gold filigree (dark only)
    dollhouse/          Victorian dollhouses: tiny wallpaper prints, gingerbread trim, miniature rooms (light only)
    lifeguard/          Lifeguard towers: red and yellow flags, rescue buoys, sun-bleached planks
    anodize/            Anodised aluminium: carabiner colours, brushed metal, machined edges
    resin/              River tables: live-edge walnut slabs split by poured blue resin
    orrery/             Brass orreries: planetary arms, concentric orbits, engraved star dials (dark only)
    marigold/           Marigold garlands: strung orange blooms, temple brass, festival rangoli
    prairie/            Tallgrass prairie: calico prints, split-rail fences, wide gold horizons (light only)
    slime/              Toy slime: glossy neon goo, drips, glitter and squish
    boombox/            Eighties boomboxes: speaker grilles, chrome dials, cassette decks, VU lights (dark only)
    bib/                Race bibs: pinned Tyvek numbers, timing chips, course-marker arrows
    rumpus/             Playroom foam: interlocking puzzle mats, soft blocks, chunky primaries (light only)
    storyboard/         Film storyboards: marker-sketch panels, camera arrows, shot numbers (light only)
    pastels/            Soft chalk pastels: powdery strokes on tinted Ingres paper (light only)
    stringart/          String art: nails on dark board, taut coloured thread, curved envelopes (dark only)
    claw/               Arcade claw machines: glass cabinets, prize piles, chrome claws, coin slots
    paperdoll/          Paper dolls: dotted cut lines, fold-over tabs, printed outfit sheets (light only)
    plush/              Teddy bears: soft fur, stitched seams, button eyes, ribbon bows (light only)
    treehouse/          Backyard treehouses: nailed planks, rope ladders, leafy canopy, secret signs
    galley/             Printer's galley proofs: long slips, proof marks, margin corrections (light only)
    dig/                Archaeological digs: string grids, trowels, soil layers, finds trays
    carbon/             Carbon fibre: twill weave, clear-coat gloss, motorsport decals (dark only)
    neoprene/           Wetsuits: flatlock stitching, rubbery panels, colour-block seams
    windbreaker/        Nineties shell jackets: colour-block nylon, zip pulls, crinkly sheen
    felt/               Felt crafts: cut felt shapes, blanket stitch, embroidery floss (light only)
    topiary/            Formal topiary gardens: clipped box hedges, parterres, gravel walks
    olive/              Olive groves: silvery leaves, stone presses, green-gold oil
    valentine/          Valentine's cards: paper lace doilies, foil hearts, candy conversation hearts (light only)
    glam/               Glam rock: glitter platforms, lightning bolts, lamé and stage lights (dark only)
    hexsign/            Pennsylvania Dutch hex signs: barn-painted rosettes, distelfink birds, tulips (light only)
    greetings/          Large-letter postcards: 'Greetings from' with scenes inside the letters (light only)
    lunar/              Moon phases: crescent-to-full sequences, crater greys, silver light (dark only)
    sundial/            Garden sundials: bronze gnomons, engraved hour lines, Roman numerals (light only)
    prism/              Glass prisms: split white light, spectrum fans, triangular facets
    parasol/            Oiled-paper parasols: bamboo ribs, radiating panels, painted blossoms
    jadeite/            Carved jade: translucent green stone, mutton-fat white, gold mounts (dark only)
    dew/                Morning dew: water beads on leaves, spider-silk threads, cool dawn light (light only)
    dandelion/          Dandelion clocks: drifting seed parachutes, yellow heads, meadow grass (light only)
    fauve/              Fauvism: wild unmixed colour, broad brushstrokes, complementary clashes
    secession/          Vienna Secession: gold squares, whiplash borders, geometric ornament
    yurt/               Steppe yurts: felt walls, lattice frames, roof crowns, woven bands
    havana/             Old Havana: cigar-box bands, pastel colonnades, gold-foil seals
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
| **Agit** | Diagonal red wedges across cards, skewed block buttons, circle-and-bar avatars, wedge dividers, slanted charging progress | Campaigns and activism, editorial features, events | Light only |
| **Copier** | Toner speckle and drum streaks, stapled page cards, cut-paste black heading blocks with fluoro highlight, halftone stamp avatars | Zines and punk scenes, indie labels, DIY events, activists | Light only |
| **Portolan** | Rhumb lines radiating across the page, compass-rose avatars, degree-tick chart borders, league-scale dividers, a compass-needle spinner | Travel and exploration, maritime history, fantasy maps, games | Light only |
| **Glasshouse** | Iron glazing-bar grid with condensation, arched-pane cards in white iron frames, misted fern-shadow fills, flowerpot avatars, vine progress | Garden centres, botanical gardens, plant care, wellness | Light, dark |
| **Rouge** | Powder-compact avatars with mirror sheen, slant-tipped lipstick buttons, powder-dusted fills, shade-swatch badges, lipstick-swipe dividers | Beauty and cosmetics, salons, fashion, gifting | Light, dark |
| **Score** | Five-line staves in fills and dividers, note-head avatars with stems, dynamics-style italic badges, a staff progress bar, metronome spinner | Music schools, orchestras and choirs, composers, concerts | Light, dark |
| **Disco** | Faceted mirror-ball avatars, scattered light spots, glitter-sweep buttons, underlit dance-floor cards, light-tile dividers, chasing-light progress | Nightlife and parties, music events, celebrations, social apps | Dark only |
| **Dossier** | Manila folder cards with tabs, red stamped headings, redaction bars, rubber-stamp badges, paper-clipped cards, mugshot avatars | Mystery and spy games, investigative journalism, security tools | Light only |
| **Triplicate** | Cards stacked over pink and yellow copies, boxed form fields, rubber-stamp avatars, tear-here perforations, carbon-smudge progress | Admin tools, invoicing and receipts, logistics, back office | Light only |
| **Whiteboard** | Half-erased smudges on the page, magnet-pinned cards, hand-lettered headings, wobbly drawn button outlines, tapering marker dividers | Brainstorming, classrooms, team retros, planning | Light only |
| **Seal** | Puddled wax-seal avatars with pressed initials, folded-letter cards with an envelope flap, sealed ribbon dividers, ribbon-tab badges | Invitations and weddings, stationery, private clubs | Light, dark |
| **Rune** | Granite-speckled page, chiselled slab cards, incised headings, round-topped runestone avatars, groove dividers, glowing amethyst channels | Fantasy games, lore wikis, tabletop campaigns, myth brands | Light only |
| **Links** | Mown fairway stripes, argyle-knit filled cards, dimpled golf-ball avatars, flagstick progress, a row-of-tees divider | Golf and country clubs, sports booking, resorts, scorekeeping | Light only |
| **Piste** | Groomed-corduroy page, green circle / blue square / black diamond badges, punched lift-ticket cards, goggle avatars, slalom-gate dividers | Ski resorts, outdoor sports, travel booking, winter events | Light, dark |
| **Tackle** | Compartment-tray filled cards, red-and-white bobber avatars, scaled lure buttons, fishing-line dividers with a hook, a reel spinner | Outdoor hobbies, fishing and boating, guides, weekend apps | Light only |
| **Alley** | Blacklit lane with aiming arrows, swirled three-hole bowling-ball avatars, neon-rimmed cards, looping neon script headings, lane-arrow dividers | Bowling and arcades, bars and nightlife, leagues, casual games | Dark only |
| **Silks** | Jockey-silk bands in quarters, hoops and chevrons, peaked-cap avatars, numbered saddlecloth badges, white-rail dividers, furlong progress | Racing and equestrian, sports info, derby days, fashion | Light only |
| **Fresco** | Lime plaster with craquelure and giornata patches, painted-border panel cards, gilded-halo avatars, inscriptional caps, fictive-marble dividers | Museums and heritage, art history, churches, cultural tourism | Light only |
| **Cave** | Mottled ochre-stained rock wall, blown-pigment avatars, daubed headings, charcoal-outlined rock cards, finger-dot dividers, tally progress | Prehistory and archaeology, outdoor adventure, kids, craft | Light only |
| **Impasto** | Ridged loaded-brush buttons and badges, squeezed paint-blob avatars, canvas-weave fills, fat-face headings, a stroke divider that runs dry | Art studios and classes, galleries, portfolios, craft supplies | Light only |
| **Fizz** | Rising bubbles through the page, crimped bottle-cap avatars, wave-band label cards, bouncy script headings, bubbly progress | Drinks and snacks, cafés and diners, summer promotions | Light only |
| **Suds** | Washing-machine porthole avatars, iridescent soap bubbles, peg-hung cards, clothesline dividers, a spin-cycle spinner | Laundry and cleaning, household apps, utilities, booking | Light only |
| **Motel** | Bulb-ringed arrow-sign buttons, diamond key-fob avatars, sputnik starburst cards, neon script headings, pool-tile fills, boomerang dividers | Travel and hospitality, retro brands, road trips, diners | Light only |
| **Exhibit** | Matted framed cards, small-caps wall-label fills, framed-miniature avatars, velvet-rope dividers with stanchions, a hairline progress | Museums and galleries, auction houses, portfolios, editorial | Light only |
| **Domino** | Ivory domino-tile avatars with pips, black lacquer cards with a brass pin, baize fills, half-tile badges, pip-run dividers, tile-by-tile progress | Game nights, board-game cafés, clubs, scorekeeping | Dark only |
| **Wrap** | Glossy bubble-wrap fills, FRAGILE-taped card corners, plump bubble avatars, buttons that squish on press, packing-tape dividers | Shipping and e-commerce, delivery tracking, moving, launches | Light only |
| **Camo** | Woodland camo fills, spray-stencilled headings, dog-tag avatars, ammo-box latch cards, webbing-and-buckle dividers, stitched webbing progress | Outdoor and survival gear, airsoft, bootcamps, rugged products | Light only |
| **Rain** | Diagonal rain streaks, droplet-beaded glass cards, umbrella-from-above avatars, puddle-ripple dividers, a drop-ring spinner | Weather, journaling and meditation, sleep sounds, reading | Light, dark |
| **Morse** | Morse-code dot-dash dividers, punched ticker-tape progress, telegram-form cards with header bands, telegraph-key avatars, a blinking lamp spinner | Messaging and notifications, archives, puzzle games, comms | Light only |
| **Exam** | Answer-sheet timing marks down the page, graphite bubble avatars, empty-bubble dividers, red-pen ticks on headings, ruled booklet fills | Education and testing, quizzes, study tools, certification | Light only |
| **Viewfinder** | Corner focus-bracket cards, rule-of-thirds fills, autofocus-point avatars, blinking REC badges, exposure-scale dividers, battery-meter progress | Photo and video apps, creator tools, camera gear, festivals | Dark only |
| **Alchemy** | Squared-circle sigil avatars, astrolabe-ring cards, gilded wandering headings, sun-and-moon dividers, bubbling flask progress, a rune-ring spinner | Fantasy and occult games, tarot and astrology, craft spirits | Dark only |
| **Jingle** | Glass-bauble avatars with metal caps, ribbon-wrapped present cards, bulb-garland dividers, candy-cane progress, snowflake-dusted page | Seasonal campaigns, gift shops, advent calendars, family events | Light, dark |
| **Pulp** | Yellowed newsprint, shouting brush capitals with deep drop shadows, price-roundel cards, two-colour cover avatars, starred rules | Fiction and storytelling, podcasts, retro games, entertainment | Light only |
| **Quilling** | Rolled-coil avatars, cards edged with standing paper strips, scroll-curl dividers, swashed capitals, teardrop petal fills | Paper crafts, stationery, kids' activities, handmade gifts | Light only |
| **Gumball** | Sprinkled glossy gumballs, glass-globe cards on a red base, candy-coloured avatars, gumball-row progress, chunky coin-knob buttons | Candy shops, kids' rewards, loyalty programmes, games | Light only |
| **Scratch** | Silver-foil fills with scratched streaks, perforated ticket-stub cards, lucky-coin avatars, starburst prize badges, zigzag torn edges | Promotions and giveaways, rewards, games and contests | Light only |
| **Floppy** | Disk cards with a sliding metal shutter and lined label, tiny disk avatars, pixel headings, write-protect-notch buttons, block-copy progress | Retro computing, file tools, archives, nostalgic portfolios | Light only |
| **Clapper** | Striped clapstick card headers, chalk-slate fills with scene and take fields, tall chalk capitals, gaffer-tape badges, sprocket-film progress | Film and video production, festivals, casting, media studios | Dark only |
| **Testcard** | Colour-bar dividers, convergence-grid cards with a centre circle, grey step-wedge fills, crosshair avatars, wide technical display type | Broadcast and streaming, AV tools, tech events, retro media | Dark only |
| **Pennant** | Felt triangle-pennant badges, chenille-letter avatars in gold outline, wool-felt fills, running-stitch cards, triangle-flag bunting dividers | Schools and alumni, sports clubs, campus events, team merch | Light only |
| **Reef** | Rippling light caustics, frilled anemone avatars, coral-branch card corners, rippled sand fills and dividers, bubbly progress | Ocean conservation, aquariums, diving, kids' science | Light only |
| **Seaglass** | Frosted irregular pebble avatars, cloudy-edged frosted-glass cards, fine wet-sand page, pebble-strewn shoreline dividers, translucent progress | Wellness and spas, coastal homes, slow living, mindful apps | Light, dark |
| **Leopard** | Leopard-rosette fills, leopard-frame avatars, glossy black patent buttons with gold edges, gold curb-chain dividers, fashion-serif headings | Fashion and boutiques, beauty, nightlife, lifestyle brands | Light only |
| **Obsidian** | Oily conchoidal sheen on surfaces, chamfered knapped-shard cards, faceted flake avatars, razor-edge glint dividers, oil-slick progress | Crypto and security, gaming, premium tech, dark luxury | Dark only |
| **Macrame** | Square-knot card edges with cord fringe, hanging-planter avatars, twisted-rope dividers, braided-cord progress, wooden-bead buttons | Craft workshops, home decor, plant shops, slow living | Light only |
| **Fuse** | Screwed steel-panel cards, yellow warning-triangle badges, hazard-stripe dividers, glass cartridge-fuse avatars, breaker-lever switches | Energy and utilities, industrial tools, smart home, maker spaces | Light only |
| **Apothecary** | Notched jar-label cards with double rules, amber-bottle avatars, prescription-sign dividers, oval drug-label badges, bookish serif headings | Natural remedies, skincare, herbalists, tea shops, distilleries | Light only |
| **Firehouse** | Gold-leaf pinstriped cards, diamond-plate fills, shield-badge avatars, chrome grab-rail dividers, ladder-rung progress, engraved gold headings | Emergency services, volunteers, safety training, museums | Dark only |
| **Aisle** | Price-tag badges with string holes, shelf-edge strips under cards, round SALE-sticker avatars, barcode dividers, coupon cut-lines, conveyor progress | Groceries and delivery, retail promotions, price comparison | Light only |
| **Pegboard** | Perforated hardboard page, hook-hung cards, tape-measure avatars, steel-rule dividers with ticks, painted tool-outline fills, stencilled headings | DIY and hardware, makerspaces, repair services, planners | Light only |
| **Streamline** | Capsule cards trailing triple speed lines, chrome-ring porthole avatars, speed-stripe dividers, teardrop buttons, wide-tracked geometric headings | Travel and transport, hospitality, architecture, design brands | Light only |
| **Grunge** | Dripping wet-paint headings, duct-taped card corners, flannel-plaid fills, safety-pinned badge avatars, duct-tape dividers, a scratched stage | Bands and gigs, skate and streetwear, indie labels, alt culture | Dark only |
| **Rattan** | Open octagonal cane-webbing fills, coiled woven-disc avatars, bent-cane card frames, wrapped-binding dividers, plaited progress | Interiors and furniture, resorts, cafés, slow-living brands | Light only |
| **Plasma** | Glass-sphere avatars with lightning tendrils, charged glowing card edges, crackling zigzag arc dividers, pulsing filament progress | Science centres, energy tech, gaming, electronic music | Dark only |
| **Kaleido** | Sixfold mirrored-disc avatars, tessellated reflected-triangle fills, mirrored chevron frames and dividers, a turning-mandala spinner | Creative tools, kids' play, festivals, colourful consumer apps | Light only |
| **Sparkler** | Starburst-sprinkled night page, firework avatars, fading sparkler-trail dividers, burning-fuse progress with a spark, light-written script headings | Celebrations and New Year, events and ticketing, weddings, parties | Dark only |
| **Breadboard** | Breadboard cards with red and blue power rails and contact holes, glowing LED avatars, jumper-wire dividers, resistor-band progress | Electronics and maker kits, STEM, hardware startups, eng docs | Light only |
| **Rack** | Rack-unit cards with screw-holed ears, perforated vent-grille fills, drive-bay avatars with activity lights, patch-cable dividers, LED-segment progress | Infrastructure and DevOps, monitoring, hosting, data centres | Dark only |
| **Filament** | Glass-bulb avatars with glowing coiled filaments, thin glowing headings, cord-hung cards, filament-loop dividers, warming progress | Bars and restaurants, lighting shops, cocktail menus, events | Dark only |
| **QR** | Three finder squares in card corners, module-tile avatars, alternating timing-pattern dividers, module-by-module progress, angular mono headings | Ticketing and check-in, payments, packaging, event apps | Light only |
| **Corduroy** | Light-catching corduroy-wale fills, stitched elbow-patch avatars, topstitched cards, stitched-seam dividers, plump padded buttons | Apparel and outdoor brands, cafés, vintage shops, cosy apps | Light only |
| **Cocoa** | Glossy bonbon avatars in fluted cups, scored chocolate-bar fills, gold-foil-edged boxes, melted-drizzle dividers, square-by-square progress | Chocolatiers and patisseries, gifting, food brands, dessert menus | Light only |
| **Lowpoly** | Faceted flat-shaded landscape page, chamfered slab cards with lit facets, faceted gem avatars, lit-and-shaded triangle dividers | Games and 3D tools, tech startups, data viz, modern brands | Light only |
| **Morpho** | Blue-to-violet structural iridescence, overlapping wing-scale avatars, dark wing-border cards with eye-spots, shimmering scale dividers | Nature and science, premium beauty, luxury tech, galleries | Dark only |
| **Photobooth** | Four-frame photo-strip cards, bordered black-and-white snapshot avatars, pleated velvet-curtain fills, flash-on-press buttons, film-edge dividers | Events and weddings, party rentals, social sharing, retro brands | Light only |
| **Hopscotch** | Gritty asphalt page, chalk-drawn numbered card squares, loose chalk headings, smudgy chalk-circle avatars, hopscotch-box dividers | Kids and schools, playgrounds, family activities, outdoor games | Light only |
| **Snowglobe** | Glass-dome cards on turned wooden bases, drifting flakes, tiny snowy-globe avatars, snow-settled fills, snowdrift dividers, storybook script | Winter campaigns, toy shops, gift guides, cosy storytelling | Light, dark |
| **Burrow** | Layered-soil cross-section page with pebbles and roots, glowing arched-chamber cards, round-doorway avatars, root-tangle dividers | Cosy games, storytelling, kids' nature apps, slow living | Dark only |
| **Zipper** | Interlocking zipper-teeth dividers with a pull, zipped-pocket cards, round zipper-pull avatars, tooth-by-tooth progress, stitched canvas fills | Outdoor gear, bags and apparel, travel and luggage, utility brands | Light only |
| **Balloon** | Striped balloon-envelope avatars with baskets, rope-hung floating cards, soft cloud sky, distant-balloon dividers, altitude progress | Travel and experiences, festivals, gifts, celebrations | Light only |
| **Goban** | Kaya-wood board page with a fine grid and star points, polished black and white stone avatars, wooden-bowl cards, stone-by-stone progress | Strategy games, study apps, tea and craft brands, mindful tools | Light only |
| **Almanac** | Moon-phase dividers, engraved woodcut-sun avatars, ruled almanac-table cards, seed-chart grid fills, a calendar-strip progress | Gardening and farming, weather, calendars, rural brands | Light only |
| **Runway** | Dashed-centreline dividers with threshold bars, brightening approach-light progress, yellow-on-black taxiway-sign cards, apron-marker avatars | Travel and airlines, logistics, drone and aviation tools | Dark only |
| **Screenplay** | All-caps slugline headings, brad-bound script-page cards, story-wall index-card fills, boxed character-cue avatars, CUT TO dividers | Writing tools, film schools, production offices, storytelling | Light only |
| **Cargo** | Corrugated container-door cards with locking bars, mixed-colour container stack fills, seal-tag avatars, stencilled code badges, dock-edge dividers | Logistics and freight, supply chain, warehousing, trade | Light only |
| **Deck** | Rounded deck cards topped with gritty grip tape, urethane-wheel avatars, bolted-rail dividers, sticker-slapped badges, half-pipe progress | Skate shops, streetwear, action sports, youth brands | Dark only |
| **Barn** | Z-braced barn-door cards, weathered vertical-board fills, end-on hay-bale avatars, split-rail fence dividers, farm-stand sign badges | Farm shops and markets, agritourism, food producers, rural events | Light only |
| **Jukebox** | Arched cabinet cards with neon tube edges, spinning-45 record avatars, glowing tube dividers, bubbling progress, chrome selector-key buttons | Music and radio, diners and bars, retro events, playlists | Dark only |
| **Hello** | Name-badge cards with a red HELLO band, sticker-dot avatars with handwritten initials, felt-tip headings, curled peel-off label badges | Events and meetups, onboarding, community, team directories | Light only |
| **Karaoke** | Lyric-wipe headings that fill left to right, neon-framed glowing screen cards, mesh-microphone avatars, bouncing level-meter dividers | Nightlife and entertainment, music games, parties, streaming | Dark only |
| **Cloisonne** | Gold-wire cells of glossy enamel, wire-traced cloud medallion avatars, gold-wire framed cards, twisted-wire dividers, enamel-pin badges | Crafts and jewellery, museums, luxury gifts, cultural brands | Light only |
| **Rosette** | Pleated award-rosette avatars, forked ribbon-tail badges, corner-pinned first-place ribbons, satin-sheen dividers, celebratory script | Competitions and awards, county shows, school prizes, achievements | Light only |
| **Rotary** | Finger-wheel dial avatars, glossy Bakelite cards with coiled cords, curly-cord dividers, handset-pill buttons, number-card badges | Contact and support, call centres, retro products, comms apps | Light only |
| **Abacus** | Bead-sliding progress, bead-strung rod dividers, drilled wooden-bead avatars, lacquered-frame cards with a centre beam, tally-column fills | Maths education, finance and budgeting, kids' learning, counting | Light only |
| **Spine** | Bookshelf-spine dividers in varied heights, gold-stamped spine avatars, cloth-banded hardback cards, marbled endpaper fills, call-number badges | Libraries, bookshops, reading apps, publishers | Light only |
| **Cutout** | Hand-cut sheet cards with a colour sheet peeking behind, cut leaf forms, scissor-blob avatars, cut-wave dividers, torn-scrap badges | Art schools, galleries, creative studios, children's publishing | Light only |
| **Bonsai** | Shallow clay-pot cards with footed lips, raked-gravel fills, moss-dome avatars, wire-wrapped branch dividers, creeping-moss progress | Gardening, wellness, slow-living brands, tea houses, mindfulness | Light only |
| **Vista** | Poster-framed cards topped with sunset stripes and a layered ridge, pine-forest fills, sun-over-peak avatars, ridge-line dividers, trail-marker badges | Parks and trails, outdoor gear, travel guides, tourism | Light only |
| **Blocks** | Bevelled hardwood block cards with carved inset panels, end-grain fills, painted letter-block avatars, press-down block buttons, block-row dividers | Toy shops, nurseries, early learning, family products, kids' apps | Light only |
| **Paint by Numbers** | Outlined-region cards with printed corner numbers, half-painted cell fills, numbered paint-me avatars, swatch-dot badges, cell-filling progress | Hobby and craft, learning platforms, colouring apps, onboarding | Light only |
| **Vend** | Lit glass-front cards with chrome trim and spiral coils, painted side-panel fills, coin-return avatars, red LED code badges, square keypad buttons | Snacks and drinks, retail kiosks, self-service ordering, convenience stores | Light only |
| **Lift** | Brushed-bronze panel cards with corner screws, walnut veneer fills, brass call-button avatars with amber halos, lamp-by-lamp floor-indicator progress | Hotels and residences, architecture, property, concierge services | Dark only |
| **Amphora** | Terracotta panel cards banded in incised black glaze, tongue-pattern fills, silhouette-roundel avatars, running-key dividers, scratched-line black buttons | Museums and heritage, classics, wine and olive oil, editorial | Light only |
| **Toile** | Double-framed cartouche cards, fading copperplate cross-hatch fills, oval cameo avatars, trailing-vine dividers, ribbon badges, looping formal script | Interiors and textiles, weddings, stationery, boutique hotels, heritage | Light, dark |
| **Loom** | Woven panel cards with a fringe of warp threads, two-yarn basketweave fills, woven roundel avatars, over-under thread dividers, cloth-weaving progress | Textile makers, craft marketplaces, fashion, slow-made goods | Light only |
| **Sashiko** | Running-stitch outlines inside cards, offset stitch-row fills, stitched button borders, dashed-thread avatar rings, long-stitch dividers and progress | Repair and slow fashion, craft studios, tea, wellness | Light, dark |
| **Lace** | Scalloped card hems with pierced eyelets, net-ground fills, picot-edged doily avatars, scalloped trim dividers, flowing script headings | Weddings and bridal, lingerie, tearooms, gift shops | Light only |
| **Radar** | Range rings on the page, bearing ticks around scope panels, blip avatars with afterglow, a rotating sweep spinner, lit range-scale progress | Logistics and fleet tracking, aviation, security monitoring, live ops | Dark only |
| **Zest** | Citrus-wheel avatars, peel-rind card tops, pulp-flecked fills, wedge-segment dividers, juice-glass progress with foam, squeezable glossy buttons | Juice and smoothie bars, healthy food delivery, fitness snacks | Light, dark |
| **Maki** | Sliced maki-roll avatars, bamboo-mat card bases, nori-band filled cards, slatted dividers, conveyor-belt progress with plates | Restaurants and delivery, food apps, Japanese grocers, cookery classes | Light, dark |
| **Steamer** | Steamer-basket cards with woven lid bands, spiral-weave steamer avatars, punched paper-liner fills, a rising-steam spinner, bamboo-binding dividers | Dim sum and noodle houses, tea rooms, food markets, recipes | Light only |
| **Noren** | Split noren-curtain card hems, raimon-spiral rim fills and dividers, ramen-bowl avatars, curtain-panel tabs, paper menu-strip badges | Ramen and noodle bars, izakaya, street food, casual dining | Light, dark |
| **Truck Art** | Chain-bell fringes under cards, painted petal and mirror-chip fills, mirror-rimmed roundel avatars, three-colour scalloped borders, glossy enamel buttons | Street food, festivals and music, transport, joyful brands | Light only |
| **Kolam** | A faint rice-flour dot grid, white-line frames looping round corner dots, earth-red dotted fills, lotus-loop avatars, dot-and-loop dividers | Festivals and culture, home and craft, education, community | Light, dark |
| **Henna** | Lacy henna borders of scallops and dots, petal-lattice fills, dotted mandala avatars, single-line bud-and-dot vines, dotted badge outlines | Weddings, beauty and salons, festive retail, invitations | Light, dark |
| **Otomi** | One-colour satin-stitch leaf borders, stitched flower-field fills, rotating-colour blossom avatars, stitched vine dividers, satin-sheen buttons | Craft and homewares, family brands, children's products | Light only |
| **Cell** | Lettered column headers and numbered row gutters on cards, cell-grid fills, selection-border focus with a fill handle, data-bar progress | Finance and ops tools, data entry, internal admin, reporting | Light, dark |
| **Mount** | Card slide-mount frames with rounded film windows and typed labels, lightbox-glow fills, square mount avatars, carousel-tray progress | Photography and archives, family history, travel, portfolios | Light, dark |
| **Passport** | Visa pages with security waves and a chevroned machine-readable strip, embossed cover fills, ghosted portrait avatars, angled entry-stamp badges | Travel booking, identity and verification, immigration, loyalty | Light only |
| **Tintype** | Embossed brass mats with arched windows, collodion-sheen fills with vignettes, oval portrait avatars fading to black, stamped brass beading | Photographers, heritage, whiskey and barbershops, storytelling | Dark only |
| **Rubberhose** | Squash-and-stretch motion, thick ink panels, grainy film fills, pie-eyed face avatars, stretchy wobbling presses, wavy ink dividers | Animation and entertainment, kids' media, retro merch | Light, dark |
| **Kawaii** | Blushing dot-eyed face avatars, puffy double outlines with corner star stickers, pastel polka fills, squishy buttons, tiny-heart dividers | Stationery and gifts, kids and teens, sticker apps, snacks | Light, dark |
| **Datamosh** | Jittering red and cyan channel-split headings, sliced and offset card bands, macroblock-smear fills, pixel-sorted avatars, tearing button presses | Music and video art, creative agencies, game studios, launches | Dark only |
| **Safari** | Khaki canvas cards with webbing straps, acacia-horizon fills, binocular-lens avatars, sighting-tag badges, dotted game-trail dividers | Travel and tours, wildlife causes, outdoor clothing, nature education | Light, dark |
| **Sakura** | Petal-scattered spring haze, rice-paper cards with corner sprigs, five-petal blossom avatars and fills, budding-branch dividers, a turning-blossom spinner | Spring campaigns, beauty and skincare, tea and travel, wellbeing | Light, dark |
| **Lantern** | Garland-strung night sky, ribbed lantern panels with gold caps, inner-glow lantern avatars, tasselled badges, a cord-of-lanterns divider, a swaying spinner | Festivals and new year, restaurants, night markets, celebrations | Dark only |
| **Murano** | Millefiori-cane avatars, filigree-rod card edges, blown-swirl fills, glossy cased-glass buttons, twisted latticino dividers, aventurine-fleck progress | Glass and jewellery, Italian food and wine, boutique hotels, luxury gifts | Light, dark |
| **Candle** | A warm halo in a dim room, wax-pillar cards with drips, flame avatars with glow, flickering hover warmth, smoke-thin dividers, a burning-wick progress bar | Candles and home fragrance, spas, restaurants, quiet evening apps | Dark only |
| **Granny** | Granny-square avatars in coloured rounds, joined-square cards with a chunky border, clustered-stitch fills, shell-stitch edging dividers, yarn-textured buttons | Craft and hobby shops, home and family, cosy lifestyle brands | Light only |
| **Tie-Dye** | Spiral-burst avatars, corner colour-bleed cards, crinkle-folded fills, colour-wash hovers, fuzzy rainbow dividers, unwinding spiral progress | Festivals and music, kids' clubs, summer camps, laid-back apparel | Light, dark |
| **Ikat** | Feathered blurry-edged diamonds on card bands, soft arrowhead fills, feathered lozenge avatars, smudged stepped-chevron dividers, warp-textured buttons | Textiles and interiors, artisan marketplaces, travel, fashion | Light, dark |
| **Paisley** | Curled teardrop boteh avatars, bandana teardrop-and-dot borders, scattered drop fills, tilted-teardrop chain dividers, swirling script headings | Boho fashion, festivals and music, home textiles, craft markets | Light, dark |
| **Pinstripe** | Chalk-pinstripe navy page, notched-lapel card corners with pocket squares, herringbone lining fills, enamel cufflink avatars, horn buttons | Law and finance, menswear and tailoring, members' clubs, premium services | Light, dark |
| **Sneaker** | Chunky two-tone midsole bases with air windows, perforated leather fills, eyelet avatars, outsole-ridge buttons, aglet-tipped lace dividers | Streetwear drops, sports retail, resale marketplaces, youth brands | Light, dark |
| **Surf** | Resin-tinted board cards with a wooden stringer, bumpy wax fills, fin and leash-plug avatars, curling wave-lip dividers, building-wave progress | Surf and beach shops, coastal travel, swimwear, outdoor events | Light, dark |
| **Lucha** | Wrestling-mask avatars, three-rope ring frames with turnbuckle corners, two-ink poster halftone fills, slam-down buttons, belt-plate badges | Events and entertainment, sports bars, games, street food | Light only |
| **Darts** | Mini dartboard avatars, framed chalkboard scoreboard cards, sisal board fills, numbered segment-plate badges, oche-line dividers, chalk-tick countdown progress | Pubs and bars, sports leagues, scoring apps, game nights | Light, dark |
| **Cue** | Padded-rail table cards with diamond sights, napped cloth fills with chalk smudges, numbered solid and stripe ball avatars, cue-wood buttons, rack-filling progress | Bars and pool halls, sports leagues, social games, nightlife | Light, dark |
| **Tennis** | Mown-lawn stripes, white tramline card markings, net-mesh fills, felt-ball avatars with curving seams, grip-wrapped buttons, net-tape dividers | Clubs and tournaments, sports apps, summer events, sportswear | Light, dark |
| **Dugout** | Red double-stitched baseball avatars, scorecard cards with a seam across the corner, clay infield fills with chalk lines, red stitch-chain dividers, base-rounding progress | Sports leagues, ballpark food, fan merchandise, community teams | Light only |
| **Pitlane** | Chequered flag card strips, tyre-tread fills, glowing start-light avatars, chamfered pit-board buttons, red and white kerb dividers, sector-coloured lap progress | Motorsport and cars, gaming, energy drinks, fast delivery | Light, dark |
| **Boulder** | Bolt-hole plywood wall, chunky coloured holds on card corners, chalk-handprint fills, grade-coloured hold avatars, taped grade badges, route-tape dividers | Climbing gyms, fitness and outdoor brands, community sports | Light only |
| **Campfire** | Pine-silhouette forest night with drifting embers, firelit tent-canvas cards, plaid blanket fills, merrow-edged patch avatars, glowing ember hovers | Camps and outdoor education, scouting, festivals, adventure brands | Dark only |
| **Merit** | Merrow-edged embroidered roundel avatars, buttoned pocket-flap cards, twill sash fills dotted with badges, stitched tape buttons, badge-by-badge progress | Clubs and youth programmes, courses, achievement apps, community groups | Light, dark |
| **Jetset** | Two-colour livery swooshes along card bottoms, quilted seat-back fills, porthole-window avatars, tail-fin buttons, cabin-window dividers, arcing flight-path progress | Travel booking, hospitality, retro events, lifestyle brands | Light, dark |
| **Rarity** | Thick-framed game cards with title bars and corner stat boxes, watermark rules-text fills, elemental cost-gem avatars, rarity-symbol badges, bevelled title-plate buttons | Games and tabletop, collectibles, fantasy fiction, fan communities | Light, dark |
| **Pocket** | Four-shade green LCD palette, grey-bezel screen cards with a battery lamp, pixel-grid fills, sprite-face avatars, rubbery A and B buttons, segmented health-bar progress | Retro games, indie game studios, toys, playful dashboards | Light only |
| **Typebar** | Round glass keys in chrome rings that press deep, platen-paper cards with a guide scale, onion-skin fills, two-tone ribbon badges, carriage-slide progress | Writers and journals, newsletters, editorial tools, literary events | Light only |
| **Eye Chart** | Letter-chart heading steps with a red target line, row-numbered chart boards, astigmatism-fan fills, metal-rim trial-lens avatars, duochrome dividers | Opticians and eyewear, healthcare, accessibility tools, clinics | Light, dark |
| **Insecta** | Glass-topped mahogany specimen drawers with brass label holders, pin-pocked cork-lining fills, pinned iridescent beetle avatars, tiny specimen-label badges | Natural history, science communication, collectors, nature education | Light only |
| **Starchart** | Star field with a coordinate grid, degree-ticked chart plates, dotted constellation fills, magnitude-star avatars with spikes, dotted-ecliptic dividers | Astronomy and science, meditation and sleep, horoscopes, night brands | Dark only |
| **Koi** | Slow ripples on jade water, notched lily-pad cards, rippled fills with passing fish shadows, kohaku and ogon koi avatars, ripple-ring presses | Gardens and wellness, Japanese food and culture, meditation apps | Light, dark |
| **Aviary** | Speckled robin's-egg and quail-egg avatars, field-guide plates with feather-barred edges, partridge-barring fills, leg-ring badges, quill dividers, nest-filling progress | Birdwatching and nature apps, farm shops, stationery, children's books | Light, dark |
| **Dairy** | Milk-bottle cards with foil caps, cow-spot hide fills, crimped foil-cap avatars, cream-top buttons, a picket of bottles as dividers, milk-glass progress | Dairies and farm shops, ice-cream and breakfast, grocery delivery | Light only |
| **Bakery** | Crimped paper-bag cards, flour-dusted linen fills, scored sourdough-loaf avatars, crusty baked-rim buttons, twine price-tag badges, baguette-score dividers | Bakeries and cafés, food markets, recipe sites, neighbourhood shops | Light, dark |
| **Crema** | Latte-art heart cup avatars, coffee-ring stains on cards, tiger-striped crema fills, dark-roast buttons with a crema lip, bean-row dividers, blonde-to-dark shot progress | Coffee shops and roasters, café apps, breakfast brands, co-working | Light, dark |
| **Cellar** | Candlelit brick-vault page, deckle-edged engraved label cards, iron-hooped stave fills, stamped cork avatars, claret foil-capsule buttons, rosé-to-red progress | Wineries and wine shops, sommeliers and tastings, fine dining, gifting | Dark only |
| **Taproom** | Pint-glass cards with foam heads, welded-ring keg-steel fills, crimped bottle-cap avatars, tall tap-handle buttons, ABV tags, amber-to-foam progress | Breweries and bars, beer festivals, menus and delivery, food halls | Light, dark |
| **Nutrition** | Heavy-framed facts panels with thick and thin rules, plain carton fills, serving-size roundel avatars, flush-right percentage badges, daily-value progress | Food and health apps, nutrition tracking, grocery and meal kits | Light only |
| **Scoop** | Melting-scoop drips over card tops, waffle-cone grid fills, glossy flavour-scoop avatars, sprinkle-topped buttons, rainbow-sprinkle dividers | Ice-cream and dessert shops, kids' brands, summer campaigns | Light only |
| **Spice** | Burlap-sack cards with heaped spice cones, coarse burlap fills, ground-spice mound avatars, polished brass-scoop buttons, chalked price badges, whole-spice dividers | Food and grocery, Indian and Middle Eastern restaurants, recipe apps | Light, dark |
| **Boba** | Sealed-cup cards with tapioca pearls settled at the bottom, milk-tea jelly fills, straw-through-seal avatars, chewy buttons, sweetness chips, pearl-row dividers | Bubble-tea and dessert shops, ordering apps, student brands | Light only |
| **Dancheong** | Painted eave bands with lotus rosettes on card tops, rosette-pattern fills, five-colour lotus medallion avatars, graded colour-band dividers, cinnabar buttons with malachite edges | Culture and heritage, Korean food and travel, museums, festivals | Light, dark |
| **Bojagi** | Translucent pieced-ramie cards with gekki seams, overlapping sheer-patch fills, small pieced-square avatars, wrapping-knot buttons, double-stitched seam dividers | Craft and textiles, gift wrap and stationery, Korean culture, calm editorial | Light only |
| **Kranok** | Black-lacquer page, gilded kranok-flame card frames curling at the corners, gold-leaf pattern fills, gilded lotus-bud avatars, flame-tip gold buttons, kranok-chain dividers | Thai food and culture, spas and hotels, heritage and festivals | Dark only |
| **Matryoshka** | Headscarf-framed doll-face avatars, rounded doll-shouldered cards with floral apron panels, berry-and-leaf fills on black, lacquer-red buttons, nested outline badges | Toys and gifts, folk craft, children's books, festive retail | Light only |
| **Stela** | Recessed limestone slabs with stepped-fret borders, glyph-block grid fills, jade-inlaid cartouche avatars, chiselled inset buttons, bar-and-dot numeral badges | Museums and archaeology, travel and culture, history education | Light only |
| **Saucer** | Domed flying-saucer avatars with rings of lights, lobby cards with tractor beams, green nebula fills, ray-gun chrome buttons, wavy energy-beam dividers, a spinning saucer | Sci-fi games and film nights, novelty food and drink, playful tech | Dark only |
| **Theorem** | Theorem cards with run-in labels and hollow QED squares, left-ruled proof blocks, italic-initial avatars, parenthesised equation-number badges, number-line progress | Research and academia, technical docs, maths education, publishing | Light, dark |
| **Stomp** | Hammertone stompbox cards with corner screws and side jacks, hook-and-loop fills, chicken-head knob avatars, clicky chrome footswitch buttons, glowing LED badges | Music gear and studios, audio apps, gig listings, product pages | Light, dark |
| **Piano** | Black-lacquer cards with a reflective highlight, felt-rail fills, ivory-and-ebony key progress, key-press buttons with a soft landing, gilt fallboard dividers | Music schools and concerts, recitals and venues, luxury retail | Light, dark |
| **Bebop** | Tall stacked condensed headings, sleeve cards with off-square colour blocks behind, duotone halftone fills, off-centre tinted circle avatars, thick-and-thin spot-colour rules | Music and venues, editorial and culture, cocktail bars, portfolios | Light only |
| **Lo-Fi** | Dusk window glow with film grain, faded soft-edged cards, rain-streaked window fills, sticker-portrait avatars, pillowy buttons, hand-drawn wavy dividers, a steaming-mug spinner | Study and focus apps, music streams, journaling, chill communities | Dark only |
| **Verdigris** | Copper panels with verdigris creeping in from the edges, mottled patina fills, green-crusted cast medallion avatars, copper buttons, finialled cast-iron rail dividers | Architecture and heritage, distilleries, botanical gardens, craft makers | Light, dark |
| **Corten** | Rust-bloomed corten plates with drip streaks, laser-cut perforated fills, rusted disc avatars, welded-seam buttons, plasma-cut tags, weld-bead dividers | Architecture and landscaping, outdoor brands, urban regeneration | Light only |
| **License** | Embossed aluminium plate cards with bolt holes and slogan strips, reflective sheeting fills, punched registration-sticker avatars, embossed-letter buttons | Automotive and parking, road trips and travel, transport services | Light only |
| **Barber** | Turning red-white-and-blue pole stripes, chrome-bevelled mirror cards, checkerboard floor fills, shaving-brush avatars, stitched strop buttons | Barbers and grooming, men's products, salons, neighbourhood services | Light, dark |
| **Carpet** | Black carpet strewn with neon planets and squiggles, glowing magenta-edged panels, dense pattern fills, ringed-planet avatars, blacklit buttons, electric zigzag dividers | Arcades and bowling, cinemas and family fun, game launches, 90s nostalgia | Dark only |
| **Locker** | Painted steel locker-door cards with vent slats and number plates, perforated mesh fills, combination-dial avatars, lift-latch buttons, stencilled tags, louvre dividers | Schools and education, sports and gyms, storage, youth programmes | Light, dark |
| **Interoffice** | Manila routing-envelope cards with crossed-out name grids and string ties, punched-hole fills, tie-button avatars, rubber-stamp buttons, routing-line dividers | Internal tools and HR, workflow and approvals, admin dashboards | Light only |
| **Tear-Off** | Ring-bound day-page cards with torn stubs, huge date-numeral headings, month-grid fills with tinted weekends, weekday roundel avatars, perforated-edge buttons | Planning and scheduling, booking and events, habit trackers, reminders | Light only |
| **Seeds** | Pointed-flap seed-envelope cards with ribbon names and planting charts, planting-month bar fills, seed-head avatars, twine-tied buttons, seeds-at-spacing dividers | Garden centres and allotments, farm-to-table, sustainability, seasonal guides | Light, dark |
| **Cubist** | Overlapping angular shaded planes on cards, tilted-triangle still-life fills, split offset portrait avatars, faceted button corners, jagged line dividers | Galleries and art schools, architecture, editorial, thoughtful brands | Light only |
| **Pointil** | Fills built from dots of pure colour, stippled card halos thinning to the centre, sunlit-grass dot fields, stippled disc avatars, shimmering dot hovers | Galleries and art education, creative studios, summer events | Light only |
| **Colorfield** | Canvases of two soft-edged stacked colour rectangles glowing at the seams, single deep-wash fills, stacked-block avatars, feather-edged matte buttons, blurred band dividers | Galleries and museums, meditation and wellness, premium editorial | Light, dark |
| **Ditto** | Soft fuzzy violet ink everywhere, cranked-worksheet cards fading where the master ran dry, ghost-copy fills, smudged stamp avatars, doubled offset outlines | Teachers and classrooms, worksheets and quizzes, school clubs, newsletters | Light only |
| **DOS** | Deep blue text screen, double-line box windows with black block shadows, light-shade fills, character-cell avatars, bracketed hotkey buttons, reversed cyan tab bars | Developer tools, retro computing, installers and setup flows, admin panels | Dark only |
| **Reactor** | Mint-green console panels with engraved labels, backlit annunciator-tile fills, chrome-bezel indicator-lamp avatars, guarded square push-buttons, red-zone bar meters | Monitoring dashboards, infrastructure and energy, industrial software | Light only |
| **Bourse** | Dense amber-on-black data, panels with orange function-key strips, tight quote-cell grids, ticker chip avatars, up-green and down-red badges, session-range progress | Finance and trading, data-dense dashboards, crypto, analytics tools | Dark only |
| **Ballet** | Layered tulle cards with gathered hems, satin-sheen fills, ribbon-wrapped pointe-toe avatars, satin buttons, polished-barre dividers, a slow pirouette spinner | Dance schools and studios, performances and tickets, beauty, fashion | Light, dark |
| **Sauna** | Cedar-slat bench cards with vertical grain, hot-stone fills, glowing stone avatars, polished wood buttons, single-slat dividers, cool-to-ember progress | Spas and wellness, bathhouses and hotels, Nordic brands, relaxation apps | Light, dark |
| **Highway** | Green guide-sign cards with reflective borders and exit tabs, blacktop fills with lane lines, red-crowned route-shield avatars, mile-marker badges, dashed lane dividers | Maps and navigation, transport and logistics, road trips, wayfinding | Light only |
| **Jali** | Cusped-arch sandstone cards with pierced lattice bands, dappled lattice-light fills, pierced rosette avatars, marble buttons with inlaid borders, pierced-star dividers | Heritage and architecture, hotels and restaurants, culture and travel | Light, dark |
| **Kite** | Diamond-kite avatars with spars and ribbon tails, paper-sail cards trailing a tail of bows, breezy cloudy-sky fills, ripstop buttons, knotted wind-blown string dividers | Festivals and outdoor events, kids and families, seaside towns | Light only |
| **Pinwheel** | Four-bladed pinwheel avatars that spin on hover, corner pinwheels on striped sticks, folded-vane fills, folded-corner buttons, striped candy-stick dividers | Kids and families, fairs and fêtes, playful launches, birthday brands | Light only |
| **Bracelet** | Knotted chevron floss bands on cards, woven diagonal-knot fills, alphabet-bead avatars, pony-bead buttons, beaded-strand dividers, knot-by-knot progress | Teen and kids' brands, crafts and DIY, camps and clubs, social apps | Light only |
| **Spooky** | Purple night with a low moon, cobweb-cornered cards, candy-corn stripe fills, carved jack-o'-lantern avatars, wobbling ghost buttons, flapping-bat dividers | Seasonal campaigns, parties and events, costume shops, kids' games | Dark only |
| **Mardi** | Float-panel cards with swags of throw beads, harlequin diamond fills, feathered mask avatars, beaded glitter buttons, doubloon badges, bead-strand dividers | Festivals and parades, nightlife and events, party brands | Light, dark |
| **Evidence** | Evidence-bag cards with red tamper seals and write-on blocks, fingerprint-dust fills, yellow tent-marker avatars, perforated tear-strip buttons, scene-tape dividers | Legal and compliance tools, true crime, mystery games, audit apps | Light only |
| **Vault** | Brushed-steel vault panels ringed with locking bolts, safe-deposit box-door fills, spoked wheel-handle avatars, machined steel buttons, bolt-head dividers | Finance and security, password and storage apps, fintech | Dark only |
| **Lexicon** | Dictionary-page cards with guide words and column rules, etymology-box fills, thumb-index cut-out avatars, italic part-of-speech badges, swung-dash dividers | Reference and education, language learning, glossaries and docs, word games | Light, dark |
| **Directory** | Black ribbed-felt boards in brass frames, groove-lined fills, push-in letter-tile avatars, brass floor-number badges, empty-groove dividers | Office and building portals, events and venues, wayfinding, dashboards | Dark only |
| **Cheque** | Guilloché safety-paper cards with dotted amount boxes, security-tint fills, embossed rosette avatars, double-rule buttons, signature-line dividers | Banking and payments, invoices and payroll, legal documents, premium finance | Light, dark |
| **Coupon** | Clip-out coupon cards with dashed cut lines and scissors, halftone newsprint fills, starburst price-sticker avatars, chunky red buttons, dashed cut dividers | Retail and promotions, loyalty and rewards, local businesses, grocery deals | Light only |
| **Trunk** | Canvas trunk cards with leather straps and brass corner caps, striped lining fills, scalloped luggage-label avatars, stitched leather buttons, buckle-strap dividers | Travel and hospitality, luggage and leather goods, heritage brands, adventure blogs | Light only |
| **Hot Rod** | Black lacquer cards with flames licking up from the bottom, candy metalflake fills, whitewall-tyre avatars, glossy candy-red buttons, chrome-strip dividers | Car culture and garages, rockabilly and music events, bold merch, gaming | Dark only |
| **Aida** | Aida-grid page, hoop-framed cards with wooden rims, X-stitch fills, stitched-heart avatars, backstitched buttons, running-stitch dividers, square-by-square progress | Crafts and hobby shops, pattern stores, cosy lifestyle brands, pixel-art communities | Light only |
| **Forge** | Soot-black page with a coal glow, hammered iron-plate cards with corner rivets, coal-lit fills, glowing ingot avatars, steel buttons that flash hot, red-to-white-hot progress | Crafts and makers, game studios and fantasy, tools and hardware, product pages | Dark only |
| **Lavender** | Purple-row field fills, ribbon-tied linen sachet cards, sprig avatars in linen frames, soft dusty-violet buttons, bud-on-stem dividers | Wellness and beauty, candles and soaps, weddings, Provençal hospitality | Light, dark |
| **Fromage** | Cheese-wedge cards with rind bands and scooped holes, crinkled wax-paper fills, wax-sealed wheel avatars, red wax buttons, slate price-tag badges | Food shops and delis, wine bars, farm brands, recipe sites | Light only |
| **Butcher** | Pink butcher-paper cards tied with striped twine, subway-tile fills, meat-cut diagram avatars, cleaver-steel buttons, twisted-twine dividers | Restaurants and smokehouses, delis and grocers, food brands, local shops | Light only |
| **Fossil** | Limestone-slab cards with pressed ammonite spirals, sediment-band fills, coiled ammonite avatars, polished slate buttons, typed specimen-label badges | Museums and science education, natural history, geology brands, kids' learning | Light, dark |
| **Rococo** | Pastel boiserie panels in gilded scrolled frames with shell crests, garland fills, gold-mounted cameo avatars, powder-blue gilt-edged buttons, C-and-S scroll dividers | Luxury and fashion, patisseries and tea rooms, weddings, theatrical events | Light only |
| **Long Shadow** | Long 45-degree trailing shadows on cards, flat saturated tiles, icon-badge avatars with diagonal tails, stepped-shadow flat buttons, tailed rule dividers | Apps and startup landing pages, icon sets, education, friendly dashboards | Light, dark |
| **Narrowboat** | Bottle-green painted-panel cards with red and yellow border bands and corner roses, diamond paintwork fills, painted-rose avatars, lock-beam buttons, rope-fender dividers | Heritage and tourism, pubs and breweries, folk and craft brands, slow-travel blogs | Light only |
| **Scrimshaw** | Polished bone cards with etched corner hatching and incised borders, dense crosshatch fills, etched portrait-oval avatars, oiled black buttons, twisted-rope dividers | Maritime and heritage brands, tattoo studios, whisky and spirits, literary sites | Light only |
| **Specials** | Dusty slate page with eraser swirls, pine-framed board cards, ghosted half-erased fills, chalk-drawn cup avatars, coloured chalk buttons, squiggle dividers | Cafés and restaurants, menus and specials, farmers' markets, community sites | Dark only |
| **Slide Rule** | Celluloid rule cards with logarithmic graduations on both edges, pale yellow slide fills, cursor-window avatars with red hairlines, scale-label badges, ruler-edge dividers | Engineering and science tools, calculators, technical documentation, maker brands | Light, dark |
| **Till** | Brass housing cards with scroll borders and marble ledges, glass-window fills, chrome-rimmed round key avatars, deep-press key buttons, pop-up flag badges | Shops and point of sale, budgeting apps, vintage retail, coffee shops | Light only |
| **Manhole** | Cast-iron disc avatars with raised hex grips and painted inlays, relief-bordered iron cards, grip-stud fills, slightly proud painted buttons, utility-mark badges | City and civic services, tourism and local culture, utilities, playful maps | Light, dark |
| **Waffle** | Golden waffle-grid fills, grid-banded cards with melting butter pats, crisscross round avatars, glossy syrup buttons with drips, drizzle dividers | Breakfast spots and cafés, food delivery and recipes, playful brands, kids' apps | Light only |
| **Jelly** | Translucent jelly-mould cards with glossy streaks that wobble on hover, layered rainbow fills, shiny domed avatars, squishy jiggling buttons, fluted-edge dividers | Kids and parties, desserts and sweet shops, games, playful launches | Light only |
| **Sequin** | Midnight velvet cards with sequin bands, full sequin-scale fills, big glinting paillette avatars, champagne sheen buttons, sequin-strand dividers | Nightlife and events, fashion and beauty, awards and galas, New Year campaigns | Dark only |
| **Seersucker** | Puckered blue-and-white stripe fills, crisp white cards with a seersucker edge band, striped straw-boater avatars, tailored stitched buttons, bow-tie badges | Summer fashion, garden parties and weddings, prep brands, resorts | Light only |
| **Polka** | Big white-on-cherry dot fills, cream cards with scalloped petticoat frills, dotted avatars with bows, glossy cherry buttons, dot-line dividers | Vintage fashion, bakeries and diners, swing events, cheerful brands | Light only |
| **Regatta** | Cards flying strings of signal flags, sailcloth fills with outlined race numbers, flag-block avatars, banded navy buttons, pennant badges | Sailing clubs and events, marine brands, sport results, summer travel | Light only |
| **Zoetrope** | Drum-interior cards with viewing slots along the top, frame-strip fills, top-down slotted drum avatars, lacquered slot-ended buttons, a turning-drum spinner | Animation and film, museums and education, motion portfolios, storytelling | Dark only |
| **Shadowplay** | Amber backlit screen with a central hotspot, carved-frame screen cards, punched-lace silhouette fills, black profile avatars, lamp-edged shadow buttons | Storytelling and theatre, cultural festivals, children's books, atmospheric games | Light only |
| **Tatami** | Fine rush-weave page, mat cards edged with black heri borders, shoji-lattice fills, tufted cushion avatars, quiet lacquered-wood buttons | Wellness and meditation, Japanese hospitality, interiors, calm productivity | Light, dark |
| **Hanafuda** | Cream flower-card faces with black keylines and flat plant motifs, deep red card-back fills, full-moon avatars, flat ink-edged buttons, red poetry-ribbon badges | Games and play, Japanese food and culture, seasonal campaigns, illustration | Light only |
| **Nacre** | Pale shell cards with a drifting pink-to-green-to-blue sheen, abalone swirl fills, polished pearl avatars, silver-edged shell buttons, seed-pearl dividers | Jewellery and luxury, beauty and skincare, weddings, refined editorial | Light, dark |
| **Tortoise** | Glossy mottled tortoiseshell frames around cream panels, pure shell fills, horn-rim lens avatars, polished glassy shell buttons, amber cabochon badges | Eyewear and accessories, fashion and grooming, boutique hotels, classic editorial | Light, dark |
| **Hourglass** | Cards capped by turned wooden ends with brass side pillars, settled-sand fills, tiny hourglass avatars, bead-edged wood buttons, pinched-neck dividers | Productivity and focus timers, history and education, onboarding, editorial | Light, dark |

Every theme passes the contrast checks in `packages/core/src/tokens/contrast.ts` (4.5:1 for body text and primary button labels, 3:1 for large text and UI parts) in every mode it supports.
| **Raku** | Crackle-glazed bowl cards with smoky feet, copper-flash fills, tea-bowl avatars, burnished clay buttons, ash-drip dividers | Ceramic studios, craft marketplaces, slow living, mindful journaling | Light, dark |
| **Willow** | Plate cards with printed blue rims and fret borders, bird-scattered fills, scalloped side-plate avatars, backstamp badges, lattice dividers | Tea rooms and bakeries, heritage brands, antiques, recipe sites | Light, dark |
| **Pop-Up** | Cards that stand up on folded hinges, stepped scenery-flat fills, pull-tab buttons with arrows, volvelle avatars, paper-lever switches | Children's books and education, interactive stories, museums, playful onboarding | Light only |
| **Perler** | Pegboard-stud cards, ironed bead-mosaic fills with tiny holes, giant-bead avatars, fused-bead buttons, bead-by-bead progress | Kids' crafts, pixel-art communities, hobby shops, game fan sites | Light only |
| **Shibori** | Cloth cards with clamped resist grids, arashi diagonal streak fills, spider-web burst avatars, feathered vat-indigo buttons, bound-thread dot dividers | Textile and fashion labels, slow craft, wellness studios, portfolios | Light, dark |
| **Suzani** | Cotton panels with chain-stitched vine borders, sun-rosette fills, pomegranate medallion avatars, floss-couched buttons, chain-stitch dividers | Artisan homeware, textile stores, cultural festivals, hospitality | Light, dark |
| **Mola** | Cards with concentric cut channels in red, black and orange, offset-band fills, ringed avatars, channel-cut buttons, zigzag slit dividers | Craft markets, cultural centres, bold kids' brands, festivals | Light only |
| **Tapa** | Bark-fibre page, stamped triangle-border cards, rust-and-black grid fills, star-in-circle avatars, serrated triangle dividers | Pacific arts and culture, eco brands, galleries, earthy products | Light, dark |
| **Pysanky** | Dyed-shell cards split by white wax lines, oxblood motif fills, banded egg avatars, glossy black buttons with wax hairlines, eternity-wave dividers | Spring festivals, craft workshops, folk art shops, cultural education | Light, dark |
| **Rosemaling** | Painted panels with corner C-scrolls, blue-green fills with single-stroke flowers, dashed-rim plate avatars, enamel buttons with highlight strokes, teardrop dividers | Nordic heritage, folk crafts, bakeries, seasonal home decor | Light, dark |
| **Houndstooth** | Piped white cards with a houndstooth band, woven-check fills behind labels, covered-button avatars, satin-black buttons, check-selvedge dividers | Fashion and menswear, editorial, premium retail, agencies | Light, dark |
| **Tweed** | Heathered herringbone page, tweed cards with suede corner patches, flecked twill fills, horn-button avatars, oiled leather buttons, stitched welt dividers | Heritage clothing, country hotels, whisky and bookshops | Light, dark |
| **Drive-In** | Dusk-sky page with pin stars, glowing outdoor-screen cards, intermission-slide fills, speaker-grille avatars, snack-sign buttons, parking-stall dividers | Film events and cinemas, nostalgic food brands, summer festivals | Dark only |
| **Bodega** | Cards under striped awning valances, poster-board fills with hand-lettered prices, now-serving avatars, lit sign buttons, shelf-edge dividers | Neighbourhood shops, food delivery, city guides, street brands | Light only |
| **Lighthouse** | Lantern-room cards under iron gallery rails, red-and-white tower-band fills, Fresnel-lens avatars, signal-red buttons, sweeping-beam spinner | Coastal tourism, safety and monitoring, marine charities, status pages | Light, dark |
| **Pump** | Pump-body cards topped with glass globes, oil-can tin fills, porcelain-sign avatars, chrome-rimmed enamel buttons, gallon-counter progress | Garages and automotive, roadside diners, retro merch, travel | Light only |
| **Rink** | Ice page with skate scratches, cards in yellow dasher boards and glass, faceoff-circle fills, puck avatars, jersey-number buttons, red-and-blue-line dividers | Sports leagues and clubs, fantasy apps, live scores, winter events | Light, dark |
| **Putt** | Astroturf page, putting-hole cards with rounded red bumpers, fairway fills with cup and flag, dimpled-ball avatars, plywood buttons, dotted putt-path dividers | Family entertainment, casual games, party booking, summer camps | Light only |
| **Carousel** | Cards hung from gold-scalloped rounding boards with lamps, gilt-framed mirror fills, jewelled shield avatars, barley-twist buttons, valance dividers | Funfairs and parks, kids' entertainment, vintage events, confectionery | Light, dark |
| **Florist** | Tissue-wrapped bouquet cards tied with satin ribbon, kraft fills with petal confetti, petal-rosette avatars, swing-tag badges, trailing-stem dividers | Florists and gifting, weddings and events, beauty brands, greetings | Light, dark |
| **Celadon** | Glazed vessel cards with pooled-glaze edges, crackle under jade-wash fills, inlaid-ring avatars, glossy jade buttons, incised-line dividers | Tea and wellness, museums and galleries, skincare, quiet editorial | Light, dark |
| **Diesel** | Bevelled gunmetal plates with warning-stripe edges, searchlight-beam poster fills, pressure-gauge avatars, oxblood throttle buttons, weld-seam dividers | Games and fiction, industrial products, motorsport, bold events | Dark only |
| **Shaker** | Maple page, peg-rail cards with turned pegs, flat milk-paint fills, oval bentwood-box avatars, unornamented buttons, peg-rail dividers | Furniture makers, minimalist homeware, productivity, calm education | Light, dark |
| **Craftsman** | Quarter-sawn oak cards with corbels and tenon pegs, hammered-copper fills, glowing mica-shade avatars, fumed-oak buttons, ginkgo badges | Architecture and interiors, woodworking, bookbinders, product pages | Light, dark |
| **Keycap** | Aluminium-case cards with gasket lines, keycap colourway fills, dished sculpted keycap buttons that sink on press, switch-stem avatars, key-row dividers | Developer tools, hardware shops, productivity, keyboard communities | Light, dark |
| **Phono** | Mahogany-cabinet cards with brass escutcheons and stringing, radial brass-horn fills, shellac-disc avatars, engraved brass buttons, record spinner | Music and audio, antiques, bars and hospitality, podcasts | Light, dark |
| **Wireless** | Cathedral-arch walnut cabinet cards, speaker-cloth fills behind fretwork, glowing tuning-dial avatars, Bakelite knob buttons, frequency-scale dividers | Podcasts and audio, broadcast nostalgia, history education, cosy apps | Light, dark |
| **Pullman** | Mahogany compartment cards under brass luggage racks, fan-marquetry fills, frosted lamp-shade avatars, punched-ticket badges, rail-and-sleeper dividers | Travel and hospitality, fine dining, luxury tourism, invitations | Light, dark |
| **Velo** | Cards with rainbow jersey chest bands, sawtooth stage-profile fills, spoked-wheel avatars, slanted race-number buttons, polka-dot climber badges | Fitness and training, cycling clubs, race events, outdoor gear | Light, dark |
| **Mod** | Two-tone cards with a target roundel in the corner, slanted tangerine-and-teal fills, target avatars, chrome-edged scooter pills, lapel-pin badges | Music venues and records, fashion boutiques, barbershops, posters | Light, dark |
| **Matcha** | Chawan-bowl cards rimmed with jade foam, whisked-matcha fills with fine bubbles, chasen-tine avatars, powdery tea-green buttons, whisk-trail dividers | Cafes and tea shops, wellness apps, Japanese cuisine, clean beauty | Light, dark |
| **Absinthe** | Café-wall page with green louche haze, whiplash-bordered poster cards with gilt rules, clouding swirl fills, reservoir-glass avatars, gold-edged emerald buttons | Cocktail bars, nightlife and events, art galleries, theatrical brands | Dark only |
| **Cereal** | Box-front cards with prize starbursts, milk-splash fills with floating loops, glossy loop avatars, chunky white-outlined buttons, scattered-loop dividers | Kids' products, food brands, playful marketing, morning-routine apps | Light only |
| **Sardine** | Tin cards with rolled rims and a ring-pull corner, wave-and-scale sleeve fills, stamped tin-end avatars, glossy printed buttons, fish-scale dividers | Delis and food shops, seaside restaurants, packaging, travel guides | Light, dark |
| **Parfum** | Faceted crystal-flacon cards with bevel light, tinted glass fills with a liquid line, netted atomiser avatars, glassy stopper buttons, silk-cord dividers | Beauty and fragrance, luxury retail, gifting, boutique hotels | Light, dark |
| **Nib** | Deckle-edged writing-paper cards with ink-blot seals, blotting-paper fills with ghost lines, nib avatars, shining ink buttons, tapering pen-stroke dividers | Writing apps, journals and newsletters, stationery, personal blogs | Light, dark |
| **Backgammon** | Inlaid board cards with long triangle points and a wooden rail, felt point-pattern fills, stacked checker avatars, brass-hinged wood buttons, doubling-cube badges | Board-game cafes, strategy games, clubs, leisure brands | Light, dark |
| **Marbles** | Cards in chalk playground rings, scattered cat's-eye fills, glossy twisted-vane avatars, highlighted shooter pills, tiny-marble dividers | Children's games, casual mobile apps, toy shops, nostalgic brands | Light only |
| **Foliage** | Cards tucked under a fallen leaf, green-to-russet-to-gold fills, leaf medallion avatars, glowing maple buttons, turning-colour progress, tumbling-leaf dividers | Seasonal campaigns, outdoor tourism, cosy cafes, harvest events | Light, dark |
| **Boardwalk** | Planked page, striped beach-hut cards with pitched roofs, taffy-twist stripe fills, life-ring avatars, hut-door buttons with white trim, deck-gap dividers | Seaside tourism, summer events, snack brands, holiday rentals | Light only |
| **Jungle** | Filtered canopy page, cards framed by corner leaves, layered understorey-green fills, split monstera avatars, glossy veined leaf buttons, hanging-vine dividers | Eco tourism, plant shops, nature charities, adventurous brands | Light, dark |
| **Bayou** | Night-water page with fireflies, cards under hanging moss, rippling amber-and-teal reflection fills, glowing jar-lantern avatars, pulsing firefly buttons | Music and storytelling, southern hospitality, night markets, games | Dark only |
| **Eclipse** | Indigo totality page, black-disc cards with pearly corona glow, diamond-ring flash fills, partial-eclipse avatars, haloed corona buttons, eclipse-sequence dividers | Astronomy and science, launch events, premium dark products, meditation | Dark only |
| **Nebula** | Drifting magenta-and-teal gas clouds, dark-glass cards with dust pillars, rose-and-cyan nursery fills, diffraction-spike protostar avatars, plasma buttons | Space and science education, games, music artists, portfolios | Dark only |
| **Helix** | Cards with a twisting double helix and coloured rungs down the edge, glowing gel-lane fills, nucleated-cell avatars, lab-teal buttons, sine-strand dividers | Biotech and health, research labs, science education, data tools | Light, dark |
| **Snare** | Coated-drumhead cards in chrome hoops with tension lugs, sparkle-wrap fills, lathe-ringed cymbal avatars, chrome rim-shot buttons, lug-row dividers | Music schools and gear shops, bands and venues, rhythm games | Light, dark |
| **Accordion** | Pleated bellows cards with metal corner guards, swirled mother-of-pearl fills, pearl bass-button avatars, ivory key buttons, register-switch slider, pleat dividers | Folk music and dance, bistros, cultural festivals, community events | Light, dark |
| **Steelpan** | Pan-bowl cards with hammered note fields in a ring, chrome caustic fills, note-dome avatars, carnival buttons that ripple when struck, sound-ripple dividers | Music education, Caribbean food and events, summer festivals | Light, dark |
| **Gamelan** | Carved red-lacquer frames with gold tendrils, hammered bronze fills, gong-kettle avatars with raised bosses, saron-key buttons, gong-boss dividers | Music and culture, heritage tourism, sound and meditation apps, crafts | Light, dark |
| **Storybook** | Book-page cards with twining vine borders, dusky forest illustration fills, round character vignettes, forked ribbon-bookmark buttons, curling vine dividers | Children's publishing, bedtime and reading apps, libraries, family brands | Light, dark |
| **Legal Pad** | Canary ruled page, torn-sheet cards with perforated tops and red double margins, cardboard-backing fills, paperclip avatars, ballpoint buttons, ruled dividers | Note-taking and tasks, legal and consulting, meeting tools, drafts | Light only |
| **Globe** | Cards under brass meridian arcs with degree ticks, graticuled parchment-ocean fills, tiny globe avatars, polished brass buttons, cartouche badges, degree-scale dividers | Travel and geography, education, international business, libraries | Light, dark |
| **VFD** | Smoked-glass page with filament grid, display-window cards with ghost segments, frosted phosphor fills, segment-ring avatars, lit label buttons, segmented level meters | Audio gear and hi-fi, dashboards, retro tech brands, music apps | Dark only |
| **LED** | Black housings with unlit dot grids, lit red-orange matrix fills, dot-cluster avatars, dotted pixel headings, haloed panel buttons, glowing-dot dividers | Transport and timetables, live events, retail signage, status dashboards | Dark only |
| **Microfiche** | Dim reading-room page, glowing reader-screen cards with vignettes, blue film fills of tiny page grids, magnifier avatars, crisp reader keys, notch dividers | Archives and research, libraries, genealogy, document search | Dark only |
| **Anaglyph** | Headings and borders doubled in offset red and cyan, doubled-shadow cards, shifted dot-screen fills, 3D-glasses avatars, buttons that split on press | Entertainment and film, comics and games, launches, youth brands | Light only |
| **Block Print** | Cotton cards with slightly misregistered stamped borders, all-over buta fills, carved stamp-face avatars, unevenly inked buttons, printed trellis dividers | Textile and fashion labels, home decor, artisan marketplaces, slow craft | Light, dark |
| **Alebrije** | Painted cards with dotted clashing stripes, spot-zigzag-teardrop fills, painted creature-eye avatars, glossy enamel buttons with dotted rims, colour-dot dividers | Art and craft markets, festivals, children's creativity, bold brands | Light only |
| **Ankara** | Cloth-bolt cards with printed selvedges, bold concentric circle and leaf fills, bullseye avatars, glossy crackled wax buttons, selvedge-band dividers | Fashion and tailoring, cultural events, creative agencies, lifestyle brands | Light, dark |
| **Ndebele** | Whitewashed cards framed by thick black stepped outlines, flat colour-block fills split by black bands, stepped-diamond avatars, heavily outlined buttons | Galleries and cultural centres, architecture, education, design studios | Light only |
| **Alpine** | Cards under carved eaves with scalloped gingerbread trim, red-and-white check fills, edelweiss avatars, shutter-green buttons, fir-silhouette dividers | Mountain tourism, ski and hiking, dairy and bakery brands, winter events | Light, dark |
| **Cuneiform** | Rounded clay-tablet cards with wedge-marked borders, lapis-brick fills with ziggurat steps, cylinder-seal avatars, terracotta buttons, pressed-wedge dividers | Museums and history education, archaeology, scholarly publishing, puzzles | Light, dark |
| **Mesa** | Sunset-banded page, rounded adobe cards with viga beam ends, mesa-at-dusk fills, turquoise cabochon avatars, terracotta adobe buttons, stepped-mesa dividers | Travel and hospitality, outdoor brands, artisan goods, road-trip guides | Light, dark |
| **Promenade** | Black-and-white wave-paving page, white kiosk cards with striped canopy edges, sharp wave-mosaic fills, palm medallion avatars, beach-umbrella buttons | Beach cities and tourism, running and fitness, festivals, lifestyle brands | Light, dark |
| **Highlighter** | Paper page with a red margin rule, cards with sticky index tabs, broad fluoro-swipe fills, pen-cap avatars, chisel-stroke buttons, highlighter-dash dividers | Study tools, note-taking, edtech, productivity | Light only |
| **Birthday** | Sprinkle-scattered page, frosted cake-layer cards with a piped scallop, sponge-and-jam slice fills, candle avatars, glossy frosting buttons, bunting dividers | Party planning, gifting, kids' events, bakeries | Light, dark |
| **Lichen** | Speckled granite page, cards with a creeping lichen rosette in one corner, mottled sage-mustard-rust colony fills, pale-rimmed thallus avatars, dotted crust dividers | Nature reserves, ecology research, slow-living brands, outdoor journals | Light, dark |
| **Sunflower** | Summer-sky page, cards with a ring of golden petals in a corner, spiralling seed-head fills, small sunflower avatars, petal-gold buttons, flower-on-stem dividers | Farms and markets, summer festivals, wellbeing, optimistic brands | Light only |
| **Flamingo** | Pool-ripple page, postcard cards with a pink deco border, palm-shade-on-stucco fills, glossy plastic flamingo avatars, candy-pink white-rimmed buttons, feather dividers | Resorts and motels, summer campaigns, beachwear, retro lifestyle | Light, dark |
| **Timber** | Sawdust page, stacked-board cards with end-grain rings at one side, planed-pine grain fills, log-end avatars, stencil-grade buttons, saw-tooth dividers | Construction and carpentry, outdoor gear, furniture makers, building supply | Light, dark |
| **Candyfloss** | Drifting spun-sugar page, fluffy cloud cards with a soft blurred halo, pink-to-blue swirl fills, puff-on-a-stick avatars, pillowy pastel buttons, floss-wisp dividers | Sweet shops, fairs and festivals, kids' brands, soft lifestyle apps | Light only |
| **Allsorts** | Layered-sweet cards with pink, yellow and liquorice stripes down one side, fondant sandwich fills, coconut-wheel avatars, glossy fondant blocks, layer-cake dividers | Confectioners, playful retail, packaging, quirky brands | Light only |
| **Hot Sauce** | Bottle-label cards with a scalloped wax-dip top, fiery gradient sauce fills with seed flecks, chilli avatars, red-hot glossy buttons, heat-flag badges, tiny chilli dividers | Food and drink brands, street food, spicy launches, recipe apps | Light, dark |
| **Biscuit** | Crinkled doily page, stamped shortbread cards with docker holes, custard-cream band fills, speckled digestive avatars, glazed golden buttons, docker-hole dividers | Bakeries and tearooms, comfort food, recipe sites, cosy apps | Light, dark |
| **Court** | Polished maple-board page, cards with a painted three-point arc, key-and-circle fills, pebbled basketball avatars, court-line buttons, half-court dividers | Sports leagues, fitness apps, sneaker brands, team tools | Light, dark |
| **Gridiron** | Turf page with yard lines and hash marks, scoreboard cards with a bright top rule, team-colour end-zone fills, laced pigskin avatars, team-block buttons, hash-mark dividers | Sports media, fantasy leagues, college athletics, stadium apps | Light, dark |
| **Ping Pong** | Matte blue table page with a centre line, cards with the white table edge, net-across-the-middle fills, seamed celluloid ball avatars, red and black rubber buttons, bounce-trail dividers | Recreation and clubs, office culture, casual games, sports booking | Light, dark |
| **Music Box** | Lacquered box cards with a velvet-lined lid edge, pinned-cylinder-and-comb fills, wind-up key avatars, polished brass buttons, comb-tooth dividers | Gift shops, children's sleep apps, heirloom brands, music education | Light, dark |
| **Piñata** | Cards wrapped in rainbow tissue fringe along the bottom, fully fringed hot-pink fills, star piñata avatars, crepe-bright buttons, candy-wrapper badges, ruffled fringe dividers | Party supplies, kids' entertainment, Latin food brands, festive campaigns | Light only |
| **Tapestry** | Millefleur page of tiny woven flowers, cards with a red-and-gold woven border, woad-blue diaper fills, heraldic roundel avatars, madder-wool buttons, chevron-band dividers | Museums and heritage, fantasy games, historical fiction, craft guilds | Light, dark |
| **Aerobics** | Studio-mirror page with a hot gradient wash, sweatband-striped cards, magenta-to-blue leotard fills, neon sweatband avatars, slanted bold buttons, leg-warmer stripe dividers | Fitness studios, workout apps, retro events, energetic campaigns | Light, dark |
| **Barnstorm** | Open-sky page with drifting cloud puffs, fabric wing cards with stitched rib lines, towed sky-banner fills, painted roundel avatars, glossy enamel buttons, smoke-trail dividers | Aviation museums, air shows, travel brands, adventurous products | Light only |
| **Cel** | Light-table page with a field grid, acetate cels with peg holes along the top, flat painted fills with an inked outline, model-sheet avatars, thick-ink buttons, registration-bar dividers | Animation studios, cartoon brands, creative tools, kids' media | Light, dark |
| **Charcoal** | Toothy laid-paper page, cards with a thumb-blended smudge shadow, rich smudged-tone fills with a lifted highlight, charcoal-stick avatars, dusty matte buttons, gestural stroke dividers | Art schools, drawing apps, galleries, illustrators' portfolios | Light, dark |
| **Savon** | Pleated paper-wrap page, milled soap-bar cards with an embossed oval cartouche, marbled pastel fills, monogrammed guest-soap avatars, worn-smooth buttons, scalloped dividers | Bath and body, boutique hotels, spas, gift shops | Light only |
| **Gauge** | Matte panel page, dial-face cards in a chrome bezel with corner ticks, needle-to-redline fills, centre-pin gauge avatars, lit amber switches, calibrated tick dividers | Monitoring dashboards, automotive apps, industrial tools, audio gear | Dark only |
| **Regalia** | Purple-velvet page, ermine-edged cards with black tails, faceted ruby and sapphire fills, claw-set gem avatars, burnished gold buttons, filigree dividers | Luxury brands, heritage sites, ceremonial events, premium memberships | Dark only |
| **Dollhouse** | Miniature striped-wallpaper page, room cards with a gable and gingerbread trim, tiny floral wallpaper fills, portrait-miniature avatars, painted-shutter buttons, skirting-board dividers | Toy shops, kids' room design, hobby crafts, boutique brands | Light only |
| **Lifeguard** | Sun-bleached sand page, tower-plank cards with a red-and-yellow flag edge, rescue-red fills with a white cross, ring-buoy avatars, rescue-tube buttons, flag-pair dividers | Beach safety, swim schools, outdoor events, emergency information | Light, dark |
| **Anodize** | Brushed-silver page, machined cards with chamfered highlight edges, brushed anodised-colour fills, carabiner-gate avatars, glossy anodised buttons, machined-groove dividers | Climbing and outdoor gear, hardware, cycling brands, product design | Light, dark |
| **Resin** | Live-edge walnut cards with a wavy bark edge, glassy blue resin-river fills between wood edges, wood-inlay coaster avatars, cured-pour glossy buttons, meandering resin dividers | Furniture makers, interior design, maker marketplaces, premium craft | Light, dark |
| **Orrery** | Midnight-study page with engraved orbit rings, brass-framed plates with corner orbit arcs, planets-on-brass-track fills, enamel planet avatars, polished brass buttons, degree-scale dividers | Astronomy education, planetariums, clockmakers, curious brands | Dark only |
| **Marigold** | Sandstone page with a rangoli dot grid, cards hung from a marigold swag, concentric saffron rangoli fills, single-bloom avatars, temple-brass buttons, marigold-and-leaf string dividers | Festivals and weddings, Indian food and culture, events, spiritual brands | Light, dark |
| **Prairie** | Gold-horizon page under pale sky, calico-trimmed cards with a sprig print, waving tallgrass fills, wildflower avatars, faded-denim buttons, split-rail fence dividers | Farm stays, regional tourism, heritage crafts, country brands | Light only |
| **Slime** | Cards dripping glossy neon goo from the top edge, glittery slime-pool fills with a wet highlight, squishy blob avatars, jelly-soft buttons, wobbly drip dividers | Toy brands, kids' games, playful social apps, loud campaigns | Light, dark |
| **Boombox** | Moulded black-plastic page, cards with a perforated chrome speaker grille in one corner, cassette-window fills with two spools, speaker-cone avatars, piano-key transport buttons, lit VU-segment dividers | Music and radio, hip-hop culture, streetwear, nightlife | Dark only |
| **Bib** | Tyvek bib cards with safety-pin holes and a sponsor stripe, bold route-map fills, timing-chip avatars, start-line buttons, corral-letter badges, dashed course-line dividers | Running clubs, race registration, fitness tracking, charity events | Light, dark |
| **Rumpus** | Puzzle-mat floor page, soft foam-block cards with a jigsaw tab, bright primary mat-tile fills, soft ball avatars, squishy foam buttons, alphabet-tile badges, puzzle-teeth dividers | Nurseries and preschools, kids' apps, toy brands, family services | Light only |
| **Storyboard** | Pinned production-board page, thick-framed storyboard panels with a shot tab, grey marker-wash fills with a camera arrow, sketch thumbnail avatars, marker-stroke buttons, slate badges | Film and video production, creative agencies, pitch decks, planning tools | Light only |
| **Pastels** | Tinted Ingres-paper page with laid lines, cards with a powdery corner stroke, blended peach-lilac-mint fills, wrapped pastel-stick avatars, chalky matte buttons, broken-stroke dividers | Art supplies, gentle wellbeing apps, illustration portfolios, children's books | Light only |
| **String Art** | Dark stained-board page, cards with brass nail heads and thread fanning across a corner, curved woven-line fills, thread-circle avatars, bright thread buttons, zigzag thread dividers | Craft and maker communities, maths education, creative studios, hobby shops | Dark only |
| **Claw** | Glowing arcade-floor page, glass-cabinet cards with a chrome claw on the top rail, plush-prize-heap fills, capsule-toy avatars, domed arcade buttons, marquee-bulb dividers | Arcades and family entertainment, playful e-commerce, prize draws, casual games | Light, dark |
| **Paper Doll** | Activity-sheet page, outfit cards with fold-over tabs and a dotted cut line, gingham fabric fills, white-bordered cut-out avatars, glossy card-stock buttons, scissor-line dividers | Kids' activities, fashion play, craft brands, nostalgic gift shops | Light only |
| **Plush** | Soft fleece page, plush cards with inset running-stitch seams, fluffy honey-fur fills, button-eyed teddy avatars, pillowy stitched buttons, sewn-label badges, running-stitch dividers | Toy shops, baby brands, bedtime apps, cosy gift guides | Light only |
| **Treehouse** | Dappled canopy page, nailed-plank cards with a painted sign board, rope-ladder-into-leaves fills, knot-hole avatars, painted plank-end buttons, knotted-rope dividers | Kids' clubs and camps, outdoor play brands, adventure games, family activities | Light, dark |
| **Galley** | Long newsprint-slip page with column rules, proof-slip cards with a correction margin, typeset-and-struck fills, inked monogram avatars, red-pencil buttons, stet-and-caps badges, caret dividers | Publishers and editors, writing tools, journalism, review workflows | Light only |
| **Dig** | Surveyed site page with a string grid, finds-tray cards with a grid tag, soil-strata trench fills, potsherd avatars, trowel-steel buttons, context-number badges, ranging-pole dividers | Museums and heritage, history education, research projects, documentaries | Light, dark |
| **Carbon** | Deep twill-weave page under clear coat, moulded carbon cards with a sweeping gloss, exposed-weave fills with a racing stripe, wheel-hub avatars, motorsport-orange buttons, chequered dividers | Motorsport and cycling, performance products, gaming hardware, tech brands | Dark only |
| **Neoprene** | Rubbery neoprene cards joined with zigzag flatlock seams, black-and-teal colour-block fills, textured knee-pad avatars, thick stretchy buttons, heat-pressed badges, zigzag seam dividers | Surf and swim brands, watersports schools, outdoor retailers, travel | Light, dark |
| **Windbreaker** | Crinkly nylon page, colour-block jacket cards with a diagonal teal-purple-coral splice, zip-front fills with a chunky track, cord-lock avatars, glossy nylon buttons, zipper dividers | Streetwear and retro fashion, outdoor brands, festivals, playful apps | Light, dark |
| **Felt** | Fuzzy felt page, layered felt cards with a blanket stitch edge, appliqué hill-and-sun fills, cross-stitched felt avatars, thick fuzzy buttons, pinked-edge badges, floss dividers | Craft shops, kids' activities, handmade marketplaces, cosy community apps | Light only |
| **Topiary** | Raked-gravel page, cards framed by a clipped box hedge, geometric parterre-knot fills, potted topiary-ball avatars, deep box-green buttons, plant-label badges, clipped-cone dividers | Gardens and estates, landscape design, wedding venues, luxury hospitality | Light, dark |
| **Olive** | Sun-baked limestone page, cards with a silvery olive sprig in one corner, green-gold oil-in-glass fills, ripe olive avatars, deep olive buttons, harvest-tag badges, leafy branch dividers | Food and oil producers, Mediterranean restaurants, farm shops, wellness | Light, dark |
| **Valentine** | Foil-heart-scattered page, cards on a paper-lace doily edge, satin heart-box fills, candy conversation-heart avatars, glossy cherry buttons, sweet-message badges, linked-heart dividers | Gifting, florists and chocolatiers, dating apps, seasonal campaigns | Light only |
| **Glam** | Dark stage page under coloured spotlights, lamé cards with a glitter edge, lightning-bolt-on-glitter fills, mirror-ball avatars, metallic platform-shine buttons, star badges, sparkle dividers | Music and nightlife, cosmetics, fashion campaigns, party events | Dark only |
| **Hex Sign** | Weathered barn-board page, cards with a painted compass rosette in one corner, radiating-petal hex-sign fills, rosette roundel avatars, barn-red white-bordered buttons, tulip badges, scallop dividers | Farm and country brands, folk art and heritage, craft fairs, bakeries | Light only |
| **Greetings** | Linen-texture page, postcards with a perforated stamp and airmail border, saturated linen sunset fills, postmark avatars, chunky shadowed buttons, cancelled-stamp badges, wavy postmark dividers | Tourism boards, travel apps, souvenir shops, nostalgic campaigns | Light only |
| **Lunar** | Night-sky page with a faint moonlit glow, cards with a crescent rising in one corner, cratered silver-grey surface fills, moon-phase avatars, pale moonlight buttons, eight-phase dividers | Sleep and meditation apps, astronomy, calendars, night-time brands | Dark only |
| **Sundial** | Sandstone page in afternoon light, engraved dial-plate cards with hour lines from one corner, bronze fills with a long gnomon shadow, dial-face avatars, patinated bronze buttons, hour-tick dividers | Gardens and heritage, time and productivity tools, classical brands, education | Light only |
| **Prism** | Clean white-light page with a faint spectrum fan, glass cards with a rainbow facet at one edge, full-spectrum fills from a single beam, triangle-prism avatars, refracting buttons, spectrum-line dividers | Science and optics, design tools, inclusive brands, analytics | Light, dark |
| **Parasol** | Soft washi page, cards framed by a fan of bamboo ribs from one corner, vermilion canopy-panel fills with a painted blossom, parasol-top avatars, smooth lacquer buttons, bamboo-node dividers | Tea houses and ryokan, Japanese crafts, cultural festivals, calm lifestyle brands | Light, dark |
| **Jadeite** | Dark rosewood page, translucent jade-plaque cards with an inner glow and gold mount line, imperial-green fills with milky veining, bi-disc avatars, glowing jade buttons, cloud-scroll dividers | Jewellery and luxury, tea and wellness, cultural institutions, premium gifting | Dark only |
| **Dew** | Cool dawn-mist page, leaf-pane cards beaded with droplets along one edge, dew-strung spider-silk fills, glassy droplet avatars, wet-gloss leaf buttons, silk-thread-with-drops dividers | Skincare and wellness, gardening, sustainability, calm productivity | Light only |
| **Dandelion** | Breezy meadow page with drifting seeds, cards with a fluffy seed clock in one corner, yellow ray-floret fills, seed-parachute avatars, sunny buttons, leaf-tag badges, drifting-seed dividers | Kids' learning, wellbeing and journaling, gardens, gentle brands | Light only |
| **Fauve** | Raw primed-canvas page, cards with a broad clashing brushstroke along one edge, side-by-side unmixed colour-block fills, swirled portrait avatars, thick flat-paint buttons, loose stroke dividers | Galleries and art schools, bold creative studios, festivals, expressive brands | Light, dark |
| **Secession** | Cream page with a fine grid of gilded squares, black-ruled cards with gold corner studs, gilded square-and-spiral mosaic fills, gold-ringed medallion avatars, black-and-gold buttons, chequer dividers | Galleries and museums, luxury interiors, architecture firms, cultural events | Light, dark |
| **Yurt** | Big pale steppe-sky page, felt-wall cards with a lattice frame along the bottom, radiating roof-crown fills, door-ornament avatars, woven red buttons, knot badges, endless-knot band dividers | Adventure tourism, nomadic culture, glamping, outdoor brands | Light, dark |
| **Havana** | Sun-washed pastel facade page, cards with an embossed cigar band and gold medallion, turquoise-and-coral colonnade fills, gold-foil seal avatars, tobacco buttons, vitola badges, gilded rope dividers | Bars and restaurants, Caribbean travel, music venues, heritage brands | Light, dark |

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
