# Batch review: pictures of Noel with clients in "What I work on"

Date: 7 and 8 December 2026. Branch: `design/expertise-noel-pictures`.

## Request

Noel asked for pictures of Noel in the working environment with clients, made
from the photos held in Noel's Higgsfield account, in place of the still lifes. After seeing the first set, Noel asked for pictures
that are photorealistic and do not look like AI.

## What changed

- Three new pictures: `client-work-apps`, `client-work-data` and `client-work-ai`, each at
  1600 by 686 and 800 by 343. The six still-life files are removed.
- The picture ratio in the section moves from 1600:662 to 1600:686, close to
  the 21:9 shape the pictures are made in.
- `DESIGN_SYSTEM.md` describes the new picture style and its limits.
- No words, links, URLs, translations or metadata changed.

## Picture briefs

First set (rejected by Noel): GPT Image 2.6, dark stone room, film lighting,
blank props and the same outfit in each scene. Those choices read as AI.

Second set (used): the same test scene was run on GPT Image 2.6, Nano Banana
Pro, Seedream 5.5 and Higgsfield Soul 2.0. Seedream 5.5 looked most like a
camera. Final pictures: Seedream 5.5 in Higgsfield, 21:9, 4k. Identity
references: four real phone photos of Noel already in the account (two front
views and both sides).

Shared look: a staff photographer's unretouched photo of a real session.
Ordinary bright office, overcast daylight, modest contrast, matte skin, creased
paper and clothes, normal desk clutter, different clothes in each scene, nobody
looking at the camera.

| Area | Scene | Job chosen |
|---|---|---|
| Enterprise applications | Noel talks two clients through a folded process chart | `9deed7c9` |
| Data and analytics | Noel and a finance manager check one row of a report | `5dc890c8` |
| AI | Noel sorts ideas on a whiteboard with three clients | `67efaaa3` |

Each was cropped a little closer to Noel and brightened slightly. No other
retouching.

## Conflict recorded

`CLAUDE.md` (line 78) says "Real photos of Noel only. No generated people, no
stock people." `Brand.MD` (line 130) says "Real people only, or no people."
These pictures are generated, including the clients in them. Noel's explicit
instruction takes precedence, for this section only. Those two files are
unchanged. The pictures have no captions and must never be presented as a real
client, project or event. Real workshop photos would be stronger proof and can
replace them under the same file names and ratio.

## Checks

- Production build, typecheck, lint on the changed component and the
  translation check pass on the final set.
- Viewed: English at 1440 (default and dark) and 390, Arabic at 1440.
- Measured only: English at 820, Arabic at 390, German at 1440.
- No sideways scroll, clipped text, page errors or failed files in any of them.
- Faces, glasses, beard and hands compared with the reference photos at full
  size. Noel still needs to confirm the likeness.
- Accessibility: the pictures stay decorative (`alt=""`), since the text beside
  them carries the meaning.
- File weight: 49 to 69 KB at full size and 19 to 28 KB on phones, close to the
  files they replace.

Not run: a page speed test, a physical phone, a screen reader, the Taste skill.
