/* Ask — a question box under a visual.
   It opens claude.ai with the question already written, in the reader's own
   signed-in Claude account (your subscription). No API key, no storage,
   no network call from the page. The button is a real link, not window.open,
   because claude.ai's page frame blocks pop-ups opened by script. */

(() => {
  const BASE = "https://claude.ai/new";

  const contextFor = (root) => {
    const h1 = document.querySelector("h1")?.textContent.trim();
    const part = root
      .closest("figure, section, .block")
      ?.querySelector("figcaption, h2")
      ?.textContent.trim();
    const own = (root.dataset.context || "").trim();
    return [h1 && `Page: ${h1}.`, part && `Part: ${part}`, own]
      .filter(Boolean)
      .join(" ");
  };

  const promptFor = (root, question) =>
    `I am reading a one-page explainer. ${contextFor(root)}\n\n` +
    `My question: ${question}\n\n` +
    `Answer in plain words, in a few short sentences.`;

  const urlFor = (root, question) =>
    `${BASE}?q=${encodeURIComponent(promptFor(root, question))}`;

  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };

  function build(root) {
    const title = root.querySelector(".ask-title");
    root.replaceChildren();
    if (title) root.append(title);
    else root.append(make("p", "ask-title", "Ask Opus about this"));

    const form = make("form", "ask-form");
    const input = make("input", "ask-input");
    input.type = "text";
    input.placeholder = "Ask a question about this…";
    input.setAttribute("aria-label", "Your question");
    input.autocomplete = "off";
    const send = make("a", "ask-send", "Ask Opus");
    send.target = "_blank";
    send.rel = "noopener";
    send.href = urlFor(root, "");
    form.append(input, send);

    const note = make("p", "ask-note");
    const link = make("a", "ask-open", "Open Claude →");
    link.href = urlFor(root, "");
    link.target = "_blank";
    link.rel = "noopener";
    note.append(document.createTextNode("Opens Claude in your own account. No API key. "), link);

    root.append(form, note);

    const sync = () => {
      const url = urlFor(root, input.value.trim());
      send.href = url;
      link.href = url;
    };
    input.addEventListener("input", sync);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      sync();
      send.click();
    });
  }

  const start = () => document.querySelectorAll(".ask").forEach(build);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
