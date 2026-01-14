# Markdown to PDF Converter (Node.js)

This project provides a deterministic and automated way to convert multiple Markdown (`.md`) files into PDF documents using **Node.js**, **Marked**, and **Puppeteer**.

It is suitable for documentation pipelines, CI/CD usage, and internal knowledge base exports.

---

## Features

- Converts all Markdown files from a source directory
- Outputs PDFs with the same base filename
- Cleans old PDFs before every run
- Uses a single Puppeteer browser instance for performance
- Supports tables, code blocks, images, and GitHub-flavored Markdown

---

## Project Structure

```
project/
├── md/
│   ├── intro.md
│   ├── api.md
│   └── guide.md
├── pdf/
├── md-to-pdf.js
├── package.json
└── README.md
```

---

## Prerequisites

- Node.js v18 or later
- Linux / macOS / Windows
- Chromium dependencies (handled by Puppeteer)

---

## Installation

```bash
npm init -y
npm install marked puppeteer
```

---

## Usage

```bash
node md-to-pdf.js
```

### Execution Flow

1. Ensures `md/` and `pdf/` directories exist
2. Deletes all existing PDF files from `pdf/`
3. Converts every `.md` file into a `.pdf` with the same name

---

## Styling

PDF styling is controlled via inline CSS in `md-to-pdf.js`.  
You may customize fonts, spacing, tables, and code blocks directly in the `<style>` section.

---

## CI/CD Compatibility

- Deterministic output
- No cache or side effects
- Suitable for GitHub Actions, GitLab CI, Jenkins, and Docker

---

## Common Use Cases

- Documentation exports
- Release notes generation
- Knowledge base archiving
- Client-facing PDF bundles

---

## Known Limitations

- Mermaid diagrams are not supported by default
- Advanced syntax highlighting is not enabled
- Very large images may increase render time

---

## Possible Enhancements

- Syntax highlighting (Prism / Highlight.js)
- Mermaid diagram support
- Headers and footers with page numbers
- Table of contents
- Docker support
- Parallel rendering

---

## License

Add a license file if distributing publicly.

---

## Quick Reference

```bash
npm install
node md-to-pdf.js
```
