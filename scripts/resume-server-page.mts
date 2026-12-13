import { resumeLayoutSpecs } from "@application/resume/resume-registry"
import { sampleDocumentYaml } from "@application/resume/sample/document-yaml"

const style = `
  :root {
    --paper: #ffffff;
    --ink: #0a0a0b;
    --body: #3b3b3f;
    --muted: #8a8a90;
    --line: #eeeeef;
    --accent: #7a2e2e;
    --key: #0550ae;
    --string: #7a3e00;
    --comment: #8a8a90;
  }
  * { box-sizing: border-box; }
  html, body { height: 100%; }
  body {
    margin: 0;
    background: var(--paper);
    color: var(--ink);
    font-family: "Instrument Sans", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    font-size: 14px;
  }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 40px;
    border-bottom: 1px solid var(--line);
  }
  header strong { font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
  header a { color: var(--muted); text-decoration: none; font-size: 12px; margin-left: 18px; }
  header a:hover { color: var(--ink); }
  header span { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
  main {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    height: calc(100vh - 57px);
  }
  section { display: flex; flex-direction: column; min-height: 0; padding: 28px 40px 24px; }
  section + section { border-left: 1px solid var(--line); }
  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 14px;
  }
  h2 {
    margin: 0;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .tools { display: flex; align-items: center; gap: 14px; }
  .quiet {
    background: none;
    border: 0;
    padding: 0;
    font: inherit;
    font-size: 12px;
    color: var(--muted);
    cursor: pointer;
  }
  .quiet:hover { color: var(--ink); }
  .pick {
    appearance: none;
    border: 0;
    background: transparent;
    font: inherit;
    font-size: 12px;
    color: var(--muted);
    max-width: 190px;
    cursor: pointer;
  }
  .pick:hover { color: var(--ink); }
  .variants { margin: 12px 0 0; padding: 0; list-style: none; display: grid; gap: 0; }
  .variants button {
    display: flex;
    justify-content: space-between;
    width: 100%;
    background: none;
    border: 0;
    border-bottom: 1px solid var(--line);
    padding: 7px 0;
    font: inherit;
    font-size: 12.5px;
    color: var(--body);
    cursor: pointer;
  }
  .variants button:hover { color: var(--ink); }
  .variants span { color: var(--muted); }
  .editor { position: relative; flex: 1; min-height: 0; }
  .editor pre, .editor textarea {
    margin: 0;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    font-family: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 12.5px;
    line-height: 1.8;
    white-space: pre;
    word-break: normal;
    tab-size: 2;
    overflow: auto;
  }
  .editor pre { pointer-events: none; color: var(--body); }
  .editor textarea {
    background: transparent;
    color: transparent;
    caret-color: var(--ink);
    resize: none;
    outline: none;
  }
  .editor textarea::selection { background: rgba(10, 10, 11, 0.12); color: transparent; }
  .k { color: var(--key); }
  .s { color: var(--string); }
  .c { color: var(--comment); }
  .p { color: var(--muted); }
  .bar {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-top: 18px;
    padding-top: 16px;
    border-top: 1px solid var(--line);
  }
  label { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--muted); }
  select {
    appearance: none;
    background: transparent;
    border: 0;
    padding: 0;
    font: inherit;
    font-size: 13px;
    color: var(--ink);
    cursor: pointer;
  }
  button.build {
    margin-left: auto;
    background: var(--ink);
    color: var(--paper);
    border: 0;
    border-radius: 999px;
    padding: 9px 20px;
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
  }
  button.build:disabled { opacity: 0.45; cursor: default; }
  .status {
    margin: 14px 0 0;
    font-size: 12.5px;
    color: var(--muted);
    min-height: 18px;
    line-height: 1.6;
  }
  .status.bad { color: var(--accent); }
  .frameWrap { flex: 1; min-height: 0; display: flex; flex-direction: column; }
  iframe { flex: 1; width: 100%; min-height: 0; border: 0; background: #fff; }
  .empty {
    flex: 1;
    display: grid;
    place-items: center;
    color: var(--muted);
    font-size: 13px;
    line-height: 1.7;
    text-align: center;
    padding: 40px;
  }
  .findings { margin: 14px 0 0; padding: 0; list-style: none; display: grid; gap: 5px; }
  .findings li { font-size: 12.5px; line-height: 1.55; color: var(--body); }
  .findings li.failure::before { content: "× "; color: var(--accent); font-weight: 600; }
  .findings li::before { content: "· "; color: var(--muted); }
  .actions { display: flex; gap: 20px; margin-top: 12px; }
  .hidden { display: none !important; }
  @media (max-width: 960px) {
    main { grid-template-columns: minmax(0, 1fr); height: auto; }
    section + section { border-left: 0; border-top: 1px solid var(--line); }
    header, section { padding-left: 20px; padding-right: 20px; }
    .editor { height: 55vh; }
    iframe { height: 70vh; }
  }
`

