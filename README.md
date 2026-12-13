# Resume Compiler

One YAML file in. A typeset PDF out. Local, deterministic, no AI in the render path.

<https://resumecompiler.aryanbatras.com>

![The compiler](docs/editor-full.png)

## Why

A resume builder traps your resume in a form. This treats it as a file you own. You can version it, diff it, generate it with a model, and compile it on your own machine.

The compiler also reads the finished PDF back and reports what an applicant tracking system will see. A file that looks right but parses as noise has failed at the only job it has.

## What it does

- Validates one YAML document against a typed schema.
- Typesets it to LaTeX and PDF from the same layout descriptor.
- Keeps layout and page metrics as numbers: type size, leading, margins, section gap, bullet style.
- Extracts the PDF text again and runs an ATS check on the artefact.
- Serves a local editor at `127.0.0.1:4321`. Nothing is uploaded.
- Stores resumes and named variants in `.resume-data/` on the machine.

## Run it

Requires Node 22 or newer. A TeX engine is optional; `tectonic` is the smallest one.

```sh
npm install
npm run resume:serve
```

Open <http://127.0.0.1:4321>. Edit the YAML on the left, press Compile, and read the PDF on the right.

The Next.js site is the hosted client, not the editor:

```sh
npm run dev
```

Open <http://127.0.0.1:3000>. `/resume` sends compile requests to the local server; if the server is not running, it says so.

Compile one file without the server:

```sh
npm run resume:build -- samples/aryan-batra.yaml --layout simple --out ./out
```

## Checks

```sh
npm run verify
npm run build
npm run mock:verify
```

`mock:verify` asserts the schema, every layout, and the generated PDF text layer.

## Layout

```text
src/app/                     routes
src/application/resume/      schema, layouts, LaTeX, ATS check
src/presentation/resume/     editor, gallery, document sheet
src/infrastructure/          adapters
scripts/resume-server.mts    local compiler server
samples/                     a real resume as YAML
docs/                        screenshots and design notes
```

## Status

The compiler, editor, ATS check, PDF output, and layout gallery run. Accounts, publishing, and billing are not part of this repository. The local compiler is the product.

## Licence

MIT. See [LICENSE](LICENSE).
