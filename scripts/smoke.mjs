// Smoke test for the packaged plugin: loads the browser half through a fake
// module loader and exercises the host proxy handler without a real DSH host.
// Run: node scripts/smoke.mjs
// Point SMOKE_ROOT at an installed copy to test the published tarball instead:
//   SMOKE_ROOT=/path/to/node_modules/dsh-art-resource-search node scripts/smoke.mjs
import fs from 'node:fs'
import vm from 'node:vm'

const root = process.env.SMOKE_ROOT
	? new URL('file:///' + process.env.SMOKE_ROOT.replace(/\\/g, '/').replace(/\/?$/, '/').replace(/^\/+/, ''))
	: new URL('..', import.meta.url)
const results = []
async function check(name, fn) {
	try {
		const detail = await fn()
		results.push({ name, ok: true, detail: detail ?? '' })
	} catch (error) {
		results.push({ name, ok: false, detail: String(error && error.message ? error.message : error) })
	}
}
function assert(cond, message) {
	if (!cond) throw new Error(message)
}

// ---------- browser half ----------
const clientCode = fs.readFileSync(new URL('lib/client.js', root), 'utf8')
// Expose the fetchers to this test only; the shipped file stays untouched.
const patchedCode = clientCode.replace(
	'exports.apply=apply',
	'exports.apply=apply;exports.__debug={fetch3DTextures:fetch3DTextures,fetchMet:fetchMet,fetchGameIcons:fetchGameIcons,loadSources:loadSources,defaultSources:defaultSources,SOURCES_KEY:SOURCES_KEY}',
)
let captured = null
const store = new Map()
let styleAppended = 0
const sandbox = {
	console,
	fetch: (...args) => fetch(...args),
	document: {
		createElement: () => ({ textContent: '' }),
		head: { appendChild: () => { styleAppended += 1 } },
	},
	window: {
		__ModuleLoader__: { load: (mod) => { captured = mod } },
		localStorage: {
			getItem: (k) => (store.has(k) ? store.get(k) : null),
			setItem: (k, v) => { store.set(k, v) },
			removeItem: (k) => { store.delete(k) },
		},
	},
}
vm.createContext(sandbox)
vm.runInContext(patchedCode, sandbox, { filename: 'lib/client.js' })

await check('client bundle registers a module', () => {
	assert(captured !== null, 'window.__ModuleLoader__.load was never called')
	assert(captured.id === 'dsh-art-resource-search', `unexpected module id: ${captured.id}`)
	assert(typeof captured.factory === 'function', 'factory is not a function')
	return captured.id
})

const fakeReact = {
	createElement: (type, props, ...children) => ({ type, props, children }),
	useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
}

let clientExports = null
const localeRegistrations = []
const slotRegistrations = []
let styleEffects = 0
const t = (key) => `t:${key}`
const ctx = {
	effect: (fn) => { fn(); styleEffects += 1 },
	locale: {
		register: (ns, dict) => { localeRegistrations.push({ ns, dict }); return () => {} },
		bind: (ns) => { assert(ns === localeRegistrations[0]?.ns, 'locale.bind namespace mismatch'); return t },
	},
	slots: {
		inject: (name, fn) => {
			assert(typeof fn === 'function', 'slots.inject expects a callback')
			fn()
		},
		register: (descriptor) => { slotRegistrations.push(descriptor); return () => {} },
	},
}

await check('client module exposes apply + inject', () => {
	clientExports = captured.factory((id) => {
		assert(id === 'react', `unexpected require: ${id}`)
		return fakeReact
	})
	assert(typeof clientExports.apply === 'function', 'exports.apply missing')
	assert(Array.isArray(clientExports.inject), 'exports.inject missing')
	return clientExports.inject.join(',')
})

await check('client apply registers slots, locale and style', () => {
	clientExports.apply(ctx)
	assert(styleEffects >= 1, 'no effect registered')
	assert(styleAppended === 1, `style injected ${styleAppended} times`)
	assert(localeRegistrations.length === 1, 'locale registered more than once')
	const dict = localeRegistrations[0].dict
	assert(typeof dict.zh === 'object' && typeof dict.zh.title === 'string', 'zh dict missing title')
	assert(typeof dict.en === 'object' && typeof dict.en.title === 'string', 'en dict missing title')
	const names = slotRegistrations.map((s) => s.name)
	assert(names.includes('sidebar.panellist'), `missing sidebar slot: ${names.join(',')}`)
	assert(names.includes('main'), `missing main slot: ${names.join(',')}`)
	return names.join(' + ')
})