const script = `
  const source = document.getElementById("source");
  const view = document.getElementById("view");
  const build = document.getElementById("build");
  const status = document.getElementById("status");
  const frame = document.getElementById("frame");
  const empty = document.getElementById("empty");
  const findings = document.getElementById("findings");
  const actions = document.getElementById("actions");
  let last = null;

  const escape = (value) => value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const highlight = (value) => escape(value).split("\\n").map((line) => {
    if (/^\\s*#/.test(line)) return '<span class="c">' + line + '</span>';
    return line
      .replace(/^(\\s*-\\s)/, '<span class="p">$1</span>')
      .replace(/^(\\s*)([A-Za-z0-9_.-]+)(:)/, '$1<span class="k">$2</span>$3')
      .replace(/(&quot;.*?&quot;|'[^']*')/g, '<span class="s">$1</span>')
      .replace(/(\\s#.*)$/, '<span class="c">$1</span>');
  }).join("\\n");

  const paint = () => {
    view.textContent = "";
    view.innerHTML = highlight(source.value) + "\\n";
    view.scrollTop = source.scrollTop;
    view.scrollLeft = source.scrollLeft;
  };

  source.addEventListener("input", paint);
  source.addEventListener("scroll", () => {
    view.scrollTop = source.scrollTop;
    view.scrollLeft = source.scrollLeft;
  });

  const setStatus = (text, bad) => {
    status.textContent = text;
    status.className = bad ? "status bad" : "status";
  };

  const toUrl = (base64, type) => {
    const bytes = atob(base64);
    const buffer = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i += 1) buffer[i] = bytes.charCodeAt(i);
    return URL.createObjectURL(new Blob([buffer], { type }));
  };

  const save = (base64, name, type) => {
    const url = toUrl(base64, type);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = name;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  document.getElementById("copy").addEventListener("click", () => {
    navigator.clipboard.writeText(source.value);
    setStatus("YAML copied.");
  });

  document.getElementById("paste").addEventListener("click", async () => {
    try {
      source.value = await navigator.clipboard.readText();
      paint();
      setStatus("YAML pasted from the clipboard.");
    } catch (error) {
      setStatus("The browser did not allow the paste. Use your own paste shortcut.", true);
    }
  });

  build.addEventListener("click", async () => {
    build.disabled = true;
    setStatus("Compiling…", false);
    findings.innerHTML = "";
    actions.classList.add("hidden");
    try {
      const response = await fetch("/api/build", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          source: source.value,
          layoutId: document.getElementById("layout").value,
          engine: document.getElementById("engine").value,
        }),
      });
      const result = await response.json();
      if (!result.ok) {
        setStatus(result.issues.map((issue) => issue.field + ": " + issue.message).join(" · "), true);
        return;
      }
      last = result;
      if (frame.dataset.url) URL.revokeObjectURL(frame.dataset.url);
      frame.dataset.url = toUrl(result.pdf, "application/pdf");
      frame.src = frame.dataset.url;
      frame.classList.remove("hidden");
      empty.classList.add("hidden");
      actions.classList.remove("hidden");
      setStatus(
        result.engine + " · " + result.bytes + " bytes · " + result.pages +
        (result.pages === 1 ? " page · " : " pages · ") +
        (result.ats.passed ? "reads clean" : "needs attention"),
        !result.ats.passed,
      );
      for (const finding of result.ats.findings) {
        const item = document.createElement("li");
        item.className = finding.severity;
        item.textContent = finding.message;
        findings.appendChild(item);
      }
    } catch (error) {
      setStatus(String(error), true);
    } finally {
      build.disabled = false;
    }
  });

  document.getElementById("download-pdf").addEventListener("click", () => {
    if (last) save(last.pdf, "resume.pdf", "application/pdf");
  });

  document.getElementById("download-tex").addEventListener("click", () => {
    if (!last) return;
    const url = URL.createObjectURL(new Blob([last.tex], { type: "application/x-tex" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "resume.tex";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });

  const saved = document.getElementById("saved");
  const variantsList = document.getElementById("variants");

  const loadDocuments = async (selectId) => {
    const response = await fetch("/api/documents");
    const result = await response.json();
    const rows = (result.documents || []).map((doc) =>
      '<option value="' + doc.id + '">' + doc.name + "</option>");
    saved.innerHTML = '<option value="">Saved resumes</option>' + rows.join("");
    if (selectId) saved.value = selectId;
  };

  saved.addEventListener("change", async () => {
    if (!saved.value) return;
    const response = await fetch("/api/documents/" + saved.value);
    const result = await response.json();
    if (!result.ok) { setStatus(result.message, true); return; }
    source.value = result.source;
    paint();
    setStatus("Opened " + saved.options[saved.selectedIndex].text + ".");
  });

  document.getElementById("save").addEventListener("click", async () => {
    const name = window.prompt("Name this resume", "My resume");
    if (!name) return;
    const response = await fetch("/api/documents", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: name, source: source.value }),
    });
    const result = await response.json();
    if (!result.ok) { setStatus(result.message, true); return; }
    await loadDocuments(result.document.id);
    setStatus("Saved as " + name + ".");
  });

  document.getElementById("variants-button").addEventListener("click", async () => {
    setStatus("Building every layout…", false);
    variantsList.classList.add("hidden");
    const response = await fetch("/api/variants", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ source: source.value }),
    });
    const result = await response.json();
    if (!result.ok) { setStatus("Fix the YAML first.", true); return; }
    variantsList.innerHTML = "";
    for (const variant of result.variants) {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.dataset.layout = variant.layoutId;
      const pages = variant.pages + (variant.pages === 1 ? " page" : " pages");
      button.innerHTML = "<b>" + variant.name + "</b><span>" + pages + (variant.passed ? " · clean" : " · warns") + "</span>";
      item.appendChild(button);
      variantsList.appendChild(item);
    }
    variantsList.classList.remove("hidden");
    setStatus(result.variants.length + " layouts from this one document. Pick one to compile.");
  });

  variantsList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    document.getElementById("layout").value = button.dataset.layout;
    variantsList.classList.add("hidden");
    build.click();
  });

  loadDocuments().then(() => {
    const id = new URLSearchParams(window.location.search).get("doc");
    if (!id) return;
    const option = Array.from(saved.options).find((entry) => entry.value === id);
    if (!option) return;
    saved.value = id;
    saved.dispatchEvent(new Event("change"));
  });
  paint();
`

