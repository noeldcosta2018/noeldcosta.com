# Arabic link arrows

Link and button arrows on Arabic pages pointed right (→). Arabic reads right to left, so they now point left. Noel approved the fix after it was found while checking PR 38 on the live site. The fault was there before that PR.

## Change

One block in `src/app/nd-theme.css`, next to the other right-to-left rules. It mirrors the arrow inside links and buttons when the page is right to left. No markup, text, translation, URL or SEO change.

- The rule covers every Arabic page, because the header, footer, buttons and text links share the same markup.
- The external link arrow (↗) is mirrored too, so it points up and to the left.
- The hover nudge on text links now moves left as well.
- Arrows inside English blocks keep their direction. On the homepage these are the recommendation cards, which are laid out left to right.

## Checks

- `npm run build` passes.
- Seven Arabic pages on the local build (homepage, expertise, cost calculator, an article, a category, the author page, contact): every forward and external link arrow is mirrored, except the recommendation cards.
- The back arrow in the article side rail already had its own rule and is unchanged.
- English and German homepages: no arrow is mirrored.
- Arabic homepage at 1440 and 390: viewed in the mixed theme, no sideways scroll, and the hover nudge is 3px to the left.

Not checked: light and dark themes (the rule sets no colour) and browsers other than Edge.
