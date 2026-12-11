---
name: artifact
description: Make a simple visual one-page explanation of a topic. Use for /artifact <topic>.
disable-model-invocation: true
---

# Artifact

Turn a topic into one page a beginner understands in two minutes. Pictures first, few words.

## Content

1. Gather facts only as far as needed: the conversation, the code (`/how` for code topics), or a quick search. Do not pad.
2. Plan the page before writing it:
   - **Title** (2-4 words) and a one-sentence answer to "what is it?".
   - **One main diagram** that shows the mechanism: boxes and arrows, at most 7 boxes, at most 6 words per label.
   - **3-5 short sections**, each a heading and at most 3 sentences or a small table. Good defaults: what it is, how it works, an everyday example, when to use it, common mistakes.
   - **A comparison table** when the topic is "X vs Y".
3. Plain words. Follow `/write`. No jargon without a one-line definition.
4. Show more than you tell. If an idea can be a picture — a flow, a before/after pair, a timeline, a small bar, a three-row table — draw it instead of writing a paragraph. Aim for at least two visuals: the main diagram plus one small one. Words label the picture; they do not replace it.

## Page

- One self-contained HTML file. Inline CSS and inline SVG. No JavaScript except the Ask script.
- Start from `assets/page.css` in this skill. Read it and inline the whole file in a `<style>` block. It carries the peystack look, both themes, and the diagram classes. Do not redesign it per page.
- Use its classes: `.page` wrapper, `.masthead`, `.hero` with `h1` and `.lead`, `.answer`, `.plate` with `.diagram`, `.block` with `.prose`, `.table`, `.note`, `.flow`.
- The look: paper canvas, soft grey ink, hairline rules, one vermilion accent. No cards, no shadows, no gradients. Sans text, headings at 600. Never add a second accent.
- Diagram is thin line art: `.d-node` for a box, `.d-stop` for the box this page is about, `.d-line` and `.d-head` for arrows, `.d-loop` for a return arrow, `.d-label` and `.d-strong` for text. Never hardcode a fill.
- The diagram fills the column: it spans the full 760px measure, never a small card-sized picture. Draw it at a `viewBox` around 700 wide, so its text lands near body size. A small extra visual can sit inside a `.block` the same way.
- Keep the drawing simple and flat. No line may cross another line. If a connection would cross, redraw: one column or one row beats a snake with turns, and two short arrows beat one long curve. A reader must follow every arrow once, without tracing it.
- Readable on a phone: 760px column, 16px gutters, no horizontal scroll. Dark mode comes from the tokens, so never write a raw hex.

## Ask

Every visual, and every section where the reader is likely to stall, ends with an Ask box: a small question box that opens Claude with the question already written, in the reader's own signed-in account.

- Markup: `assets/ask-template.html`. Put one under each visual and one after the hardest section. Two to four a page.
- `data-context` is what Claude reads first: one or two sentences naming this part of the page.
- Uses the reader's own Claude subscription: no API key, no API call, no storage. The box opens `https://claude.ai/new?q=…` in a new tab.
- The button must be a real `<a href target="_blank">` link, never `window.open`: claude.ai blocks pop-ups opened by script.
- Inline `assets/ask.js` in one `<script>` block at the end of `<body>`, so the page stays a single file.
- Without JavaScript the note still carries a plain link to Claude.

## Publish

- If the `Artifact` tool exists: call it with `action: "quickstart"` and `intent: "other"`, follow what it says, write the file to the scratchpad, then publish it and give the user the link.
- Otherwise: write `~/explainers/<slug>.html` and give the user the full path to open in a browser.

Reply with the link or path and one sentence on what the page shows.
