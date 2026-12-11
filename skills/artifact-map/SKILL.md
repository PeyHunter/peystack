---
name: artifact-map
description: Make a linked map of visual one-page explainers: one index page with a journey diagram and 5-8 subpages, each with a back button. Use for /artifact-map <topic>.
disable-model-invocation: true
---

# Artifact Map

Turn a topic too big for one page into a small site: a map page the person lands on, and 5-8 one-page explainers under it. Each page stands alone. The map is the way back.

Use this instead of `artifact` when the topic has stages, layers, or a journey, or when one page would need more than five sections. If the person says "map", "whole journey", "piece by piece", "one page with underpages", or "start simple and add complexity", this is the skill.

## Shape

One folder, one shared stylesheet, relative links:

```
~/explainers/<slug>/
  index.html          the map
  map.css             the shared look
  ask.js              the chat box, shared by every page
  02-wake.html        a stop, numbered like the map
  03-observe.html
  ...
  08-learn.html
```

- **5-8 subpages.** More means the topic should be split into two maps. Fewer means use `artifact`.
- **Index = map.** 2-4 word title, one-sentence answer, one journey diagram (at most 7 stops), one stop row per subpage, and two short rule panels.
- **Subpage = a normal artifact.** 2-4 word title, a one-sentence answer, one main diagram, 3-5 short sections.
- Number the stops in the map and reuse the number in the file name and the stop row. `02 / 08` in the eyebrow tells the reader where they are.

## Navigation (required)

Every subpage ends with a visible back button, not only a browser back gesture:

```html
<div class="pager">
  <a class="backbtn" href="index.html">← Back to the map</a>
  <div class="pn">
    <a href="03-observe.html">← Observe</a>
    <a href="05-decide.html">Decide →</a>
  </div>
</div>
```

- The back button is the primary control. The prev/next links are secondary.
- The first subpage's previous link goes to the map. The last subpage's next link goes back to the map.
- If this map belongs to a larger set, the index gets a `← Back to <parent>` button too.
- On a phone the back button goes full width (already in `map.css`).
- Every relative link must resolve inside the folder. No dead ends, no external assets.

## Look

Copy `assets/map.css` next to the pages. It is the peystack look: paper canvas, soft grey ink, hairline rules, one vermilion accent, light and dark from one set of tokens. No cards, no shadows, no gradients.

- Build every page from the template classes: `.masthead`, `.hero` with `.lead`, `.answer`, `.plate` with `.diagram`, `.block` with `.prose` or `.table`, `.stops`, `.rules`, `.pager`.
- One inline SVG diagram per page. It spans the full column, about 700 to 760px wide, never a small card-sized picture. Draw it at a `viewBox` around 700 wide so its text lands near body size. At most 7 boxes, at most 6 words per label.
- Keep the drawing simple and flat. No line may cross another line. If a connection would cross, redraw the page: one column or one row beats a snake with turns, and two short arrows beat one long curve. A reader must follow every arrow once, without tracing it.
- Stops are greys, not colours. Each stop gets one shade, darker as the map runs (`--tone-1` … `--tone-7`). Reuse that shade on the stop number, the map node, and the page's diagram.
- One accent only: the current stop's number and links. Everything else is ink on paper.
- Use the type and space tokens (`--text-*`, `--space-*`). Do not add a second scale or a breakpoint ladder.
- No JavaScript except `ask.js`, no external fonts, no remote images.
- The map diagram should show the loop or sequence. A snake with a return arrow reads better than a perfect circle when there are 7 stops.

## Build steps

1. List 5-8 stops as short verbs: wake, observe, investigate, decide, fix, verify, learn.
2. Draw the map first: numbered stops, arrows, and one return arrow if the process loops. Give it the full column.
3. Write the index: answer, map, stop rows, two rules that shape every stop, one worked example table.
4. Write each subpage from `assets/page-template.html`: answer, a full-width diagram, 3-5 sections, one small extra visual where a picture beats a paragraph, back button.
5. Check every `href` resolves, every subpage ends with the pager, no arrow crosses another, and the page reads well in light and dark.
6. Open `index.html` in a browser.

## Content rules

- Plain words. Define jargon once, in the answer box or the first section.
- One page = one idea. If a page needs a second diagram, it is two pages.
- Show more than you tell. Every subpage has its main diagram, and a section that can be a small visual (a flow, a before/after, a three-row table) should be one. Words label the picture; they do not replace it.
- Keep diagrams simple: boxes, one-way arrows, no line crossing another. If an arrow would cross, the diagram is wrong, so redraw it.
- Do not retell the whole story on every page. The map carries the arc; a subpage carries one stop.
- Name the real mechanism in the answer box. No metaphor where a fact will do.
- Use a small table for lists of three or more items.
- Keep each section to three sentences or one small table.
- End every page with the pager. Never leave the reader at a dead end.

## Ask

Every page lets the reader ask about what they are looking at. The box sits under the diagram, and once more after the section that carries the hardest idea.

- Copy `assets/ask.js` next to `map.css` and load it in every page: `<script src="ask.js" defer></script>` just before `</body>`.
- Markup: `assets/ask-template.html`. Keep the `class="ask"` and give it a `data-context` of one or two sentences about that part of the page.
- The box opens `https://claude.ai/new?q=…` with the question written, in the reader's own signed-in Claude account. Uses their subscription; no API key is ever stored or asked for. The button is a real link, never `window.open` (claude.ai blocks script pop-ups).
- On the index, one box under the map is enough.
- Without JavaScript the note still carries a plain link to Claude.

## Publish

- If the `Artifact` tool exists: publish the index page and give the link.
- Otherwise: write the folder under `~/explainers/<slug>/` and give the full path to `index.html`.

Reply with the link or path and one sentence on what the map covers.
