/* Ask — a question box under a visual.
   It opens claude.ai with the question already written, in the reader's own
   signed-in Claude account. No API key, no storage, no network call from the page. */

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
    const send = make("button", "ask-send", "Ask Opus");
    send.type = "submit";
    form.append(input, send);

    const note = make("p", "ask-note");
    const link = make("a", "ask-open", "Open Claude →");
    link.href = urlFor(root, "");
    link.target = "_blank";
    link.rel = "noopener";
    note.append(document.createTextNode("Opens Claude with the question. No key. "), link);

    root.append(form, note);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const question = input.value.trim();
      const url = urlFor(root, question);
      link.href = url;
      window.open(url, "_blank", "noopener");
      input.value = "";
    });
  }

  const start = () => document.querySelectorAll(".ask").forEach(build);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
