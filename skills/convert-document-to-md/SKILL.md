---
name: convert-document-to-md
description: Convert documents (PDF, DOCX, PPTX, XLSX, HTML, RTF, etc.) into clean, structured Markdown (.md) files. Use when the developer asks to convert a document or file to Markdown.
---

# Convert document to Markdown

Convert external or binary documents into clean, readable `.md` files while preserving structure and meaning.

## 1. Check input and destination

1. Verify the source file exists and check its format (`.pdf`, `.docx`, `.pptx`, `.xlsx`, `.html`, `.rtf`, etc.).
2. Determine the output path (default: same folder and basename with `.md`, unless the developer specifies another location such as `specs/`).

## 2. Choose a converter

Check what is available in the environment and prefer tools that preserve headings, tables, and lists:

- **`markitdown`** (great for PDF, DOCX, PPTX, XLSX, HTML):
  ```bash
  markitdown input.docx -o output.md
  ```
- **`pandoc`** (great for DOCX, HTML, RTF, LaTeX, EPUB):
  ```bash
  pandoc input.docx -t gfm --wrap=none -o output.md
  ```
- **Fallback (Python / CLI):** Use `pymupdf` (`fitz`), `pdfplumber`, `python-docx`, or `pdftotext` when `markitdown` and `pandoc` are unavailable. If nothing suitable is installed, ask before installing `markitdown` or `pandoc`.

## 3. Clean the Markdown

- Preserve the source content faithfully—do not summarize away details or invent missing text.
- Fix broken hard-line wraps inside paragraphs and remove repeated page headers/footers or page numbers.
- Normalize heading levels (`#`, `##`, `###`), lists, code blocks, and Markdown tables.
- Explicitly flag any images, charts, or complex layouts that could not be represented in text.

## 4. Verify the result

Read the generated `.md` file to confirm there are no garbled characters, broken tables, or missing sections before reporting completion.