export const resumeServerPage = (engines: string[]): string => {
  const layouts = resumeLayoutSpecs
    .map(
      (spec) =>
        `<option value="${spec.id}"${spec.id === "simple" ? " selected" : ""}>${spec.name}</option>`,
    )
    .join("")
  const engineOptions = [
    `<option value="auto">Auto (${engines[0] ?? "none found"})</option>`,
    ...engines.map((engine) => `<option value="${engine}">${engine}</option>`),
    '<option value="direct">Direct writer (no TeX)</option>',
  ].join("")
  const initial = sampleDocumentYaml
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Resume compiler</title>
<style>${style}</style>
</head>
<body>
<header>
  <strong>Resume</strong>
  <span>local · 127.0.0.1<a href="/dashboard">Your resumes</a></span>
</header>
<main>
  <section>
    <div class="head">
      <h2>resume.yaml</h2>
      <div class="tools">
        <select class="pick" id="saved"><option value="">Saved resumes</option></select>
        <button class="quiet" id="save">Save</button>
        <button class="quiet" id="copy">Copy</button>
        <button class="quiet" id="paste">Paste</button>
      </div>
    </div>
    <div class="editor">
      <pre id="view" aria-hidden="true"></pre>
      <textarea id="source" spellcheck="false" aria-label="Resume YAML">${initial}</textarea>
    </div>
    <div class="bar">
      <label>Layout
        <select id="layout">${layouts}</select>
      </label>
      <label>Engine
        <select id="engine">${engineOptions}</select>
      </label>
      <button class="quiet" id="variants-button">All layouts</button>
      <button class="build" id="build">Compile</button>
    </div>
    <p class="status" id="status">The YAML stays on this machine. Nothing is uploaded.</p>
    <div class="actions hidden" id="actions">
      <button class="quiet" id="download-pdf">Download PDF</button>
      <button class="quiet" id="download-tex">Download .tex</button>
    </div>
    <ul class="findings" id="findings"></ul>
    <ul class="variants hidden" id="variants"></ul>
  </section>
  <section>
    <div class="head">
      <h2>The compiled page</h2>
    </div>
    <div class="frameWrap">
      <div class="empty" id="empty">
        Compile to see the PDF your engine produces.<br>
        Its text layer is read back and checked before you can download it.
      </div>
      <iframe class="hidden" id="frame" title="Compiled resume"></iframe>
    </div>
  </section>
</main>
<script>${script}</script>
</body>
</html>`
}
