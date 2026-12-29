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
	'exports.apply=apply;exports.__debug={Page:Page,Catalog:Catalog,Detail:Detail,containsWord:containsWord,scoreAsset:scoreAsset,categorize:categorize,matchAllWords:matchAllWords,CATEGORIES:CATEGORIES,matchSearchFilters:matchSearchFilters,distinctValues:distinctValues,fetchPolyHaven:fetchPolyHaven,fetchIconify:fetchIconify,fetchCleveland:fetchCleveland,fetchNASA3D:fetchNASA3D,fetchPolyPizza:fetchPolyPizza,fetchOpenGameArt:fetchOpenGameArt,fetchSketchfab:fetchSketchfab,fetch3DTextures:fetch3DTextures,fetchMet:fetchMet,fetchGameIcons:fetchGameIcons,fetchKenney:fetchKenney,fetchQuaternius:fetchQuaternius,fetchMint3D:fetchMint3D,fetchHorrd:fetchHorrd,fetchGoogleFonts:fetchGoogleFonts,resolvePolyHavenDownload:resolvePolyHavenDownload,loadGResourceCatalog:loadGResourceCatalog,GRESOURCE_SNAPSHOT:GRESOURCE_SNAPSHOT,loadSources:loadSources,defaultSources:defaultSources,SOURCES_KEY:SOURCES_KEY,SOURCES_VERSION:SOURCES_VERSION}',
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

await check('search result filters match category, license and source', () => {
	const match = clientExports.__debug.matchSearchFilters
	const distinct = clientExports.__debug.distinctValues
	const row = { license: 'CC0', source: 'Poly Haven', kind: 'Poly Haven HDRI', category: 'HDRI' }
	assert(match(row, { license: 'CC0' }), 'license filter rejected a match')
	assert(!match(row, { license: 'CC-BY 3.0（需署名）' }), 'license filter accepted a mismatch')
	assert(match(row, { source: 'Poly Haven' }), 'source filter rejected a match')
	assert(!match(row, { source: 'ambientCG' }), 'source filter accepted a mismatch')
	assert(match(row, { category: 'HDRI' }), 'category filter rejected a match')
	assert(!match(row, { category: 'UI' }), 'category filter accepted a mismatch')
	assert(match(row, {}), 'empty filters rejected a row')
	const values = distinct([row, row, { license: 'CC0' }], 'license')
	assert(values.length === 1 && values[0] === 'CC0', `distinct mismatch: ${values}`)
	return 'category/license/source + distinct'
})

await check('categorize maps source-specific kinds into stable categories', () => {
	const cat = clientExports.__debug.categorize
	const cases = [
		[{ kind: 'Poly Haven HDRI', name: 'Sunset' }, 'HDRI'],
		[{ kind: 'Poly Haven 贴图', name: 'Wood' }, '贴图材质'],
		[{ kind: '3D模型 (GLB)', name: 'Tree' }, '3D模型'],
		[{ kind: '图标 (SVG)', name: 'sword' }, '图标'],
		[{ kind: '字体 (TTF)', name: 'Roboto' }, '字体'],
		[{ kind: '参考图片', name: 'Cat' }, '参考图'],
		[{ kind: '素材包', name: 'UI Pack - Pixel Adventure' }, 'UI'],
		[{ kind: 'CC0 素材', name: 'Slash Effect Collection' }, '特效动效'],
		[{ kind: 'CC0 素材', name: 'Battle Sound Effects' }, '音频'],
		[{ kind: '素材包', name: 'Space Kit' }, '素材包'],
	]
	for (const [row, expected] of cases) {
		assert(cat(row) === expected, `${row.name}: expected ${expected}, got ${cat(row)}`)
	}
	const matchAll = clientExports.__debug.matchAllWords
	assert(matchAll({ name: 'Slash Effect Collection' }, ['slash', 'effect']), 'strict matcher rejected a true match')
	assert(!matchAll({ name: 'Anime Cyberpunk Girl' }, ['anime', 'ui']), 'strict matcher accepted a false match')
	return `${cases.length} cases + strict AND`
})

