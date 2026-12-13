# Local TeX server

The optional LaTeX engine overlay. Founder decision, 2026-12-13.

Binding context: `resume-compilation.md` and R19. This document records one scoped exception to R19 rule 2, and nothing else.

---

## What changed

R19 rule 2 said there is no server-side TeX engine we are allowed to run. The founder lifted that for **a local path only**:

> a server which can run locally, and anybody can just pull it down and can use it

The reason is cost and ownership, not fidelity. A hosted engine costs money per compile (R1), and a browser engine costs a 32 MB download on Indian mobile data (`DESIGN.md §12`). An engine that already sits on the user's own machine costs neither.

So the product has two PDF paths from the same layout descriptor:

| Path | Where it runs | Engine | Cost |
|---|---|---|---|
| **Hosted** | Vercel function, or the browser | none, `composePdf` | zero |
| **Local** | the user's own machine | the user's own install | zero |

Both start from `ResumeLayout`. Neither reads the YAML twice. So the preview, the direct PDF and the engine PDF still cannot disagree about content.

---

## The studio, not a page

The founder decision of 2026-12-13 is that this local server **is** the resume product. See R25. The browser is a client of loopback; it does not typeset, paginate or store the document.

```
npm run resume:serve
  → http://127.0.0.1:4321
  → /              the studio: YAML, layout, engine, metrics, Compile, PDF, .tex
  → /dashboard     the resumes saved on this machine
  → POST /api/build       { source, layoutId, engine, metrics }
  →                       { pdf, tex, ats, pages, engine, log }
  → POST /api/variants    { source }
  → GET  /api/documents   list
  → GET  /api/documents/:id
  → POST /api/documents   { name, source }
  → DELETE /api/documents?id=
  → GET  /api/identity              the profile: name, contact, links
  → POST /api/identity              { name, headline, email, phone, location, website, github, linkedin }
  → POST /api/identity/apply        { source } → { source } with the profile merged in
  → GET  /api/documents/:id/variants
  → POST /api/documents/:id/variants { name, layoutId, metrics }
  → DELETE /api/documents/:id/variants?variantId=
```

It binds to loopback only. There is no upload, no account, no telemetry. The YAML never leaves the machine it is typed on.

Documents live in `.resume-data/` next to the repo: one YAML file and one metadata file per resume. The dashboard lists them, opens them and deletes them. A variant is not stored separately: it is the same YAML compiled under another layout, which is why changing a layout can never fork the document.

### The compile contract

A compile is a POST, never a keystroke. The body carries the source, the layout id, the engine and every page metric. The reply carries the PDF bytes, the generated `.tex`, the page count and the ATS report read back from those bytes with `unpdf`. The browser renders the PDF in a frame; it does not rebuild the page.

`metrics` is optional. When it is absent the default page is compiled at 10 pt and a long resume can run to two pages. The studio always sends its current metrics, and its starting metrics are the replica's (8.3 pt body, 1 cm margin, 1.3 ex section gap, 0.3 ex entry gap, 19 pt name, dot bullets), so the founder's own resume compiles to one page.

### CORS

The server answers preflight only for loopback origins (`http://127.0.0.1:<port>`, `http://localhost:<port>`). No other site may read the saved documents.

One-shot, no server:

```
npm run resume:build -- resume.yaml --layout deedy --out ./out
```

Writes `resume.pdf`, `resume.tex` and `resume.ats.txt`. `--engine direct` skips TeX and uses the built-in writer.

---

## Engine order

| Order | Engine | Why |
|---|---|---|
| 1 | `tectonic` | One binary, no TeX Live, UTF-8 native, downloads only the packages a document uses |
| 2 | `latexmk` | The usual wrapper when a full TeX Live is installed |
| 3 | `pdflatex` | The engine the `.tex` was written for |
| 4 | `xelatex` | Accepts the same source |
| 5 | `lualatex` | Accepts the same source |

If none is found, the server says so and uses the direct writer. It never silently pretends an engine ran.

Install, once:

```
brew install tectonic        macOS
cargo install tectonic       anywhere with Rust
```

The first compile downloads the TeX bundle it needs and caches it. After that it is offline.

---

## What this does not license

- **No engine on Vercel.** The hosted path stays `composePdf`.
- **No engine in the browser.** No wasm bundle ships to a phone.
- **No paid compile API.** R1 stands.
- **No engine in `mock:verify`.** The gate must pass on a machine with no TeX at all, so the direct writer stays the default and the tested path.

A change that puts an engine in the hosted or browser path is still a violation of R19.

---

## Verification

Every local compile extracts the text layer of the PDF it just made with `unpdf` and runs the six ATS checks. The result is printed in the terminal and in the server page before a download link appears. A compile that produces a PDF the parser cannot read is reported, not hidden.

The first run of the TeX path on this machine produced `docs/resume-tex.png` and `docs/resume-tex.pdf` from the sample document. Both are in the repository as evidence, not as fixtures.

---

## Cost of the decision

- A user without TeX gets the direct writer and a one-line install hint.
- The first tectonic compile needs network once.
- Two PDF producers now exist for one document, so the ATS check must run on both. It does, in the same code path, after the bytes exist.
