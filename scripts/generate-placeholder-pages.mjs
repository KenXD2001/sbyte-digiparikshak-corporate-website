/**
 * One-off generator: creates a page.tsx for every route in the shared
 * navigation data so no navigation link 404s during rollout.
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const navigation = JSON.parse(
  readFileSync(join(root, "src", "data", "navigation.json"), "utf8"),
);

const routes = new Set();

for (const menu of navigation.menus) {
  routes.add(menu.href);
  for (const column of menu.columns) {
    for (const link of column.links) routes.add(link.href);
  }
}
routes.add(navigation.cta.href);
for (const group of Object.values(navigation.footer)) {
  for (const link of group) routes.add(link.href);
}
for (const link of navigation.legal) routes.add(link.href);

const created = [];

for (const href of [...routes].sort()) {
  const dir = join(root, "src", "app", ...href.split("/").filter(Boolean));
  const file = join(dir, "page.tsx");

  mkdirSync(dir, { recursive: true });

  const componentName = href
    .split("/")
    .filter(Boolean)
    .map((part) =>
      part
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(""),
    )
    .join("") || "Home";

  const content = `import type { Metadata } from "next";
import {
  PlaceholderPage,
  placeholderMetadata,
} from "@/lib/placeholder-page";

export const metadata: Metadata = placeholderMetadata("${href}");

export default function ${componentName}Page() {
  return <PlaceholderPage href="${href}" />;
}
`;

  if (existsSync(file)) {
    console.log(`skip (exists): ${href}`);
    continue;
  }

  writeFileSync(file, content, "utf8");
  created.push(href);
}

console.log(`\ncreated ${created.length} pages:`);
for (const href of created) console.log(`  ${href}`);
