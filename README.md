# EYETA Mobile

Mobile companion app for the EYETA 3D gallery (`../eyeta/`), built from the
iPhone 13/14 reference screens (onboarding, sign-up, log-in, menu, home,
exhibition cards, artists A–Z).

## Run

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # static export to out/
```

On desktop the app renders inside a phone frame; on a phone-sized viewport
it goes full-screen.

## Screens

| Route | Screen |
|---|---|
| `/` | Onboarding slideshow (cattle-cliff hero, phone-card slide) |
| `/signup` | Sign up + Google sign-in (localStorage session) |
| `/login` | Welcome-back sheet + forget-password flow |
| `/home` | Olive home: search, Contact/Selected/Book/Location/Travel, artist shelves, exhibition cards |
| `/menu` | Full-screen black menu (Home highlighted, profile header) |
| `/artists` | Explore Artist By Name, A–Z letter filter, by-work carousel |
| `/artist/[slug]` | Artist portrait, bio, works |
| `/artwork/[id]` | Artwork detail, save to Selected, prev/next, find on plan |
| `/collections`, `/collections/[id]` | Six floor-plan rooms and their works |
| `/exhibitions`, `/exhibition/[id]` | Exhibition cards (KEFETAWA, BECHGENET, ...) |
| `/movements`, `/movements/[id]` | Art movements and key artists |
| `/stories`, `/stories/[id]` | Editorial stories |
| `/map` | SVG floor plan with room tapping and "you are here" dot |
| `/visit` | Book-a-tour form (validated) → confirmation + ticket; My tickets |
| `/search` | Live search across works/artists/exhibitions/stories |
| `/saved` | Selected (saved artworks) |
| `/profile` | Profile, stats, notifications/language toggles, log out |
| `/about` | About page with badges and CTAs |

Bottom tab bar (ref 5): Home · Collections · Maps · Visit.

## Images

WebP derivatives (2048px class) copied from `../eyeta/public/` plus new
derivatives generated from `D:\Media\download\Work\ET art` originals
(`kefetawa`, `bechgenet`, `red-cloak`, `avatar`, `mezgebu-portrait`,
`zerihun-studio`, `stained-glass-women`) into `public/images/`.
CREDITS for the base set live in `../eyeta/public/artworks/CREDITS.md`.

Note: the coffee-woman and black-and-white afro portraits in the design
mockups are not among the supplied originals; the closest supplied portraits
(`extra-11`, `extra-01`) are used for those screens.