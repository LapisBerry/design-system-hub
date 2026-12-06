/**
 * Fails (exit 1) if any theme misses a WCAG contrast target.
 * Run with: pnpm check:contrast
 */
import { resolveColors, runContrastChecks, type ColorMode, type ThemeDefinition } from "@dsh/core";
import { folio } from "@dsh/theme-folio";
import { grit } from "@dsh/theme-grit";
import { mist } from "@dsh/theme-mist";
import { phosphor } from "@dsh/theme-phosphor";
import { terra } from "@dsh/theme-terra";
import { grid } from "@dsh/theme-grid";
import { konstrukt } from "@dsh/theme-konstrukt";
import { sorbet } from "@dsh/theme-sorbet";
import { noir } from "@dsh/theme-noir";
import { blueprint } from "@dsh/theme-blueprint";
import { riso } from "@dsh/theme-riso";
import { dial } from "@dsh/theme-dial";
import { kumo } from "@dsh/theme-kumo";
import { arcade } from "@dsh/theme-arcade";
import { clarity } from "@dsh/theme-clarity";
import { pow } from "@dsh/theme-pow";
import { origami } from "@dsh/theme-origami";
import { aurora } from "@dsh/theme-aurora";
import { sketch } from "@dsh/theme-sketch";
import { deco } from "@dsh/theme-deco";
import { graphite } from "@dsh/theme-graphite";
import { harbor } from "@dsh/theme-harbor";
import { puff } from "@dsh/theme-puff";
import { cyber } from "@dsh/theme-cyber";
import { vapor } from "@dsh/theme-vapor";
import { bevel } from "@dsh/theme-bevel";
import { botanica } from "@dsh/theme-botanica";
import { ledger } from "@dsh/theme-ledger";
import { tube } from "@dsh/theme-tube";
import { vesper } from "@dsh/theme-vesper";
import { squiggle } from "@dsh/theme-squiggle";
import { kraft } from "@dsh/theme-kraft";
import { wash } from "@dsh/theme-wash";
import { tropic } from "@dsh/theme-tropic";
import { fjord } from "@dsh/theme-fjord";
import { tile } from "@dsh/theme-tile";
import { atomic } from "@dsh/theme-atomic";
import { rivet } from "@dsh/theme-rivet";
import { marquee } from "@dsh/theme-marquee";
import { holo } from "@dsh/theme-holo";
import { wire } from "@dsh/theme-wire";
import { bento } from "@dsh/theme-bento";
import { contour } from "@dsh/theme-contour";
import { transit } from "@dsh/theme-transit";
import { receipt } from "@dsh/theme-receipt";
import { groove } from "@dsh/theme-groove";
import { relief } from "@dsh/theme-relief";
import { sprint } from "@dsh/theme-sprint";
import { nouveau } from "@dsh/theme-nouveau";
import { element } from "@dsh/theme-element";
import { leadlight } from "@dsh/theme-leadlight";
import { beton } from "@dsh/theme-beton";
import { floe } from "@dsh/theme-floe";
import { dune } from "@dsh/theme-dune";
import { gazette } from "@dsh/theme-gazette";
import { trace } from "@dsh/theme-trace";
import { orbit } from "@dsh/theme-orbit";
import { bezel } from "@dsh/theme-bezel";
import { catalog } from "@dsh/theme-catalog";
import { lava } from "@dsh/theme-lava";
import { plain } from "@dsh/theme-plain";
import { frontier } from "@dsh/theme-frontier";
import { acid } from "@dsh/theme-acid";
import { flap } from "@dsh/theme-flap";
import { abyss } from "@dsh/theme-abyss";
import { post } from "@dsh/theme-post";
import { cork } from "@dsh/theme-cork";
import { darkroom } from "@dsh/theme-darkroom";
import { stud } from "@dsh/theme-stud";
import { press } from "@dsh/theme-press";
import { optic } from "@dsh/theme-optic";
import { hive } from "@dsh/theme-hive";
import { sticker } from "@dsh/theme-sticker";
import { denim } from "@dsh/theme-denim";
import { codex } from "@dsh/theme-codex";
import { iso } from "@dsh/theme-iso";
import { patch } from "@dsh/theme-patch";
import { mixtape } from "@dsh/theme-mixtape";
import { hoop } from "@dsh/theme-hoop";
import { casino } from "@dsh/theme-casino";
import { terrazzo } from "@dsh/theme-terrazzo";
import { marble } from "@dsh/theme-marble";
import { capsule } from "@dsh/theme-capsule";
import { lino } from "@dsh/theme-lino";
import { tartan } from "@dsh/theme-tartan";
import { spray } from "@dsh/theme-spray";
import { gingham } from "@dsh/theme-gingham";
import { syntax } from "@dsh/theme-syntax";
import { tarot } from "@dsh/theme-tarot";
import { swatch } from "@dsh/theme-swatch";
import { kintsugi } from "@dsh/theme-kintsugi";
import { labeler } from "@dsh/theme-labeler";
import { bigtop } from "@dsh/theme-bigtop";
import { peg } from "@dsh/theme-peg";
import { thermal } from "@dsh/theme-thermal";
import { isobar } from "@dsh/theme-isobar";
import { batik } from "@dsh/theme-batik";
import { tessera } from "@dsh/theme-tessera";
import { ukiyo } from "@dsh/theme-ukiyo";
import { lacquer } from "@dsh/theme-lacquer";
import { mudcloth } from "@dsh/theme-mudcloth";
import { parquet } from "@dsh/theme-parquet";
import { girih } from "@dsh/theme-girih";
import { solar } from "@dsh/theme-solar";
import { tone } from "@dsh/theme-tone";
import { vhs } from "@dsh/theme-vhs";
import { punch } from "@dsh/theme-punch";
import { silent } from "@dsh/theme-silent";
import { mahjong } from "@dsh/theme-mahjong";
import { washi } from "@dsh/theme-washi";
import { herald } from "@dsh/theme-herald";
import { mint } from "@dsh/theme-mint";
import { pulse } from "@dsh/theme-pulse";
import { tailor } from "@dsh/theme-tailor";
import { detour } from "@dsh/theme-detour";
import { petri } from "@dsh/theme-petri";
import { crossword } from "@dsh/theme-crossword";
import { bingo } from "@dsh/theme-bingo";
import { match } from "@dsh/theme-match";
import { enamel } from "@dsh/theme-enamel";
import { xray } from "@dsh/theme-xray";
import { flash } from "@dsh/theme-flash";
import { varsity } from "@dsh/theme-varsity";
import { damask } from "@dsh/theme-damask";
import { ply } from "@dsh/theme-ply";
import { pool } from "@dsh/theme-pool";
import { teletext } from "@dsh/theme-teletext";
import { nile } from "@dsh/theme-nile";
import { quilt } from "@dsh/theme-quilt";
import { blinds } from "@dsh/theme-blinds";
import { skeuo } from "@dsh/theme-skeuo";
import { metro } from "@dsh/theme-metro";
import { webring } from "@dsh/theme-webring";
import { aero } from "@dsh/theme-aero";
import { nixie } from "@dsh/theme-nixie";
import { vinyl } from "@dsh/theme-vinyl";
import { hifi } from "@dsh/theme-hifi";
import { picado } from "@dsh/theme-picado";
import { cameo } from "@dsh/theme-cameo";
import { ebru } from "@dsh/theme-ebru";
import { kente } from "@dsh/theme-kente";
import { kilim } from "@dsh/theme-kilim";
import { spore } from "@dsh/theme-spore";
import { strata } from "@dsh/theme-strata";
import { geode } from "@dsh/theme-geode";
import { anatomy } from "@dsh/theme-anatomy";
import { icing } from "@dsh/theme-icing";
import { tiki } from "@dsh/theme-tiki";
import { crate } from "@dsh/theme-crate";
import { gambit } from "@dsh/theme-gambit";
import { pinball } from "@dsh/theme-pinball";
import { meeple } from "@dsh/theme-meeple";
import { jigsaw } from "@dsh/theme-jigsaw";
import { spiro } from "@dsh/theme-spiro";
import { crayon } from "@dsh/theme-crayon";
import { tin } from "@dsh/theme-tin";
import { copybook } from "@dsh/theme-copybook";
import { ransom } from "@dsh/theme-ransom";
import { gilt } from "@dsh/theme-gilt";
import { psych } from "@dsh/theme-psych";
import { agit } from "@dsh/theme-agit";
import { copier } from "@dsh/theme-copier";
import { portolan } from "@dsh/theme-portolan";
import { glasshouse } from "@dsh/theme-glasshouse";
import { rouge } from "@dsh/theme-rouge";
import { score } from "@dsh/theme-score";
import { disco } from "@dsh/theme-disco";
import { dossier } from "@dsh/theme-dossier";
import { triplicate } from "@dsh/theme-triplicate";
import { whiteboard } from "@dsh/theme-whiteboard";
import { seal } from "@dsh/theme-seal";
import { rune } from "@dsh/theme-rune";
import { links } from "@dsh/theme-links";
import { piste } from "@dsh/theme-piste";
import { tackle } from "@dsh/theme-tackle";
import { alley } from "@dsh/theme-alley";
import { silks } from "@dsh/theme-silks";
import { fresco } from "@dsh/theme-fresco";
import { cave } from "@dsh/theme-cave";
import { impasto } from "@dsh/theme-impasto";
import { fizz } from "@dsh/theme-fizz";
import { suds } from "@dsh/theme-suds";
import { motel } from "@dsh/theme-motel";
import { exhibit } from "@dsh/theme-exhibit";
import { domino } from "@dsh/theme-domino";
import { wrap } from "@dsh/theme-wrap";
import { camo } from "@dsh/theme-camo";
import { rain } from "@dsh/theme-rain";
import { morse } from "@dsh/theme-morse";
import { exam } from "@dsh/theme-exam";
import { viewfinder } from "@dsh/theme-viewfinder";
import { alchemy } from "@dsh/theme-alchemy";
import { jingle } from "@dsh/theme-jingle";
import { pulp } from "@dsh/theme-pulp";
import { quilling } from "@dsh/theme-quilling";
import { gumball } from "@dsh/theme-gumball";
import { scratch } from "@dsh/theme-scratch";
import { floppy } from "@dsh/theme-floppy";
import { clapper } from "@dsh/theme-clapper";
import { testcard } from "@dsh/theme-testcard";
import { pennant } from "@dsh/theme-pennant";
import { reef } from "@dsh/theme-reef";
import { seaglass } from "@dsh/theme-seaglass";
import { leopard } from "@dsh/theme-leopard";
import { obsidian } from "@dsh/theme-obsidian";
import { macrame } from "@dsh/theme-macrame";
import { fuse } from "@dsh/theme-fuse";
import { apothecary } from "@dsh/theme-apothecary";
import { firehouse } from "@dsh/theme-firehouse";
import { aisle } from "@dsh/theme-aisle";
import { pegboard } from "@dsh/theme-pegboard";
import { streamline } from "@dsh/theme-streamline";
import { grunge } from "@dsh/theme-grunge";
import { rattan } from "@dsh/theme-rattan";
import { plasma } from "@dsh/theme-plasma";
import { kaleido } from "@dsh/theme-kaleido";
import { sparkler } from "@dsh/theme-sparkler";
import { breadboard } from "@dsh/theme-breadboard";
import { rack } from "@dsh/theme-rack";
import { filament } from "@dsh/theme-filament";
import { qr } from "@dsh/theme-qr";
import { corduroy } from "@dsh/theme-corduroy";
import { cocoa } from "@dsh/theme-cocoa";
import { lowpoly } from "@dsh/theme-lowpoly";
import { morpho } from "@dsh/theme-morpho";
import { photobooth } from "@dsh/theme-photobooth";
import { hopscotch } from "@dsh/theme-hopscotch";
import { snowglobe } from "@dsh/theme-snowglobe";
import { burrow } from "@dsh/theme-burrow";
import { zipper } from "@dsh/theme-zipper";
import { balloon } from "@dsh/theme-balloon";
import { goban } from "@dsh/theme-goban";
import { almanac } from "@dsh/theme-almanac";
import { runway } from "@dsh/theme-runway";
import { screenplay } from "@dsh/theme-screenplay";
import { cargo } from "@dsh/theme-cargo";
import { deck } from "@dsh/theme-deck";
import { barn } from "@dsh/theme-barn";
import { jukebox } from "@dsh/theme-jukebox";
import { hello } from "@dsh/theme-hello";
import { karaoke } from "@dsh/theme-karaoke";
import { cloisonne } from "@dsh/theme-cloisonne";
import { rosette } from "@dsh/theme-rosette";
import { rotary } from "@dsh/theme-rotary";
import { abacus } from "@dsh/theme-abacus";
import { spine } from "@dsh/theme-spine";
import { cutout } from "@dsh/theme-cutout";
import { bonsai } from "@dsh/theme-bonsai";
import { vista } from "@dsh/theme-vista";
import { blocks } from "@dsh/theme-blocks";
import { paintby } from "@dsh/theme-paintby";
import { vend } from "@dsh/theme-vend";
import { lift } from "@dsh/theme-lift";
import { amphora } from "@dsh/theme-amphora";
import { toile } from "@dsh/theme-toile";
import { loom } from "@dsh/theme-loom";
import { sashiko } from "@dsh/theme-sashiko";
import { lace } from "@dsh/theme-lace";
import { radar } from "@dsh/theme-radar";
import { zest } from "@dsh/theme-zest";
import { maki } from "@dsh/theme-maki";
import { steamer } from "@dsh/theme-steamer";
import { noren } from "@dsh/theme-noren";
import { truckart } from "@dsh/theme-truckart";
import { kolam } from "@dsh/theme-kolam";
import { henna } from "@dsh/theme-henna";
import { otomi } from "@dsh/theme-otomi";
import { cell } from "@dsh/theme-cell";
import { mount } from "@dsh/theme-mount";
import { passport } from "@dsh/theme-passport";
import { tintype } from "@dsh/theme-tintype";
import { rubberhose } from "@dsh/theme-rubberhose";
import { kawaii } from "@dsh/theme-kawaii";
import { datamosh } from "@dsh/theme-datamosh";
import { safari } from "@dsh/theme-safari";
import { sakura } from "@dsh/theme-sakura";
import { lantern } from "@dsh/theme-lantern";
import { murano } from "@dsh/theme-murano";
import { candle } from "@dsh/theme-candle";
import { granny } from "@dsh/theme-granny";
import { tiedye } from "@dsh/theme-tiedye";
import { ikat } from "@dsh/theme-ikat";
import { paisley } from "@dsh/theme-paisley";
import { pinstripe } from "@dsh/theme-pinstripe";
import { sneaker } from "@dsh/theme-sneaker";
import { surf } from "@dsh/theme-surf";
import { lucha } from "@dsh/theme-lucha";
import { darts } from "@dsh/theme-darts";
import { cue } from "@dsh/theme-cue";
import { tennis } from "@dsh/theme-tennis";
import { dugout } from "@dsh/theme-dugout";
import { pitlane } from "@dsh/theme-pitlane";
import { boulder } from "@dsh/theme-boulder";
import { campfire } from "@dsh/theme-campfire";
import { merit } from "@dsh/theme-merit";
import { jetset } from "@dsh/theme-jetset";
import { rarity } from "@dsh/theme-rarity";
import { pocket } from "@dsh/theme-pocket";
import { typebar } from "@dsh/theme-typebar";
import { eyechart } from "@dsh/theme-eyechart";
import { insecta } from "@dsh/theme-insecta";
import { starchart } from "@dsh/theme-starchart";
import { koi } from "@dsh/theme-koi";
import { aviary } from "@dsh/theme-aviary";
import { dairy } from "@dsh/theme-dairy";
import { bakery } from "@dsh/theme-bakery";
import { crema } from "@dsh/theme-crema";
import { cellar } from "@dsh/theme-cellar";
import { taproom } from "@dsh/theme-taproom";
import { nutrition } from "@dsh/theme-nutrition";
import { scoop } from "@dsh/theme-scoop";
import { spice } from "@dsh/theme-spice";
import { boba } from "@dsh/theme-boba";
import { dancheong } from "@dsh/theme-dancheong";
import { bojagi } from "@dsh/theme-bojagi";
import { kranok } from "@dsh/theme-kranok";
import { matryoshka } from "@dsh/theme-matryoshka";
import { stela } from "@dsh/theme-stela";
import { saucer } from "@dsh/theme-saucer";
import { theorem } from "@dsh/theme-theorem";
import { stomp } from "@dsh/theme-stomp";
import { piano } from "@dsh/theme-piano";
import { bebop } from "@dsh/theme-bebop";
import { lofi } from "@dsh/theme-lofi";
import { verdigris } from "@dsh/theme-verdigris";
import { corten } from "@dsh/theme-corten";
import { license } from "@dsh/theme-license";
import { barber } from "@dsh/theme-barber";
import { carpet } from "@dsh/theme-carpet";
import { locker } from "@dsh/theme-locker";
import { interoffice } from "@dsh/theme-interoffice";
import { tearoff } from "@dsh/theme-tearoff";
import { seeds } from "@dsh/theme-seeds";
import { cubist } from "@dsh/theme-cubist";
import { pointil } from "@dsh/theme-pointil";
import { colorfield } from "@dsh/theme-colorfield";
import { ditto } from "@dsh/theme-ditto";
import { dos } from "@dsh/theme-dos";
import { reactor } from "@dsh/theme-reactor";
import { bourse } from "@dsh/theme-bourse";
import { ballet } from "@dsh/theme-ballet";
import { sauna } from "@dsh/theme-sauna";
import { highway } from "@dsh/theme-highway";
import { jali } from "@dsh/theme-jali";
import { kite } from "@dsh/theme-kite";
import { pinwheel } from "@dsh/theme-pinwheel";
import { bracelet } from "@dsh/theme-bracelet";
import { spooky } from "@dsh/theme-spooky";
import { mardi } from "@dsh/theme-mardi";
import { evidence } from "@dsh/theme-evidence";
import { vault } from "@dsh/theme-vault";
import { lexicon } from "@dsh/theme-lexicon";
import { directory } from "@dsh/theme-directory";
import { cheque } from "@dsh/theme-cheque";
import { coupon } from "@dsh/theme-coupon";
import { trunk } from "@dsh/theme-trunk";
import { hotrod } from "@dsh/theme-hotrod";
import { aida } from "@dsh/theme-aida";
import { forge } from "@dsh/theme-forge";
import { lavender } from "@dsh/theme-lavender";
import { fromage } from "@dsh/theme-fromage";
import { butcher } from "@dsh/theme-butcher";
import { fossil } from "@dsh/theme-fossil";
import { rococo } from "@dsh/theme-rococo";
import { longshadow } from "@dsh/theme-longshadow";
import { narrowboat } from "@dsh/theme-narrowboat";
import { scrimshaw } from "@dsh/theme-scrimshaw";
import { specials } from "@dsh/theme-specials";
import { sliderule } from "@dsh/theme-sliderule";
import { till } from "@dsh/theme-till";
import { manhole } from "@dsh/theme-manhole";
import { waffle } from "@dsh/theme-waffle";
import { jelly } from "@dsh/theme-jelly";
import { sequin } from "@dsh/theme-sequin";
import { seersucker } from "@dsh/theme-seersucker";
import { polka } from "@dsh/theme-polka";
import { regatta } from "@dsh/theme-regatta";
import { zoetrope } from "@dsh/theme-zoetrope";
import { shadowplay } from "@dsh/theme-shadowplay";
import { tatami } from "@dsh/theme-tatami";
import { hanafuda } from "@dsh/theme-hanafuda";
import { nacre } from "@dsh/theme-nacre";
import { tortoise } from "@dsh/theme-tortoise";
import { hourglass } from "@dsh/theme-hourglass";
import { raku } from "@dsh/theme-raku";
import { willow } from "@dsh/theme-willow";
import { popup } from "@dsh/theme-popup";
import { perler } from "@dsh/theme-perler";
import { shibori } from "@dsh/theme-shibori";
import { suzani } from "@dsh/theme-suzani";
import { mola } from "@dsh/theme-mola";
import { tapa } from "@dsh/theme-tapa";
import { pysanky } from "@dsh/theme-pysanky";
import { rosemaling } from "@dsh/theme-rosemaling";
import { houndstooth } from "@dsh/theme-houndstooth";
import { tweed } from "@dsh/theme-tweed";
import { drivein } from "@dsh/theme-drivein";
import { bodega } from "@dsh/theme-bodega";
import { lighthouse } from "@dsh/theme-lighthouse";
import { pump } from "@dsh/theme-pump";
import { rink } from "@dsh/theme-rink";
import { putt } from "@dsh/theme-putt";
import { carousel } from "@dsh/theme-carousel";
import { florist } from "@dsh/theme-florist";
import { celadon } from "@dsh/theme-celadon";
import { diesel } from "@dsh/theme-diesel";
import { shaker } from "@dsh/theme-shaker";
import { craftsman } from "@dsh/theme-craftsman";
import { keycap } from "@dsh/theme-keycap";
import { phono } from "@dsh/theme-phono";
import { wireless } from "@dsh/theme-wireless";
import { pullman } from "@dsh/theme-pullman";
import { velo } from "@dsh/theme-velo";
import { mod } from "@dsh/theme-mod";
import { matcha } from "@dsh/theme-matcha";
import { absinthe } from "@dsh/theme-absinthe";
import { cereal } from "@dsh/theme-cereal";
import { sardine } from "@dsh/theme-sardine";
import { parfum } from "@dsh/theme-parfum";
import { nib } from "@dsh/theme-nib";
import { backgammon } from "@dsh/theme-backgammon";
import { marbles } from "@dsh/theme-marbles";
import { foliage } from "@dsh/theme-foliage";
import { boardwalk } from "@dsh/theme-boardwalk";
import { jungle } from "@dsh/theme-jungle";
import { bayou } from "@dsh/theme-bayou";
import { eclipse } from "@dsh/theme-eclipse";
import { nebula } from "@dsh/theme-nebula";
import { helix } from "@dsh/theme-helix";
import { snare } from "@dsh/theme-snare";
import { accordion } from "@dsh/theme-accordion";
import { steelpan } from "@dsh/theme-steelpan";
import { gamelan } from "@dsh/theme-gamelan";
import { storybook } from "@dsh/theme-storybook";
import { legalpad } from "@dsh/theme-legalpad";
import { globe } from "@dsh/theme-globe";
import { vfd } from "@dsh/theme-vfd";
import { led } from "@dsh/theme-led";
import { microfiche } from "@dsh/theme-microfiche";
import { anaglyph } from "@dsh/theme-anaglyph";
import { blockprint } from "@dsh/theme-blockprint";
import { alebrije } from "@dsh/theme-alebrije";
import { ankara } from "@dsh/theme-ankara";
import { ndebele } from "@dsh/theme-ndebele";
import { alpine } from "@dsh/theme-alpine";
import { cuneiform } from "@dsh/theme-cuneiform";
import { mesa } from "@dsh/theme-mesa";
import { promenade } from "@dsh/theme-promenade";
import { highlighter } from "@dsh/theme-highlighter";
import { birthday } from "@dsh/theme-birthday";
import { lichen } from "@dsh/theme-lichen";
import { sunflower } from "@dsh/theme-sunflower";
import { flamingo } from "@dsh/theme-flamingo";
import { timber } from "@dsh/theme-timber";
import { candyfloss } from "@dsh/theme-candyfloss";
import { allsorts } from "@dsh/theme-allsorts";
import { hotsauce } from "@dsh/theme-hotsauce";
import { biscuit } from "@dsh/theme-biscuit";
import { court } from "@dsh/theme-court";
import { gridiron } from "@dsh/theme-gridiron";
import { pingpong } from "@dsh/theme-pingpong";
import { musicbox } from "@dsh/theme-musicbox";
import { pinata } from "@dsh/theme-pinata";
import { tapestry } from "@dsh/theme-tapestry";
import { aerobics } from "@dsh/theme-aerobics";
import { barnstorm } from "@dsh/theme-barnstorm";
import { cel } from "@dsh/theme-cel";
import { charcoal } from "@dsh/theme-charcoal";
import { savon } from "@dsh/theme-savon";
import { gauge } from "@dsh/theme-gauge";
import { regalia } from "@dsh/theme-regalia";
import { dollhouse } from "@dsh/theme-dollhouse";
import { lifeguard } from "@dsh/theme-lifeguard";
import { anodize } from "@dsh/theme-anodize";
import { resin } from "@dsh/theme-resin";
import { orrery } from "@dsh/theme-orrery";
import { marigold } from "@dsh/theme-marigold";
import { prairie } from "@dsh/theme-prairie";
import { slime } from "@dsh/theme-slime";
import { boombox } from "@dsh/theme-boombox";
import { bib } from "@dsh/theme-bib";
import { rumpus } from "@dsh/theme-rumpus";
import { storyboard } from "@dsh/theme-storyboard";
import { pastels } from "@dsh/theme-pastels";
import { stringart } from "@dsh/theme-stringart";
import { claw } from "@dsh/theme-claw";
import { paperdoll } from "@dsh/theme-paperdoll";
import { plush } from "@dsh/theme-plush";
import { treehouse } from "@dsh/theme-treehouse";
import { galley } from "@dsh/theme-galley";
import { dig } from "@dsh/theme-dig";
import { carbon } from "@dsh/theme-carbon";
import { neoprene } from "@dsh/theme-neoprene";
import { windbreaker } from "@dsh/theme-windbreaker";
import { felt } from "@dsh/theme-felt";
import { topiary } from "@dsh/theme-topiary";
import { olive } from "@dsh/theme-olive";
import { valentine } from "@dsh/theme-valentine";
import { glam } from "@dsh/theme-glam";
import { hexsign } from "@dsh/theme-hexsign";
import { greetings } from "@dsh/theme-greetings";
import { lunar } from "@dsh/theme-lunar";
import { sundial } from "@dsh/theme-sundial";
import { prism } from "@dsh/theme-prism";
import { parasol } from "@dsh/theme-parasol";
import { jadeite } from "@dsh/theme-jadeite";
import { dew } from "@dsh/theme-dew";
import { dandelion } from "@dsh/theme-dandelion";
import { fauve } from "@dsh/theme-fauve";
import { secession } from "@dsh/theme-secession";
import { yurt } from "@dsh/theme-yurt";
import { havana } from "@dsh/theme-havana";

