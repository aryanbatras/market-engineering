import type { StoredDocument } from "@infrastructure/resume/local/document-store"
import type { ResumeVariant } from "@infrastructure/resume/local/variant-store"
import type { ResumeIdentity } from "@application/resume/resume-identity"

type DocumentWithVariants = StoredDocument & { variants: ResumeVariant[] }

const style = `
  :root { --ground: #ffffff; --sunken: #f5f6f7; --ink: #0a0a0b; --ink-70: rgba(10,10,11,0.7); --ink-45: rgba(10,10,11,0.45); --blue: #0a66c2; --wash: #eaf2fb; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--ground); color: var(--ink); font-family: "Instrument Sans", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; font-size: 16px; line-height: 1.6; }
  a { color: inherit; }
  .shell { display: flex; min-height: 100vh; flex-direction: column; }
  header { position: sticky; top: 0; background: rgba(255,255,255,0.92); backdrop-filter: blur(10px); z-index: 10; }
  .bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; max-width: 1080px; margin: 0 auto; padding: 20px 32px; width: 100%; }
  .brand { font-weight: 600; text-decoration: none; font-size: 15px; letter-spacing: -0.01em; }
  nav { display: flex; align-items: center; gap: 18px; }
  nav a { text-decoration: none; font-size: 13px; color: var(--ink-70); }
  nav a:hover { color: var(--ink); }
  main { flex: 1; max-width: 1080px; margin: 0 auto; width: 100%; padding: 40px 32px 72px; }
  h1 { font-size: clamp(32px, 4vw, 48px); line-height: 1.02; letter-spacing: -0.035em; margin: 0 0 14px; font-weight: 600; }
  .lead { max-width: 58ch; color: var(--ink-70); margin: 0 0 40px; }
  section { margin-bottom: 40px; }
  h2 { font-size: 22px; letter-spacing: -0.02em; margin: 0 0 6px; font-weight: 600; }
  .sectionNote { color: var(--ink-45); font-size: 13px; margin: 0 0 18px; max-width: 62ch; }
  .card { background: var(--sunken); border-radius: 20px; padding: 24px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--ink-70); }
  input { font: inherit; font-size: 14px; color: var(--ink); background: var(--ground); border: 0; border-radius: 999px; padding: 10px 16px; }
  input:focus { outline: 2px solid var(--blue); outline-offset: 1px; }
  .row { display: flex; align-items: center; gap: 12px; margin-top: 18px; }
  button { font: inherit; cursor: pointer; }
  .primary { background: var(--ink); color: #fff; border: 0; border-radius: 999px; padding: 10px 20px; font-size: 14px; font-weight: 500; }
  .quiet { background: none; border: 0; padding: 0; color: var(--ink-45); font-size: 12px; }
  .quiet:hover { color: var(--ink); }
  .saved { color: var(--ink-45); font-size: 12px; }
  .resume { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 22px 0; }
  .resume + .resume { border-top: 0; }
  .resume:first-child { padding-top: 4px; }
  .resumeName { font-size: 17px; font-weight: 500; }
  .resumeMeta { color: var(--ink-45); font-size: 12px; margin-top: 3px; }
  .resumeActions { display: flex; align-items: center; gap: 14px; }
  .open { text-decoration: none; font-size: 13px; background: var(--ground); border-radius: 999px; padding: 8px 16px; }
  .open:hover { background: var(--wash); }
  .variants { display: flex; flex-wrap: wrap; gap: 8px; width: 100%; }
  .variant { display: flex; align-items: center; gap: 8px; background: var(--ground); border-radius: 999px; padding: 7px 8px 7px 14px; font-size: 13px; }
  .variant span { color: var(--ink-45); font-size: 12px; }
  .variant a { color: var(--ink-45); text-decoration: none; font-size: 12px; }
  .variant a:hover { color: var(--ink); }
  .none { color: var(--ink-45); font-size: 13px; }
  .empty { background: var(--sunken); border-radius: 20px; padding: 28px; color: var(--ink-70); font-size: 14px; }
  .foot { margin-top: 8px; color: var(--ink-45); font-size: 12.5px; line-height: 1.7; }
  code { font-family: "Geist Mono", ui-monospace, monospace; font-size: 12px; background: var(--sunken); border-radius: 999px; padding: 2px 8px; }
  footer { background: var(--sunken); margin-top: 24px; }
  .footInner { max-width: 1080px; margin: 0 auto; padding: 40px 32px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; align-items: center; width: 100%; }
  .footInner p { margin: 0; color: var(--ink-45); font-size: 12.5px; }
  .footInner nav a { font-size: 12.5px; }
  @media (max-width: 720px) { .bar, main, .footInner { padding-left: 20px; padding-right: 20px; } .grid { grid-template-columns: minmax(0, 1fr); } }
`

