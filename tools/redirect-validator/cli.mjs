#!/usr/bin/env node
// Copyright (c) 2026 Deepak Sharma (CodeNirmata). SPDX-License-Identifier: MIT. See LICENSE-MIT.md for scope and terms.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import ts from "typescript";

const help = `Offline Shopify redirect CSV analyzer

Usage:
  node tools/redirect-validator/cli.mjs --input redirects.csv [options]

Options:
  --json <file>          Write a JSON QA report (network_checked=false)
  --shopify-csv <file>   Write only rows with no reported issues
  --old-origin <origin>  Interpret relative source paths against this origin
  --new-origin <origin>  Interpret relative targets against this origin
  --help                 Show this help

This command reads local files only. It does not make HTTP requests.
`;

const args = process.argv.slice(2);
if (args.includes("--help") || args.length === 0) { process.stdout.write(help); process.exit(0); }
if (args.includes("--check-live") || args.includes("--allow-host")) {
  process.stderr.write("Live HTTP checking is not implemented. This CLI is offline-only.\n");
  process.exit(2);
}
const values = new Map();
for (let index = 0; index < args.length; index += 1) {
  const flag = args[index];
  if (!flag.startsWith("--")) throw new Error(`Unexpected argument: ${flag}`);
  const value = args[index + 1];
  if (!value || value.startsWith("--")) throw new Error(`Missing value for ${flag}`);
  values.set(flag, value);
  index += 1;
}
const inputPath = values.get("--input");
if (!inputPath) throw new Error("--input is required.");

const sourcePath = resolve("src/lib/redirect-validator.ts");
const source = await readFile(sourcePath, "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const moduleUrl = `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`;
const { analyzeRedirectCsv, exportQaJson, exportShopifyImportCsv } = await import(moduleUrl);
const csv = await readFile(resolve(inputPath), "utf8");
const analysis = analyzeRedirectCsv(csv, { oldOrigin: values.get("--old-origin"), newOrigin: values.get("--new-origin") });
const reportPath = values.get("--json");
if (reportPath) await writeFile(resolve(reportPath), exportQaJson(analysis), { encoding: "utf8", flag: "wx" });
const importPath = values.get("--shopify-csv");
if (importPath) await writeFile(resolve(importPath), exportShopifyImportCsv(analysis), { encoding: "utf8", flag: "wx" });
if (!reportPath && !importPath) process.stdout.write(exportQaJson(analysis));
process.stderr.write(`Analyzed ${analysis.totals.rows} rows locally; network_checked=false; errors=${analysis.totals.errors}; warnings/review=${analysis.totals.warnings}; no-issue=${analysis.totals.valid}.\n`);