const themes: ThemeDefinition[] = [folio, grit, mist, phosphor, terra, grid, konstrukt, sorbet, noir, blueprint, riso, dial,
  kumo, arcade, clarity, pow, origami, aurora, sketch, deco, graphite, harbor, puff, cyber,
  vapor, bevel, botanica, ledger, tube, vesper, squiggle, kraft, wash, tropic, fjord, tile,
  atomic, rivet, marquee, holo, wire, bento, contour, transit, receipt, groove, relief, sprint,
  nouveau, element, leadlight, beton, floe, dune, gazette, trace, orbit, bezel, catalog, lava,
  plain, frontier, acid, flap, abyss, post, cork, darkroom, stud, press, optic, hive,
  sticker, denim, codex, iso, patch, mixtape, hoop, casino, terrazzo, marble, capsule, lino,
  tartan, spray, gingham, syntax, tarot, swatch, kintsugi, labeler, bigtop, peg, thermal, isobar,
  batik, tessera, ukiyo, lacquer, mudcloth, parquet, girih, solar, tone, vhs, punch, silent,
  mahjong, washi, herald, mint, pulse, tailor, detour, petri, crossword, bingo, match, enamel,
  xray, flash, varsity, damask, ply, pool, teletext, nile,
  quilt, blinds, skeuo, metro, webring, aero, nixie, vinyl, hifi, picado, cameo, ebru,
  kente, kilim, spore, strata, geode, anatomy, icing, tiki, crate, gambit, pinball, meeple,
  jigsaw, spiro, crayon, tin, copybook, ransom, gilt, psych,
  agit, copier, portolan, glasshouse, rouge, score, disco, dossier, triplicate, whiteboard, seal, rune,
  links, piste, tackle, alley, silks, fresco, cave, impasto, fizz, suds, motel, exhibit,
  domino, wrap, camo, rain, morse, exam, viewfinder, alchemy,
  jingle, pulp, quilling, gumball, scratch, floppy, clapper, testcard, pennant, reef, seaglass, leopard,
  obsidian, macrame, fuse, apothecary, firehouse, aisle, pegboard, streamline, grunge, rattan, plasma, kaleido,
  sparkler, breadboard, rack, filament, qr, corduroy, cocoa, lowpoly,
  morpho, photobooth, hopscotch, snowglobe, burrow, zipper, balloon, goban, almanac, runway, screenplay, cargo,
  deck, barn, jukebox, hello, karaoke, cloisonne, rosette, rotary, abacus, spine, cutout, bonsai,
  vista, blocks, paintby, vend, lift, amphora, toile, loom,
  sashiko, lace, radar, zest, maki, steamer, noren, truckart, kolam, henna, otomi, cell,
  mount, passport, tintype, rubberhose,
  kawaii, datamosh, safari, sakura, lantern, murano, candle, granny, tiedye, ikat, paisley, pinstripe,
  sneaker, surf, lucha, darts,
  cue, tennis, dugout, pitlane, boulder, campfire, merit, jetset, rarity, pocket, typebar, eyechart,
  insecta, starchart, koi, aviary,
  dairy, bakery, crema, cellar, taproom, nutrition, scoop, spice, boba, dancheong, bojagi, kranok,
  matryoshka, stela, saucer, theorem,
  stomp, piano, bebop, lofi, verdigris, corten, license, barber, carpet, locker, interoffice, tearoff,
  seeds, cubist, pointil, colorfield,
  ditto, dos, reactor, bourse, ballet, sauna, highway, jali, kite, pinwheel, bracelet, spooky,
  mardi, evidence, vault, lexicon,
  directory, cheque, coupon, trunk, hotrod, aida, forge, lavender, fromage, butcher, fossil, rococo,
  longshadow, narrowboat, scrimshaw, specials, sliderule, till, manhole, waffle, jelly, sequin, seersucker, polka,
  regatta, zoetrope, shadowplay, tatami, hanafuda, nacre, tortoise, hourglass,
  raku, willow, popup, perler, shibori, suzani, mola, tapa, pysanky, rosemaling, houndstooth, tweed,
  drivein, bodega, lighthouse, pump, rink, putt, carousel, florist, celadon, diesel, shaker, craftsman,
  keycap, phono, wireless, pullman, velo, mod, matcha, absinthe,
  cereal, sardine, parfum, nib, backgammon, marbles, foliage, boardwalk, jungle, bayou, eclipse, nebula,
  helix, snare, accordion, steelpan, gamelan, storybook, legalpad, globe, vfd, led, microfiche, anaglyph,
  blockprint, alebrije, ankara, ndebele, alpine, cuneiform, mesa, promenade,
  highlighter, birthday, lichen, sunflower, flamingo, timber, candyfloss, allsorts, hotsauce, biscuit, court, gridiron,
  pingpong, musicbox, pinata, tapestry, aerobics, barnstorm, cel, charcoal, savon, gauge, regalia, dollhouse,
  lifeguard, anodize, resin, orrery, marigold, prairie, slime, boombox,
  bib, rumpus, storyboard, pastels, stringart, claw, paperdoll, plush, treehouse, galley, dig, carbon,
  neoprene, windbreaker, felt, topiary, olive, valentine, glam, hexsign, greetings, lunar, sundial, prism,
  parasol, jadeite, dew, dandelion, fauve, secession, yurt, havana,
];
let failures = 0;

for (const theme of themes) {
  const modes: ColorMode[] = theme.colorDark ? ["light", "dark"] : ["light"];
  for (const mode of modes) {
    const label = theme.colorDark ? `${theme.meta.name} (${mode})` : theme.meta.name;
    console.log(`\n${label}`);
    for (const c of runContrastChecks(resolveColors(theme, mode))) {
      const ratio = c.ratio === null ? "  n/a" : c.ratio.toFixed(2).padStart(5);
      const mark = c.pass === false ? "FAIL" : "ok  ";
      if (c.pass === false) failures++;
      console.log(`  ${mark} ${ratio}  (min ${c.min})  ${c.label}`);
    }
  }
}

console.log(failures ? `\n${failures} contrast check(s) failed.` : "\nAll contrast checks passed.");
process.exit(failures ? 1 : 0);