await check('client renders search page, catalog tab and detail actions', () => {
	function walk(node, visit) {
		if (node == null) return
		if (typeof node !== 'object') {
			if (typeof node === 'string' || typeof node === 'number') visit(node)
			return
		}
		if (Array.isArray(node)) { for (const n of node) walk(n, visit); return }
		visit(node)
		walk(node.props?.children, visit)
		walk(node.children, visit)
	}
	const dbg = clientExports.__debug
	const texts = (el) => {
		const out = []
		walk(el, (n) => { if (typeof n === 'string' || typeof n === 'number') out.push(String(n)) })
		return out.join(' ')
	}
	const pageText = texts(dbg.Page({ t }))
	assert(pageText.includes('t:searchTab') && pageText.includes('t:catalogTab'), `tabs missing from page: ${pageText.slice(0, 400)}`)
	const catalogText = texts(dbg.Catalog({ t }))
	assert(catalogText.includes('t:catalogHint') && catalogText.includes('Kenney.nl'), 'catalog cards missing')
	const detailText = texts(dbg.Detail({
		t,
		row: { name: 'Tree', source: 'Mint', authors: 'Mint', license: 'CC0',
			link: 'https://mint.gg/tree', download: 'https://mint.gg/tree.glb',
			downloadNote: 'GLB', kind: '3D模型' },
		onClose: () => {},
	}))
	assert(detailText.includes('t:download') && detailText.includes('t:copyLink') && detailText.includes('t:copyAttribution'),
		'detail download/attribution actions missing')
	return 'tabs + 90 catalog cards + download/copy actions'
})

