import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const documents = ["api", "mcp", "resolver", "source-rights", "resolver-index", "libresend", "briefleaf"];

test("built technical pages contain semantic content without client rendering", async () => {
  const hub = await readFile(new URL("../dist/netlify/docs/index.html", import.meta.url), "utf8");
  assert.match(hub, /<h1>Technical reference\.<\/h1>/);
  for (const slug of documents) assert.match(hub, new RegExp(`href="/docs/${slug}/"`));

  for (const slug of documents) {
    const page = await readFile(new URL(`../dist/netlify/docs/${slug}/index.html`, import.meta.url), "utf8");
    assert.match(page, /<meta name="robots" content="index, follow" \/>/);
    assert.match(page, new RegExp(`rel="canonical" href="https://libreleaf-books\\.netlify\\.app/docs/${slug}/"`));
    assert.match(page, /<article>/);
    assert.ok((page.match(/<section>/g) ?? []).length >= 5);
    assert.match(page, /"@type":"TechArticle"/);
  }
});

test("machine-readable docs are copied into the production output", async () => {
  for (const file of ["llms.txt", "llms-full.txt", "openapi.json", "robots.txt", "sitemap.xml"]) {
    const body = await readFile(new URL(`../dist/netlify/${file}`, import.meta.url), "utf8");
    assert.ok(body.length > 100, `${file} is unexpectedly short`);
  }
});

test("the website serves static MCP retirement information and ships only its web functions", async () => {
  const root = new URL("../", import.meta.url);
  const config = await readFile(new URL("netlify.toml", root), "utf8");
  const rules = config.split("[[redirects]]").slice(1);
  const fallback = rules.findIndex(rule => rule.includes('from = "/*"'));
  assert.ok(fallback >= 0);
  const rule = rules.slice(0, fallback).find(rule => rule.includes('from = "/mcp"'));
  assert.ok(rule);
  assert.match(rule, /to = "\/mcp-retired\.txt"/);
  assert.match(rule, /status = 404/);
  assert.match(rule, /force = true/);
  assert.match(await readFile(new URL("dist/netlify/mcp-retired.txt", root), "utf8"), /run locally/);
  const functions = await readdir(new URL("netlify/functions/", root));
  assert.deepEqual(functions.sort(), ["editions.ts", "lists.ts", "search.ts", "work.ts"]);
});