await check('client locale keys stay in sync (zh/en)', () => {
	const dict = localeRegistrations[0].dict
	const zhKeys = Object.keys(dict.zh).sort()
	const enKeys = Object.keys(dict.en).sort()
	const onlyZh = zhKeys.filter((k) => !enKeys.includes(k))
	const onlyEn = enKeys.filter((k) => !zhKeys.includes(k))
	assert(onlyZh.length === 0 && onlyEn.length === 0, `zh-only=[${onlyZh}] en-only=[${onlyEn}]`)
	return `${zhKeys.length} keys`
})

await check('client wires every shipped source engine', () => {
	const src = clientCode
	for (const id of ['polyhaven', 'ambientcg', 'sketchfab', 'nasa', '3dtextures', 'met', 'gameicons']) {
		assert(src.includes(`engine: '${id}'`), `missing default source: ${id}`)
	}
	for (const engine of ['fetchPolyHaven', 'fetchAmbientCG', 'fetchSketchfab', 'fetchNASA', 'fetch3DTextures', 'fetchMet', 'fetchGameIcons']) {
		assert(src.includes(`function ${engine}`), `missing implementation: ${engine}`)
		assert(src.includes(`await ${engine}(`), `engine never dispatched: ${engine}`)
	}
	assert(src.includes('migrateSources'), 'persisted source lists would miss the new sources')
	return `${clientExports.__debug.defaultSources().length} default sources, 7 engines`
})

await check('existing installs receive the new default sources', () => {
	const dbg = clientExports.__debug
	// Simulate a profile that persisted an older source list before the upgrade.
	store.clear()
	store.set(dbg.SOURCES_KEY, JSON.stringify([
		{ id: 'polyhaven', name: 'Poly Haven', enabled: true, engine: 'polyhaven', url: 'https://api.polyhaven.com/assets?t=models', note: '' },
		{ id: 'custom-1', name: 'My source', enabled: false, engine: 'generic', url: 'https://example.com/{q}', note: '' },
	]))
	const list = dbg.loadSources()
	const ids = list.map((s) => s.id)
	const expected = 2 + dbg.defaultSources().filter((d) => d.id !== 'polyhaven').length
	assert(ids.includes('custom-1'), 'user source was dropped')
	assert(ids.includes('3dtextures') && ids.includes('met') && ids.includes('gameicons'), `new sources missing: ${ids.join(',')}`)
	assert(new Set(ids).size === ids.length, `duplicate ids: ${ids.join(',')}`)
	assert(list.length === expected, `unexpected source count: ${list.length}, expected ${expected}`)
	// Second load must not add anything again.
	assert(dbg.loadSources().length === expected, 'migration is not idempotent')
	return `${list.length} sources after migration`
})

