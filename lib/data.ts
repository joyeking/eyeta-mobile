export type Artist = { slug: string; name: string; role: string; bio: string; portrait: string; initials: string };
export type Artwork = { id: string; title: string; artist: string; artistSlug: string; year?: string; image: string; room: string; caption: string; tag: string };
export type Exhibition = { id: string; tag: string; title: string; sub: string; body: string; image: string; tone: "cream" | "olive" | "brown" | "dark"; workIds: string[] };
export type Movement = { id: string; name: string; years: string; body: string; image: string; artistSlugs: string[] };
export type Story = { id: string; kicker: string; title: string; body: string; image: string; read: string };
export type Room = { id: string; name: string; theme: string; min: [number, number]; max: [number, number]; blurb: string; works: string[] };

export const ARTISTS: Artist[] = [
  { slug: "mezgebu-tesema", name: "Mezgebu Tesema", role: "Abstract expressionism pioneer", bio: "A poetic pioneer who ushered in the era of abstract expressionism and revolutionized Ethiopian modern painting.", portrait: "/images/mezgebu-portrait.webp", initials: "MT" },
  { slug: "zerihun-yetmgeta", name: "Zerihun Yetmgeta", role: "Stained glass & patriotic canvas", bio: "The master artist whose iconic stained glass and patriotic canvases brought Ethiopian culture to the global stage.", portrait: "/images/artist-zerihun.webp", initials: "ZY" },
  { slug: "julie-mehretu", name: "Julie Mehretu", role: "Large-scale contemporary abstraction", bio: "An expressionist master whose large, emotionally charged canvases capture the vivid spirit and social landscape of contemporary Ethiopia.", portrait: "/images/artist-julie.webp", initials: "JM" },
  { slug: "tewodros-bekele", name: "Tewodros Bekele", role: "Mosaic & contemporary portraiture", bio: "Contemporary Ethiopian painter working in mosaic colour and portraiture, represented in the Story & Coffee room.", portrait: "/images/avatar.webp", initials: "TB" },
];

