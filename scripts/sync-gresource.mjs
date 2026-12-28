// Refresh the bundled gresource catalog snapshot inside lib/client.js.
// Upstream index (wanzaixiaoxin/gresource) is published under CC0 1.0.
// Run: node scripts/sync-gresource.mjs
import fs from 'node:fs'

const UPSTREAM = 'https://raw.githubusercontent.com/wanzaixiaoxin/gresource/main/data/assets.json'
const CLIENT = new URL('../lib/client.js', import.meta.url)

const KEEP = ['id', 'category', 'name', 'name_en', 'url', 'license', 'license_label', 'commercial', 'attribution', 'desc_zh', 'desc_en', 'featured', 'type']
const res = await fetch(UPSTREAM)
if (!res.ok) throw new Error(`upstream HTTP ${res.status}`)
const raw = await res.json()
if (!raw || !Array.isArray(raw.resources) || !Array.isArray(raw.categories)) {
	throw new Error('unexpected gresource data shape')
}
const compact = {
	version: raw.version,
	updated: raw.updated,
	curated_cc0: raw.curated_cc0,
	categories: raw.categories.map((c) => ({
		id: c.id, title_zh: c.title_zh, title_en: c.title_en, group: c.group,
	})),
	resources: raw.resources.map((r) => {
		const out = {}
		for (const key of KEEP) if (r[key] !== undefined && r[key] !== null) out[key] = r[key]
		return out
	}),
}
const source = fs.readFileSync(CLIENT, 'utf8')
const start = source.indexOf('\t\t//#region gresource snapshot\n')
const end = source.indexOf('\t\t//#endregion\n', start)
if (start < 0 || end < 0) throw new Error('snapshot region markers not found in lib/client.js')
const block = `\t\t//#region gresource snapshot\n\t\tvar GRESOURCE_SNAPSHOT = ${JSON.stringify(compact)};\n`
fs.writeFileSync(CLIENT, source.slice(0, start) + block + source.slice(end), 'utf8')
console.log(`snapshot updated: ${compact.resources.length} resources, ${compact.categories.length} categories (upstream ${compact.updated})`)