await check('engine 3dtextures maps real CC0 textures', async () => {
	const rows = await clientExports.__debug.fetch3DTextures(
		{ url: 'https://3dtextures.me/wp-json/wp/v2/posts?search={q}&per_page=5&_fields=id,title,link,jetpack_featured_media_url' },
		['wood'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	const row = rows[0]
	assert(/^https:\/\/3dtextures\.me\//.test(row.link), `bad link: ${row.link}`)
	assert(/^https:\/\/i0\.wp\.com\//.test(row.thumb), `bad thumb: ${row.thumb}`)
	assert(row.license === 'CC0', `bad license: ${row.license}`)
	assert(row.name && row.name !== 'undefined', `bad name: ${row.name}`)
	return `${rows.length} rows, e.g. ${row.name}`
})

await check('engine met keeps only items that have an image', async () => {
	const rows = await clientExports.__debug.fetchMet(
		{ url: 'https://collectionapi.metmuseum.org/public/collection/v1.1/search?q={q}&limit=12&hasImages=true' },
		['samurai'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	for (const row of rows) {
		assert(row.thumb.startsWith('https://images.metmuseum.org/'), `row without image: ${row.name}`)
		assert(row.link.includes('metmuseum.org/art/collection/search/'), `bad link: ${row.link}`)
		assert(typeof row.license === 'string' && row.license.length > 0, 'license missing')
	}
	return `${rows.length} rows, e.g. ${rows[0].name}`
})

await check('engine gameicons indexes 4k icons and matches keywords', async () => {
	const rows = await clientExports.__debug.fetchGameIcons(
		{ url: 'https://api.github.com/repos/game-icons/icons/git/trees/master?recursive=1' },
		['sword'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	const row = rows[0]
	assert(row.name.includes('sword'), `no keyword in name: ${row.name}`)
	assert(row.thumb.startsWith('https://raw.githubusercontent.com/game-icons/icons/master/'), `bad thumb: ${row.thumb}`)
	assert(/^https:\/\/game-icons\.net\/1x1\/[^/]+\/[^/]+\.html$/.test(row.link), `bad link: ${row.link}`)
	assert(row.license.includes('CC-BY'), `bad license: ${row.license}`)
	return `${rows.length} rows, e.g. ${row.name}`
})

// ---------- host half ----------
const hostModule = await import(new URL('lib/index.js', root).href)
let route = null
const hostCtx = {
	webServer: { register: (opts) => { route = opts; return () => {} } },
	effect: (fn) => fn(),
}

await check('host registers a prefix route', () => {
	hostModule.apply(hostCtx)
	assert(route !== null, 'webServer.register was not called')
	assert(route.kind === 'prefix', `unexpected route kind: ${route.kind}`)
	assert(route.path === '/__art_assets_proxy__', `unexpected route path: ${route.path}`)
	assert(hostModule.inject.includes('webServer'), 'inject must declare webServer')
	return route.path
})

function call({ url, method = 'GET' }) {
	const res = {
		statusCode: 0,
		headers: {},
		body: undefined,
		setHeader(k, v) { this.headers[k.toLowerCase()] = v },
		end(b) { this.body = b },
	}
	return Promise.resolve(route.handler({ url, method }, res)).then(() => res)
}

await check('host rejects an unknown proxy path', async () => {
	const res = await call({ url: '/__art_assets_proxy__/nostream' })
	assert(res.statusCode === 400, `expected 400, got ${res.statusCode}`)
	assert(JSON.parse(res.body).error === 'bad proxy path', res.body)
	return res.body
})

await check('host refuses non-whitelisted sources', async () => {
	const res = await call({ url: '/__art_assets_proxy__/sketchfab_v2?q=test' })
	assert(res.statusCode === 400, `expected 400, got ${res.statusCode}`)
	assert(JSON.parse(res.body).error.startsWith('source not allowed'), res.body)
	const dotted = await call({ url: '/__art_assets_proxy__/evil.example?q=test' })
	assert(dotted.statusCode === 400, `expected 400 for dotted host, got ${dotted.statusCode}`)
	return JSON.parse(res.body).error + ' + strict path format'
})

await check('host rejects non-GET and oversized queries', async () => {
	const post = await call({ url: '/__art_assets_proxy__/ambientcg?q=rock', method: 'POST' })
	assert(post.statusCode === 405, `expected 405 for POST, got ${post.statusCode}`)
	const long = await call({ url: '/__art_assets_proxy__/ambientcg?q=' + 'a'.repeat(400) })
	assert(long.statusCode === 400, `expected 400 for long query, got ${long.statusCode}`)
	return '405 + 400'
})

await check('host forwards a real ambientCG query', async () => {
	const res = await call({ url: '/__art_assets_proxy__/ambientcg?q=metal' })
	assert(res.statusCode === 200, `expected 200, got ${res.statusCode}: ${String(res.body).slice(0, 160)}`)
	const body = JSON.parse(res.body)
	assert(Array.isArray(body.foundAssets), 'upstream payload missing foundAssets')
	return `${body.foundAssets.length} assets`
})

// ---------- report ----------
let failed = 0
for (const r of results) {
	if (!r.ok) failed += 1
	console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? '  — ' + r.detail : ''}`)
}
console.log(`\n${results.length - failed}/${results.length} checks passed`)
process.exit(failed === 0 ? 0 : 1)
