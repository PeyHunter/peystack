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
   - **Chat**: every page gets one (see Chat below). Simple page: one chat box at the end. Complicated page (more than 3 sections, or sections that each need their own background to follow): a small chat under each section instead, scoped to that section.
3. Plain words. Follow `/write`. No jargon without a one-line definition.

## Page

- One self-contained HTML file. Inline CSS and inline SVG. The only JavaScript is the chat, plus anything else that must be interactive.
- Colors as CSS variables on `:root`, with a `prefers-color-scheme: dark` version. Body gets an explicit background.
- Readable on a phone: max width about 760px, 16px side padding, no horizontal scroll.
- SVG text uses `currentColor` or the theme variables so it shows in both themes.

## Chat

The chat lets the reader ask Claude about the page without leaving it. It uses the artifact `sample` capability (read `describe_capabilities` with `capability: "sample"` before writing it).

- A text input, an Ask button and an answer area below. Placeholder: "Ask about this" (page chat) or "Ask about <section heading>" (section chat).
- Keep the conversation per chat box: send the whole history as `[{role, content}]`, ending on the user's turn, with `cache: false`.
- First message carries the instructions: answer as a patient teacher for a beginner, short and plain, using the page's own words; include the page text (or that section's text for a section chat) so Claude knows what the reader sees.
- Stream with `onText` and set the answer with `textContent`, never `innerHTML`.
- `await claude.use("sample")` may be `null` or reject with `not_granted`: then hide the chat boxes; the page must read fine without them. On `rate_limited`, show "Try again in a moment" and do not retry by itself.
- Style it with the page's theme variables, 44px targets, 16px input text, visible focus.

## Publish

- If the `Artifact` tool or the artifacts publish tools exist: call it with `action: "quickstart"` and `intent: "other"`, follow what it says, write the file to the scratchpad, then publish it, declare `capabilities: {sample: {}}` with `declare_capabilities` on the new artifact, and give the user the link.
- Otherwise: write `~/explainers/<slug>.html` and give the user the full path to open in a browser. The chat hides itself there, since `claude.use` only exists on a published artifact.

Reply with the link or path and one sentence on what the page shows.
