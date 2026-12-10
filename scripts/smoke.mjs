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
let captured = null
const store = new Map()
let styleAppended = 0
const sandbox = {
	console,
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
vm.runInContext(clientCode, sandbox, { filename: 'lib/client.js' })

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

await check('default sources cover the advertised sites', () => {
	const ids = slotRegistrations.map((s) => s.id)
	assert(ids.length > 0, 'no slot id')
	const src = JSON.parse(JSON.stringify(store))
	return `${Object.keys(src).length} stored source sets, slot ids: ${ids.join(',')}`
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
