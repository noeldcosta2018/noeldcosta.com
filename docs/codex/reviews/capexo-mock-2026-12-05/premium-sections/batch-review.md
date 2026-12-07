# Homepage: six sections rebuilt as picture-led modules

Date: 6 December 2026. Branch `design/premium-sections`.

## Request

Noel: "a lot of these sections are really basic and not premium." The first
version (large type, no boxes, almost no pictures) was rejected. Noel pointed to
EY (ey.com/en_gl) and PwC (pwc.com/gx/en.html) as the standard.

## What those two sites do

| | EY and PwC | Rejected version | This version |
| --- | --- | --- | --- |
| Pictures | One in nearly every block | One portrait in six sections, plus video thumbnails and book covers | Every section has one |
| Surfaces | Solid panels and full-width bands | Text on one cream ground | White and dark panels joined to the picture |
| Edges | Square, on a strict grid | Mixed radii | Square, 24px between modules |
| Type | 20 to 40px titles, steady sizes | Titles up to 96px | 20 to 42px |

Only these principles were used. No copy, picture, colour or layout was copied.

## What changed

- **Recommendations**: the quote on a dark panel, nine people with photos beside
  it. Pick a name to change the quote. Replaces the sideways scrolling row.
- **Programmes**: one wide module (airline) and two below it. Same facts as the
  old table.
- **Talks**: latest video large, four more beside it. The homepage now shows 5
  videos in place of the full scrolling row. YouTube has the rest.
- **Articles**: three modules, each with the picture from its own article.
- **How I work**: full-width portrait beside the four statements.
- **ERPCV and SAPopedia**: each with a picture of the real product.

No text, translation key, URL, route or metadata changed. No new dependency.

## Pictures

All are in `public/media/home/` (WebP, two sizes, lazy loaded).

- Aircraft, public service hall, Dubai skyline and the three article pictures are
  resized copies of pictures already published on this site. They contain no
  people. They look generated or retouched, and they illustrate the sector. They
  do not show a client's site.
- The portrait is `portrait-1.webp` from `Assets/Noel Portraits (approved)`.
- ERPCV is a crop of the sample CV on erpcv.com. SAPopedia is the Playbook cover
  on ai.sapopedia.com. Both were captured on 6 December 2026 and need a new
  capture if those pages change.

## Conflicts recorded

- `DESIGN_SYSTEM.md` said not to turn homepage groups into cards. Noel's newer
  direction replaces that. The document is updated.
- The homepage has square panels while other pages keep 14 and 16px corners.
- The taste guidance warns against equal card rows. Articles keep one, as both
  reference sites do.

## Checks

Run against the production build on 6 December 2026:

- Type check, lint on `src/components/home`, the translation check and the build pass.
- No sideways scroll, console errors or clipped text in 10 runs: English at 1440
  (mixed, light, dark), 768 and 390; Arabic at 1440 and 390; German at 1024 and
  390; Simplified Chinese at 1440.
- Recommendations work by mouse and by arrow keys, Home and End, in English and
  Arabic. The full text opens, Escape closes it, and focus returns to the button.
- Title length, canonical and hreflang count match the live homepage.
- AI Academy keeps its 14px corners. An unknown page still returns 404.
- Page weight and loading speed were not measured. Pictures load lazily.

## Not verified

- No native speaker has reviewed the translations (no translated text changed).
- Not tested on a physical phone or with a screen reader.