const script = `
  const form = document.getElementById("identity");
  const saved = document.getElementById("identity-saved");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const identity = Object.fromEntries(data.entries());
    saved.textContent = "Saving…";
    const response = await fetch("/api/identity", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(identity),
    });
    const result = await response.json();
    saved.textContent = result.ok ? "Saved on this machine." : "The server did not save it.";
  });

  document.querySelectorAll("button.remove").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.id;
      if (!id || !window.confirm("Delete this resume from this machine?")) return;
      const response = await fetch("/api/documents?id=" + encodeURIComponent(id), { method: "DELETE" });
      const result = await response.json();
      if (result.ok) window.location.reload();
    });
  });

  document.querySelectorAll("button.remove-variant").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.id;
      const variantId = button.dataset.variant;
      if (!id || !variantId) return;
      const response = await fetch(
        "/api/documents/" + id + "/variants?variantId=" + encodeURIComponent(variantId),
        { method: "DELETE" },
      );
      const result = await response.json();
      if (result.ok) window.location.reload();
    });
  });
`

const escape = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

const field = (label: string, name: string, value: string, placeholder: string): string => `<label>
      ${label}
      <input name="${name}" placeholder="${escape(placeholder)}" value="${escape(value)}">
    </label>`

const variantChip = (document: DocumentWithVariants, variant: ResumeVariant): string => `<div class="variant">
      ${escape(variant.name)}
      <span>${escape(variant.layoutId)}</span>
      <a href="/?doc=${encodeURIComponent(document.id)}&layout=${encodeURIComponent(variant.layoutId)}">Open</a>
      <button class="quiet remove-variant" data-id="${escape(document.id)}" data-variant="${escape(variant.id)}" type="button">Remove</button>
    </div>`

const resumeRow = (document: DocumentWithVariants): string => {
  const when = document.updatedAt.length > 0 ? new Date(document.updatedAt).toLocaleString() : "—"
  return `<div class="resume">
    <div>
      <p class="resumeName">${escape(document.name)}</p>
      <p class="resumeMeta">Last saved ${escape(when)} · ${document.variants.length} ${document.variants.length === 1 ? "variant" : "variants"}</p>
    </div>
    <div class="resumeActions">
      <a class="open" href="/?doc=${encodeURIComponent(document.id)}">Open</a>
      <button class="quiet remove" data-id="${escape(document.id)}" type="button">Delete</button>
    </div>
    <div class="variants">
      ${
        document.variants.length === 0
          ? `<p class="none">No variants yet. Open the resume, pick a layout, and save it as a variant.</p>`
          : document.variants.map((variant) => variantChip(document, variant)).join("")
      }
    </div>
  </div>`
}

export const resumeServerDashboard = (
  documents: DocumentWithVariants[],
  identity: ResumeIdentity | null,
): string => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your resumes · local</title>
<style>${style}</style>
</head>
<body>
<div class="shell">
<header>
  <div class="bar">
    <a class="brand" href="/">Resume</a>
    <nav>
      <a href="/">Compiler</a>
      <a href="/dashboard">Your resumes</a>
    </nav>
  </div>
</header>
<main>
  <h1>Your resumes</h1>
  <p class="lead">Everything on this page is a file in <code>.resume-data</code> on this machine. Your identity is stored once and copied into any resume. A variant is one resume under another layout.</p>

  <section>
    <h2>Identity</h2>
    <p class="sectionNote">Fill this once. Press "Use my identity" in the compiler to put it into a resume.</p>
    <form class="card" id="identity">
      <div class="grid">
        ${field("Full name", "name", identity?.name ?? "", "Your full name")}
        ${field("Headline", "headline", identity?.headline ?? "", "Backend engineer")}
        ${field("Email", "email", identity?.email ?? "", "you@example.com")}
        ${field("Phone", "phone", identity?.phone ?? "", "+91 98765 43210")}
        ${field("Location", "location", identity?.location ?? "", "Bengaluru")}
        ${field("Website", "website", identity?.website ?? "", "https://you.dev")}
        ${field("GitHub", "github", identity?.github ?? "", "https://github.com/you")}
        ${field("LinkedIn", "linkedin", identity?.linkedin ?? "", "https://linkedin.com/in/you")}
      </div>
      <div class="row">
        <button class="primary" type="submit">Save identity</button>
        <span class="saved" id="identity-saved"></span>
      </div>
    </form>
  </section>

  <section>
    <h2>Resumes</h2>
    <p class="sectionNote">Each resume is one YAML document. Its variants keep the layout and the page metrics you chose for it.</p>
    ${
      documents.length === 0
        ? `<div class="empty">No resumes saved yet. Open the compiler, edit the YAML, and press Save.</div>`
        : documents.map(resumeRow).join("")
    }
  </section>

  <p class="foot">To add a variant: open a resume, pick a layout under the preview, then use <code>Variants</code> and press "Save this variant".</p>
</main>
<footer>
  <div class="footInner">
    <p>Runs on this machine. Nothing is uploaded.</p>
    <nav><a href="/">Compiler</a><a href="/dashboard">Your resumes</a></nav>
  </div>
</footer>
</div>
<script>${script}</script>
</body>
</html>`