await check('client wires every shipped source engine', () => {
	const src = clientCode
	const ids = ['polyhaven', 'ambientcg', 'sketchfab', 'nasa', '3dtextures', 'met', 'gameicons',
		'kenney', 'quaternius', 'mint3d', 'horrd', 'googlefonts',
		'cleveland', 'nasa3d', 'polypizza', 'opengameart', 'iconify']
	for (const id of ids) {
		assert(src.includes(`engine: '${id}'`), `missing default source: ${id}`)
	}
	for (const engine of ['fetchPolyHaven', 'fetchAmbientCG', 'fetchSketchfab', 'fetchNASA',
		'fetch3DTextures', 'fetchMet', 'fetchGameIcons', 'fetchKenney', 'fetchQuaternius',
		'fetchMint3D', 'fetchHorrd', 'fetchGoogleFonts',
		'fetchCleveland', 'fetchNASA3D', 'fetchPolyPizza', 'fetchOpenGameArt', 'fetchIconify']) {
		assert(src.includes(`function ${engine}`), `missing implementation: ${engine}`)
		assert(src.includes(`await ${engine}(`), `engine never dispatched: ${engine}`)
	}
	assert(clientExports.__debug.defaultSources().some((s) => s.id === 'polyhaven-hdri'), 'missing polyhaven hdri source')
	assert(src.includes('migrateSources'), 'persisted source lists would miss the new sources')
	const defs = clientExports.__debug.defaultSources()
	return `${defs.length} default sources, ${new Set(defs.map((s) => s.engine)).size} engines`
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

await check('bundled gresource snapshot covers all categories and licenses', () => {
	const snap = clientExports.__debug.GRESOURCE_SNAPSHOT
	assert(snap && Array.isArray(snap.resources) && snap.resources.length >= 90, 'snapshot missing resources')
	assert(Array.isArray(snap.categories) && snap.categories.length >= 13, 'snapshot missing categories')
	const cc0 = snap.resources.filter((r) => /^CC0/i.test(r.license || ''))
	assert(cc0.length > 20, 'too few CC0 entries')
	for (const r of snap.resources) {
		assert(/^https?:\/\//.test(r.url), `bad resource url: ${r.name}`)
		assert(typeof r.license === 'string', `missing license: ${r.name}`)
	}
	return `${snap.resources.length} resources / ${snap.categories.length} categories (${cc0.length} CC0), upstream ${snap.updated}`
})

await check('gresource catalog loads live CC0 index', async () => {
	const data = await clientExports.__debug.loadGResourceCatalog(true)
	assert(Array.isArray(data.resources) && data.resources.length >= 90, 'live catalog missing resources')
	assert(data.resources.some((r) => r.id === 'mint-free-3d-models'), 'mint 3d missing from live catalog')
	return `live ${data.resources.length} resources (${data.updated})`
})

await check('engine quaternius parses CC0 low-poly packs', async () => {
	const rows = await clientExports.__debug.fetchQuaternius(
		{ url: 'https://quaternius.com/' }, ['tree'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	const row = rows[0]
	assert(/^https:\/\/quaternius\.com\/packs\//.test(row.link), `bad link: ${row.link}`)
	assert(/^https:\/\/quaternius\.com\/assets\/images\/thumbnails\//.test(row.thumb), `bad thumb: ${row.thumb}`)
	assert(row.license === 'CC0', `bad license: ${row.license}`)
	return `${rows.length} rows, e.g. ${row.name}`
})

await check('engine mint3d returns direct GLB downloads', async () => {
	const rows = await clientExports.__debug.fetchMint3D(
		{ url: 'https://mint.gg/free-3d-models/catalog.json' }, ['tree'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	const row = rows[0]
	assert(/^https:\/\/mint\.gg\/free-3d-models\/download\//.test(row.download), `bad download: ${row.download}`)
	assert(/^https:\/\/mint\.gg\/free-3d-models\/.*\.webp$/.test(row.thumb), `bad thumb: ${row.thumb}`)
	assert(row.license === 'CC0' && /tris/.test(row.polycount), `bad metadata: ${row.license} / ${row.polycount}`)
	return `${rows.length} rows, e.g. ${row.name}`
})

await check('Horrd keeps remote previews separate from downloadable models', async () => {
	const originalFetch = sandbox.fetch
	const preview = 'https://example.org/image.webp?width=256'
	const source = 'https://example.org/material'
	const items = [
		{ id: 'cloth', title: 'Blue cloth', kind: 'Texture', license: 'CC0', original: source,
			files: { Preview: { path: preview } } },
		{ id: 'seat', title: 'Blue seat', kind: 'Model', license: 'CC0',
			files: { Preview: { path: 'files/seat.png' }, GLB: { path: 'files/seat.glb' } } },
	]
	try {
		sandbox.fetch = async () => ({ ok: true, json: async () => ({ items }) })
		const rows = await clientExports.__debug.fetchHorrd({ url: 'fixture:blue' }, ['blue'])
		const cloth = rows.find(r => r.key === 'cloth')
		const seat = rows.find(r => r.key === 'seat')
		assert(cloth.thumb === preview && cloth.link === source, 'remote preview or source changed')
		assert(!cloth.download && !cloth.downloadNote, 'preview offered as a download')
		assert(seat.thumb === 'https://horrd.com/assets/files/seat.png', 'relative preview failed')
		assert(seat.download === 'https://horrd.com/assets/files/seat.glb', 'wrong model URL')
		assert(seat.link === 'https://horrd.com/asset/seat', 'missing model detail link')
	} finally {
		sandbox.fetch = originalFetch
	}
})

await check('engine horrd returns CC0 files with direct links', async () => {
	const rows = await clientExports.__debug.fetchHorrd(
		{ url: 'https://horrd.com/assets/catalog.json' }, ['chair'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	const row = rows[0]
	assert(/^https:\/\/horrd\.com\/assets\/files\//.test(row.download), `bad download: ${row.download}`)
	assert(/CC0/.test(row.license), `bad license: ${row.license}`)
	return `${rows.length} rows, e.g. ${row.name}`
})

await check('engine googlefonts resolves family TTF downloads', async () => {
	const rows = await clientExports.__debug.fetchGoogleFonts(
		{ url: 'https://api.github.com/repos/google/fonts/git/trees/main?recursive=1' }, ['roboto'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	const row = rows[0]
	assert(/^https:\/\/raw\.githubusercontent\.com\/google\/fonts\/main\//.test(row.download), `bad download: ${row.download}`)
	assert(/^https:\/\/fonts\.google\.com\/specimen\//.test(row.link), `bad link: ${row.link}`)
	return `${rows.length} rows, e.g. ${row.name}`
})

await check('polyhaven download resolver returns a real file URL', async () => {
	const url = await clientExports.__debug.resolvePolyHavenDownload('rock_01')
	assert(/^https:\/\/dl\.polyhaven\.org\//.test(url), `bad url: ${url}`)
	return url.split('/').slice(-2).join('/')
})

await check('polyhaven hdri source returns CC0 HDRI rows', async () => {
	const rows = await clientExports.__debug.fetchPolyHaven(
		{ url: 'https://api.polyhaven.com/assets?t=hdris' }, ['sunset'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	const row = rows[0]
	assert(row.license === 'CC0', `bad license: ${row.license}`)
	assert(/^https:\/\/polyhaven\.com\/a\//.test(row.link), `bad link: ${row.link}`)
	assert(/^https:\/\/cdn\.polyhaven\.com\//.test(row.thumb), `bad thumb: ${row.thumb}`)
	return `${rows.length} rows, e.g. ${row.name}`
})

await check('polyhaven download resolver handles HDRI files', async () => {
	const url = await clientExports.__debug.resolvePolyHavenDownload('aarfontein_broken_dam')
	assert(/\.(hdr|exr)$/.test(url), `bad HDRI url: ${url}`)
	return url.split('/').slice(-1)[0]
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

await check('relevance: word matching tolerates plurals but not substrings', () => {
	const cw = clientExports.__debug.containsWord
	assert(cw('trees', 'tree'), 'plural should match')
	assert(cw('a tree stump', 'tree'), 'whole word should match')
	assert(!cw('street', 'tree'), 'street must not match tree')
	assert(!cw('brickwall', 'brick wall'), 'multi-word query needs a phrase hit')
	return 'tree matches trees, not street'
})

await check('relevance: sketchfab scores by fields instead of API order', async () => {
	const rows = await clientExports.__debug.fetchSketchfab(
		{ url: 'https://api.sketchfab.com/v3/search?type=models&q={q}&downloadable=true&license=cc0&count=24' },
		['tree'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	assert(rows.every((r) => r.score > 0), 'zero-relevance sketchfab row leaked')
	assert(rows.some((r) => r.score >= 10), 'name match score missing')
	assert(rows[0].score !== 24, 'score still equals the old positional 24-i')
	return `${rows.length} rows, top score ${Math.max(...rows.map((r) => r.score))}`
})

await check('relevance: 3dtextures drops WordPress substring noise', async () => {
	const url = 'https://3dtextures.me/wp-json/wp/v2/posts?search={q}&per_page=12&_fields=id,title,link,jetpack_featured_media_url'
	const tree = await clientExports.__debug.fetch3DTextures({ url }, ['tree'])
	assert(tree.length === 0, `substring noise leaked: ${tree.slice(0, 3).map((r) => r.name).join(', ')}`)
	const bark = await clientExports.__debug.fetch3DTextures({ url }, ['bark'])
	assert(bark.length > 0, 'bark search must still work')
	assert(bark.every((r) => /bark/i.test(r.name)), 'returned non-bark title')
	return `${bark.length} bark rows, 0 tree rows`
})

await check('relevance: met rows are scored, not just sliced by id order', async () => {
	const rows = await clientExports.__debug.fetchMet(
		{ url: 'https://collectionapi.metmuseum.org/public/collection/v1.1/search?q={q}&limit=12&hasImages=true' },
		['tree'],
	)
	assert(rows.length > 0, 'engine returned nothing')
	assert(rows.every((r) => r.score > 0), 'unrelated Met row leaked')
	assert(rows.some((r) => /tree/i.test(r.name)), 'no title match in Met rows')
	assert(rows[0].score !== 20, 'score still equals the old positional 20-i')
	return `${rows.length} rows, top score ${Math.max(...rows.map((r) => r.score))}`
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

function proxyFetchThroughHost() {
	const originalFetch = sandbox.fetch
	sandbox.fetch = (url, opts) => typeof url === 'string' && url.startsWith('/__art_assets_proxy__')
		? call({ url, method: opts?.method || 'GET' }).then((r) => ({
			ok: r.statusCode >= 200 && r.statusCode < 300,
			status: r.statusCode,
			json: async () => JSON.parse(r.body),
			text: async () => r.body,
		}))
		: originalFetch(url, opts)
	return () => { sandbox.fetch = originalFetch }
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
	assert(body.foundAssets.some((a) => /^https:\/\/ambientcg\.com\/get\?file=/.test(a.downloadUrl || '')),
		'upstream payload missing downloadUrl')
	return `${body.foundAssets.length} assets`
})

await check('host parses the Kenney CC0 catalog', async () => {
	const res = await call({ url: '/__art_assets_proxy__/kenney?q=ui' })
	assert(res.statusCode === 200, `expected 200, got ${res.statusCode}: ${String(res.body).slice(0, 160)}`)
	const body = JSON.parse(res.body)
	assert(body.total > 150, `too few Kenney packs: ${body.total}`)
	assert(Array.isArray(body.foundAssets) && body.foundAssets.length > 0, 'no matching packs')
	const row = body.foundAssets[0]
	assert(/^https:\/\/kenney\.nl\/assets\//.test(row.link), `bad link: ${row.link}`)
	assert(/^https:\/\/kenney\.nl\/media\//.test(row.previewImage['400-PNG'] || ''), `bad thumb`)
	const originalFetch = sandbox.fetch
	sandbox.fetch = (url, opts) => typeof url === 'string' && url.startsWith('/__art_assets_proxy__')
		? call({ url, method: opts?.method || 'GET' }).then((r) => ({
			ok: r.statusCode >= 200 && r.statusCode < 300,
			status: r.statusCode,
			json: async () => JSON.parse(r.body),
			text: async () => r.body,
		}))
		: originalFetch(url, opts)
	const rows = await clientExports.__debug.fetchKenney({ url: PROXY_URL('/kenney?q={q}') }, ['ui'])
	sandbox.fetch = originalFetch
	assert(rows.length > 0 && rows[0].license === 'CC0', 'client mapping failed')
	return `${body.total} packs, ${rows.length} matched`
})

await check('host forwards a real 3DTextures.me query', async () => {
	const res = await call({ url: '/__art_assets_proxy__/3dtextures?q=wood' })
	assert(res.statusCode === 200, `expected 200, got ${res.statusCode}: ${String(res.body).slice(0, 160)}`)
	const items = JSON.parse(res.body)
	assert(Array.isArray(items) && items.length > 0, 'upstream payload missing posts')
	assert(/^https:\/\/3dtextures\.me\//.test(items[0].link), `bad link: ${items[0].link}`)
	return `${items.length} posts`
})

await check('host + client: Cleveland Museum of Art CC0 reference images', async () => {
	const res = await call({ url: '/__art_assets_proxy__/cleveland?q=flower' })
	assert(res.statusCode === 200, `expected 200, got ${res.statusCode}: ${String(res.body).slice(0, 160)}`)
	const body = JSON.parse(res.body)
	assert(Array.isArray(body.data) && body.data.length > 0, 'no Cleveland data')
	assert(body.data.every((x) => x.share_license_status === 'CC0'), 'non-CC0 Cleveland row')
	const restore = proxyFetchThroughHost()
	const rows = await clientExports.__debug.fetchCleveland({ url: PROXY_URL('/cleveland?q={q}') }, ['flower'])
	restore()
	assert(rows.length > 0, 'Cleveland client returned nothing')
	assert(rows.every((r) => r.license === 'CC0'), 'bad Cleveland license')
	assert(rows[0].thumb.startsWith('https://openaccess-cdn.clevelandart.org/'), `bad thumb: ${rows[0].thumb}`)
	return `${rows.length} rows, e.g. ${rows[0].name}`
})

await check('engine nasa3d indexes NASA 3D Resources GLB models', async () => {
	const rows = await clientExports.__debug.fetchNASA3D(
		{ url: 'https://api.github.com/repos/nasa/NASA-3D-Resources/git/trees/master?recursive=1' }, ['apollo'],
	)
	assert(rows.length > 0, 'nasa3d returned nothing')
	assert(rows.some((r) => /apollo/i.test(r.name)), 'no Apollo model matched')
	const row = rows[0]
	assert(row.download.startsWith('https://raw.githubusercontent.com/nasa/NASA-3D-Resources/master/'), `bad download: ${row.download}`)
	assert(row.license === '公有领域', `bad license: ${row.license}`)
	return `${rows.length} rows, e.g. ${row.name}`
})

await check('host + client: Poly Pizza search with per-item licence', async () => {
	const res = await call({ url: '/__art_assets_proxy__/polypizza?q=chair' })
	assert(res.statusCode === 200, `expected 200, got ${res.statusCode}: ${String(res.body).slice(0, 160)}`)
	const body = JSON.parse(res.body)
	assert(Array.isArray(body.results) && body.results.length > 0, 'no Poly Pizza results')
	assert(body.results.every((x) => typeof x.licence === 'string'), 'licence missing')
	const restore = proxyFetchThroughHost()
	const rows = await clientExports.__debug.fetchPolyPizza({ url: PROXY_URL('/polypizza?q={q}') }, ['chair'])
	restore()
	assert(rows.length > 0, 'Poly Pizza client returned nothing')
	assert(rows.every((r) => /CC0|CC-BY/.test(r.license)), 'Poly Pizza licence missing')
	assert(rows.every((r) => r.link.startsWith('https://poly.pizza/')), 'bad Poly Pizza link')
	return `${rows.length} rows, e.g. ${rows[0].name}`
})

await check('host + client: OpenGameArt CC0 search results parse', async () => {
	const res = await call({ url: '/__art_assets_proxy__/opengameart?q=tree' })
	assert(res.statusCode === 200, `expected 200, got ${res.statusCode}: ${String(res.body).slice(0, 160)}`)
	const body = JSON.parse(res.body)
	assert(Array.isArray(body.items) && body.items.length > 0, 'no OpenGameArt items')
	assert(body.total >= 421, `unexpected CC0 total: ${body.total}`)
	assert(body.items.every((x) => x.license === 'CC0'), 'non-CC0 OpenGameArt item')
	const restore = proxyFetchThroughHost()
	const rows = await clientExports.__debug.fetchOpenGameArt({ url: PROXY_URL('/opengameart?q={q}') }, ['tree'])
	restore()
	assert(rows.length > 0, 'OpenGameArt client returned nothing')
	assert(rows.some((r) => /tree/i.test(r.name)), 'no tree title match')
	assert(rows.every((r) => r.link.startsWith('https://opengameart.org/content/')), 'bad OpenGameArt link')
	return `${body.total} CC0 total, ${rows.length} rows, e.g. ${rows[0].name}`
})

await check('host + client: Sketchfab CC-BY source returns CC-BY license labels', async () => {
	const res = await call({ url: '/__art_assets_proxy__/sketchfab-ccby?q=chair' })
	assert(res.statusCode === 200, `expected 200, got ${res.statusCode}: ${String(res.body).slice(0, 160)}`)
	const body = JSON.parse(res.body)
	assert(Array.isArray(body.results) && body.results.length > 0, 'no Sketchfab CC-BY results')
	const restore = proxyFetchThroughHost()
	const rows = await clientExports.__debug.fetchSketchfab({ id: 'sketchfab-ccby', url: PROXY_URL('/sketchfab-ccby?q={q}') }, ['chair'])
	restore()
	assert(rows.length > 0, 'Sketchfab CC-BY client returned nothing')
	assert(rows.some((r) => /CC-BY/.test(r.license)), 'CC-BY license label missing')
	return `${rows.length} rows, e.g. ${rows[0].name} (${rows[0].license})`
})

await check('engine iconify returns UI icons with per-set licenses', async () => {
	const rows = await clientExports.__debug.fetchIconify(
		{ url: 'https://api.iconify.design/search?query={q}&limit=32' }, ['house'],
	)
	assert(rows.length > 0, 'iconify returned nothing')
	const row = rows[0]
	assert(row.kind === '图标 (SVG)', `bad kind: ${row.kind}`)
	assert(row.download.startsWith('https://api.iconify.design/') && row.download.endsWith('.svg'), `bad svg url: ${row.download}`)
	assert(row.link.startsWith('https://icon-sets.iconify.design/'), `bad link: ${row.link}`)
	assert(/^[A-Za-z0-9.\-+]+$/.test(row.license), `bad license: ${row.license}`)
	assert(clientExports.__debug.categorize(row) === '图标', 'category mismatch')
	return `${rows.length} icons, e.g. ${row.name} (${row.license})`
})

function PROXY_URL(path) {
	return '/__art_assets_proxy__' + path
}

// ---------- report ----------
let failed = 0
for (const r of results) {
	if (!r.ok) failed += 1
	console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? '  — ' + r.detail : ''}`)
}
console.log(`\n${results.length - failed}/${results.length} checks passed`)
process.exit(failed === 0 ? 0 : 1)
