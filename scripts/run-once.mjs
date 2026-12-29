/**
 * Run a one-off Node script in the project root with the repo's node_modules
 * resolution intact.
 * Usage: node scripts/run-once.mjs scripts/some-script.mjs
 */
const file = process.argv[2]
if (!file) {
  console.error('usage: node scripts/run-once.mjs <script.mjs>')
  process.exit(1)
}
await import(new URL(`../${file}`, import.meta.url).href)
