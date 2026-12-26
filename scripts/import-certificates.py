#!/usr/bin/env python3
"""Copy certificate PDFs and render uncropped first-page WebP previews.

Usage: python scripts/import-certificates.py "C:\\path\\to\\Certificates"
Requires PyMuPDF and Pillow in the local Python environment.
Existing outputs are left intact unless --overwrite is passed.
"""

from __future__ import annotations

import argparse
import re
import shutil
import unicodedata
from pathlib import Path

import pymupdf
from PIL import Image


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode()
    value = re.sub(r"[^a-zA-Z0-9]+", "-", value).strip("-").lower()
    return value or "certificate"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="folder to scan recursively for PDFs")
    parser.add_argument("--project-root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--overwrite", action="store_true", help="replace existing output files")
    args = parser.parse_args()
    source = args.source.expanduser().resolve()
    if not source.is_dir():
        parser.error(f"source directory not found: {source}")

    pdf_dir = args.project_root / "public" / "certificates" / "pdf"
    preview_dir = args.project_root / "public" / "certificates" / "previews"
    files = sorted(source.rglob("*.pdf"), key=lambda path: str(path).casefold())
    if not files:
        parser.error(f"no PDF files found under: {source}")

    occupied: set[str] = set()
    for src in files:
        base = slugify(src.stem)
        slug = base
        suffix = 2
        while slug.casefold() in occupied:
            slug = f"{base}-{suffix}"
            suffix += 1
        occupied.add(slug.casefold())
        pdf_target = pdf_dir / f"{slug}.pdf"
        preview_target = preview_dir / f"{slug}.webp"
        if not args.overwrite and (pdf_target.exists() or preview_target.exists()):
            raise FileExistsError(f"output already exists for {src.name}: {slug}")

        pdf_dir.mkdir(parents=True, exist_ok=True)
        preview_dir.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, pdf_target)
        try:
            with pymupdf.open(src) as document:
                if document.page_count < 1:
                    raise ValueError("PDF has no pages")
                pixmap = document[0].get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
                image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
                image.save(preview_target, format="WEBP", quality=91, method=6)
        except Exception:
            pdf_target.unlink(missing_ok=True)
            raise
        print(f"{src.name} -> {pdf_target.name}, {preview_target.name}")

    print(f"Imported {len(files)} PDFs and first-page previews.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