export const ARTWORKS: Artwork[] = [
  { id: "cattle-cliff", title: "Cattle on the Cliff", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/extra-14.webp", room: "entry", caption: "Highland cattle rest on a floating rock above the valley — the painting that welcomes every visitor to EYETA.", tag: "Museum pick" },
  { id: "kefetawa", title: "Kefetawa", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/images/kefetawa.webp", room: "modernists", caption: "A figure in flowing cloth steps across the cliff edge, suspended over the gorge.", tag: "Exhibition" },
  { id: "bechgenet", title: "Bechgenet", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/images/bechgenet.webp", room: "modernists", caption: "Her journey in life from little girl to womanhood — not easy described but possible to imagine.", tag: "Exhibition" },
  { id: "ye-ethiopia-teraroch", title: "Ye-Ethiopia Teraroch", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/extra-17.webp", room: "modernists", caption: "A man leans into a great rock among the Simien cliffs — strength held against stone.", tag: "Mezgebu Tesema" },
  { id: "hetsinawa", title: "Hetsinawa", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/mezgebu-03.webp", room: "modernists", caption: "A young girl in white shamma looks out over the valley, painted against deep blue.", tag: "Mezgebu Tesema" },
  { id: "red-cloak", title: "The Red Cloak", artist: "EYETA Collection", artistSlug: "mezgebu-tesema", image: "/images/red-cloak.webp", room: "entry", caption: "White dress, red cloak with gold trim — a portrait of ceremony and presence.", tag: "Portrait" },
  { id: "entry-hero", title: "Figures and Suns", artist: "EYETA Collection", artistSlug: "mezgebu-tesema", image: "/artworks/entry-hero.webp", room: "entry", caption: "Three figures stand beneath great suns in teal, gold and red.", tag: "Entry Hall" },
  { id: "gold-face", title: "Gold Face", artist: "EYETA Collection", artistSlug: "tewodros-bekele", image: "/artworks/extra-01.webp", room: "entry", caption: "A portrait built from warm ochre geometry and fine linework.", tag: "Portrait" },
  { id: "three-women", title: "Three Women", artist: "EYETA Collection", artistSlug: "tewodros-bekele", image: "/artworks/extra-02.webp", room: "contemporary", caption: "Tall hats, bold colour blocks and elegant posture in a modernist idiom.", tag: "Figure" },
  { id: "hijab-portrait", title: "Looking Up", artist: "EYETA Collection", artistSlug: "tewodros-bekele", image: "/artworks/extra-11.webp", room: "contemporary", caption: "Vivid purple, orange and teal frame a calm upward gaze.", tag: "Portrait" },
  { id: "flag-keeper", title: "The Flag Keeper", artist: "EYETA Collection", artistSlug: "zerihun-yetmgeta", image: "/artworks/extra-12.webp", room: "story", caption: "An elder holds the tricolour against an endless turquoise sky — patriotism as portraiture.", tag: "Documentary" },
  { id: "painted-face", title: "Painted Face", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/extra-13.webp", room: "modernists", caption: "A black-and-white photographic portrait treated like worn paint.", tag: "Portrait" },
  { id: "modern-rock", title: "The Rock", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/modern-rock.webp", room: "modernists", caption: "Landscape as memory — stone, sky and the people who carry them.", tag: "Mezgebu Tesema" },
  { id: "modern-guardian", title: "Guardian", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/modern-guardian.webp", room: "study", caption: "A solitary rock pillar keeps watch over the valley floor.", tag: "Mezgebu Tesema" },
  { id: "modern-light", title: "Golden Drapery", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/modern-light.webp", room: "study", caption: "Light falling across heavy golden fabric in a dark room.", tag: "Mezgebu Tesema" },
  { id: "modern-stained", title: "Pillars of Light", artist: "Zerihun Yetmgeta", artistSlug: "zerihun-yetmgeta", image: "/artworks/modern-stained.webp", room: "modernists", caption: "Stained-glass pattern and colour carry a patriotic charge.", tag: "Zerihun Yetmgeta" },
  { id: "stained-women", title: "Women in Stained Glass", artist: "Zerihun Yetmgeta", artistSlug: "zerihun-yetmgeta", image: "/images/stained-glass-women.webp", room: "modernists", caption: "Two women braiding hair inside a web of jewelled glass.", tag: "Zerihun Yetmgeta" },
  { id: "shield-shadow", title: "The Shield and the Shadow", artist: "Zerihun Yetmgeta", artistSlug: "zerihun-yetmgeta", image: "/artworks/zerihun-03.webp", room: "modernists", caption: "A monumental dark canvas from the patriarch of the stained-glass room.", tag: "Zerihun Yetmgeta" },
  { id: "zerihun-one", title: "Trivium Study", artist: "Zerihun Yetmgeta", artistSlug: "zerihun-yetmgeta", image: "/artworks/zerihun-01.webp", room: "study", caption: "Patterned gold and black geometry from the master study wall.", tag: "Zerihun Yetmgeta" },
  { id: "contemporary-vortex", title: "Vortex", artist: "Julie Mehretu", artistSlug: "julie-mehretu", image: "/artworks/contemporary-vortex.webp", room: "contemporary", caption: "Marks spiral inward like weather gathering over the city.", tag: "Julie Mehretu" },
  { id: "contemporary-fragment", title: "Fragment", artist: "Julie Mehretu", artistSlug: "julie-mehretu", image: "/artworks/contemporary-fragment.webp", room: "contemporary", caption: "A torn field of lines and colour, layered like a map remembering itself.", tag: "Julie Mehretu" },
  { id: "contemporary-ember", title: "Ember", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/contemporary-ember.webp", room: "contemporary", caption: "A red sun burns inside the rock — heat held in stone.", tag: "Abstract" },
  { id: "blue-cathedral", title: "Blue Cathedral", artist: "Tewodros Bekele", artistSlug: "tewodros-bekele", image: "/artworks/contemporary-cathedral.webp", room: "contemporary", caption: "The woman with the woven tray, painted in midnight blue and gold.", tag: "Tewodros Bekele" },
  { id: "entry-city", title: "Addis Ababa", artist: "EYETA Collection", artistSlug: "tewodros-bekele", image: "/artworks/entry-city.webp", room: "entry", caption: "The city that holds the art — streets, roofs and evening light.", tag: "City" },
  { id: "story-streets", title: "Addis Streets", artist: "EYETA Collection", artistSlug: "tewodros-bekele", image: "/artworks/story-streets.webp", room: "story", caption: "Laundry strung between houses on a steep Addis street.", tag: "Documentary" },
  { id: "story-rhythms", title: "Rhythms", artist: "EYETA Collection", artistSlug: "mezgebu-tesema", image: "/artworks/story-rhythms.webp", room: "story", caption: "Cubist planes in ochre and umber break a face into music.", tag: "Cubist" },
  { id: "story-market", title: "Market Day", artist: "Tewodros Bekele", artistSlug: "tewodros-bekele", image: "/artworks/story-market.webp", room: "story", caption: "Umbrellas, carts and colour crowd a night market street.", tag: "Documentary" },
  { id: "story-cityscape", title: "Cityscape", artist: "Mezgebu Tesema", artistSlug: "mezgebu-tesema", image: "/artworks/story-cityscape.webp", room: "entry", caption: "The capital gathered into one sweeping painted panorama.", tag: "City" },
];

export const EXHIBITIONS: Exhibition[] = [
  { id: "kefetawa", tag: "KEFETAWA", title: "Ethiopia Museum of Art and Science", sub: "Highland journeys in paint", body: "Cliffs, cattle and figures in flight — Mezgebu Tesema's highland world gathered in one exhibition.", image: "/images/kefetawa.webp", tone: "cream", workIds: ["kefetawa", "cattle-cliff", "ye-ethiopia-teraroch"] },
  { id: "bechgenet", tag: "BECHGENET", title: "Ethiopia Museum of Art and Science", sub: "Her journey in life from little girl to womanhood", body: "Not easy described but possible to imagine — a bridge, a dress, and the crossing into womanhood.", image: "/images/bechgenet.webp", tone: "olive", workIds: ["bechgenet", "hetsinawa", "red-cloak"] },
  { id: "modernists", tag: "ETHIOPIAN MODERNISTS", title: "Pattern, Colour and Nation", sub: "Mezgebu Tesema & Zerihun Yetmgeta", body: "Abstract expressionism meets stained glass: the room where modern Ethiopian painting begins.", image: "/artworks/modern-stained.webp", tone: "cream", workIds: ["modern-stained", "stained-women", "shield-shadow"] },
  { id: "contemporary", tag: "CONTEMPORARY VOICES", title: "Large Marks, Living Cities", sub: "Julie Mehretu and after", body: "Enormous canvases that hold the vivid spirit and social landscape of contemporary Ethiopia.", image: "/artworks/contemporary-fragment.webp", tone: "brown", workIds: ["contemporary-vortex", "contemporary-fragment", "contemporary-ember"] },
];

export const MOVEMENTS: Movement[] = [
  { id: "modernism", name: "Ethiopian Modernism", years: "1950s — today", body: "Founded with a passion for art and excellence in Ethiopia, the modern movement fused the elegance of old art with modern simplicity.", image: "/artworks/entry-hero.webp", artistSlugs: ["mezgebu-tesema", "zerihun-yetmgeta"] },
  { id: "abstract-expressionism", name: "Abstract Expressionism", years: "1960s onwards", body: "Mezgebu Tesema ushered in the era of abstract expressionism and revolutionized Ethiopian modern painting.", image: "/artworks/contemporary-ember.webp", artistSlugs: ["mezgebu-tesema"] },
  { id: "stained-glass", name: "Stained Glass & Patriotic Canvas", years: "1970s — today", body: "Zerihun Yetmgeta's iconic stained glass and patriotic canvases brought Ethiopian culture to the global stage.", image: "/images/stained-glass-women.webp", artistSlugs: ["zerihun-yetmgeta"] },
  { id: "contemporary-abstraction", name: "Contemporary Abstraction", years: "2000s — today", body: "Large, emotionally charged canvases capture the vivid spirit and social landscape of contemporary Ethiopia.", image: "/images/kefetawa.webp", artistSlugs: ["julie-mehretu", "tewodros-bekele"] },
];

export const STORIES: Story[] = [
  { id: "coffee", kicker: "STORY & COFFEE", title: "Coffee, Music and Looking Slowly", body: "We also prepare music and coffee to elevate your touring experience — three rounds, poured slowly, in the sepia room at the heart of the museum.", image: "/artworks/story-market.webp", read: "3 min" },
  { id: "highlands", kicker: "HIGHLANDS", title: "Cattle, Cliffs and the Long Walk", body: "Across Mezgebu Tesema's canvases herds cross dust, cliffs float whole, and travellers carry the valley on their backs.", image: "/artworks/extra-14.webp", read: "4 min" },
  { id: "addis", kicker: "ADDIS ABABA", title: "The City That Holds the Art", body: "Founded in the heart of Addis, our journey evolved into large exhibitions and galleries celebrating the devotion of our great artists.", image: "/artworks/entry-city.webp", read: "3 min" },
  { id: "portraits", kicker: "PORTRAITS", title: "Faces of the Collection", body: "From gold geometry to stained glass, portraiture is how Ethiopia remembers itself — one face at a time.", image: "/artworks/extra-11.webp", read: "5 min" },
];

export const ROOMS: Room[] = [
  { id: "entry", name: "The Collection", theme: "Entry Hall", min: [0, 0], max: [9, 9], blurb: "The collection begins here — hero mural, city and celebration.", works: ["cattle-cliff", "entry-hero", "red-cloak", "entry-city"] },
  { id: "modernists", name: "Ethiopian Modernists", theme: "Ochre Room", min: [9, 0], max: [18, 9], blurb: "Mezgebu Tesema and Zerihun Yetmgeta — where modern painting starts.", works: ["kefetawa", "bechgenet", "ye-ethiopia-teraroch", "hetsinawa", "modern-stained"] },
  { id: "contemporary", name: "Contemporary Voices", theme: "Light Room", min: [0, 9], max: [9, 18], blurb: "Julie Mehretu and the large-canvas generation.", works: ["contemporary-vortex", "contemporary-fragment", "three-women", "hijab-portrait"] },
  { id: "story", name: "Story & Coffee", theme: "Sepia Room", min: [9, 9], max: [18, 18], blurb: "Documentary Addis, coffee ceremony and live music.", works: ["story-market", "story-streets", "story-rhythms", "flag-keeper"] },
  { id: "study", name: "The Print Study", theme: "Study Room", min: [18, 9], max: [27, 18], blurb: "Quiet study wall: rock studies, drapery and late works.", works: ["modern-guardian", "modern-light", "zerihun-one"] },
  { id: "hall", name: "The Long Hall", theme: "Gallery Hall", min: [0, 18], max: [27, 21], blurb: "The long gallery spine connecting every room.", works: ["story-cityscape", "blue-cathedral"] },
];

export const artwork = (id: string) => ARTWORKS.find((a) => a.id === id);
export const artistBySlug = (slug: string) => ARTISTS.find((a) => a.slug === slug);
export const CONFIRMATION = "Selam! We are thrilled to confirm your booking and welcome you to the vibrant world of Ethiopian art. Prepare to be inspired by a collection that captures the soul of our culture, from traditional hues to contemporary strokes. Please present this message at the reception—we look forward to sharing our masterpieces with you.";