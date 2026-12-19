// Run with Node 24: node --test scripts/test-marketing.mts
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import pages from "../src/components/freight/pages.json" with { type: "json" };
import home from "../src/components/freight/home.json" with { type: "json" };
import navigation from "../src/components/freight/navigation.json" with { type: "json" };

const routes = new Map<string, Set<string>>();
const origin = "https://www.reanzly.com";
for (const [slug, page] of Object.entries({ ...pages, "": { blocks: home } })) {
  const anchors = new Set(["content"]);
  if (!slug) anchors.add("product-preview");
  for (const block of page.blocks) {
    if (block.id) anchors.add(block.id);
    for (const card of block.cards) {
      if ("id" in card && typeof card.id === "string") anchors.add(card.id);
    }
  }
  routes.set("/" + slug, anchors);
}

function checkContent(value: unknown, path: string) {
  if (!value || typeof value !== "object") return;
  for (const [field, item] of Object.entries(value)) {
    if (field === "href") {
      assert.ok(item && item !== "#", "Empty link on " + path);
      const link = new URL(item, origin + path);
      if (link.origin !== origin || link.pathname.startsWith("/assets/"))
        continue;
      const target = routes.get(link.pathname);
      assert.ok(target, "Missing page " + item);
      if (link.hash)
        assert.ok(target.has(link.hash.slice(1)), "Missing anchor " + item);
    } else if (field === "image") {
      assert.ok(
        existsSync(new URL("../public" + item, import.meta.url)),
        "Missing " + item,
      );
    } else {
      checkContent(item, path);
    }
  }
}

test("Homepage and navigation destinations", () =>
  checkContent([navigation, home], "/"));
for (const [slug, page] of Object.entries(pages)) {
  test("Public page /" + slug, () => {
    assert.ok(page.title && page.description && page.headline);
    checkContent(page, "/" + slug);
  });
}
