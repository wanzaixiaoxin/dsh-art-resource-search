/**
 * Host half for the art-asset search plugin.
 * Registers a same-origin proxy so the browser can reach APIs that lack CORS
 * (ambientCG, Sketchfab). Only whitelisted targets are forwarded.
 */
function apply(ctx) {
	const webServer = ctx.webServer
	if (!webServer || typeof webServer.register !== 'function') return

	const ROUTE = '/__art_assets_proxy__'
	const ALLOWED = {
		ambientcg: (q) => 'https://ambientcg.com/api/v2/full_json?q=' + encodeURIComponent(q) + '&limit=40&include=previewData,labelData,statisticsData',
		sketchfab: (q) => 'https://api.sketchfab.com/v3/search?type=models&q=' + encodeURIComponent(q) + '&downloadable=true&license=cc0&count=24',
		nasa: (q) => 'https://images-api.nasa.gov/search?q=' + encodeURIComponent(q) + '&media_type=image&page_size=24',
	}

	/** Send a JSON error response. */
	function json(res, status, obj) {
		res.statusCode = status
		res.setHeader('Content-Type', 'application/json; charset=utf-8')
		res.end(JSON.stringify(obj))
	}

	const handler = async (req, res) => {
		try {
			let url = req.url || ''
			const mark = url.indexOf(ROUTE)
			const tail = mark >= 0 ? url.slice(mark + ROUTE.length) : ''
			// Expected: /__art_assets_proxy__/ambientcg?q=...  (path prefix route)
			const m = tail.match(/^\/([a-z0-9_-]+)\?q=(.*)$/)
			if (!m) { json(res, 400, { error: 'bad proxy path' }); return }
			const source = m[1]
			let q = ''
			try { q = decodeURIComponent(m[2]) } catch (_) { q = m[2] }
			if (req.method !== 'GET') { json(res, 405, { error: 'method not allowed' }); return }
			if (q.length > 200) { json(res, 400, { error: 'query too long' }); return }
			const build = ALLOWED[source]
			if (!build) { json(res, 400, { error: 'source not allowed: ' + source }); return }
			const target = build(q)
			// Fetch from the Host side (no CORS restriction) with a timeout.
			const controller = new AbortController()
			const timer = setTimeout(() => controller.abort(), 20000)
			let upstream
			try {
				upstream = await fetch(target, {
					signal: controller.signal,
					headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' },
				})
			} finally {
				clearTimeout(timer)
			}
			if (!upstream.ok) { json(res, 502, { error: 'upstream HTTP ' + upstream.status }); return }
			const text = await upstream.text()
			res.statusCode = 200
			res.setHeader('Content-Type', 'application/json; charset=utf-8')
				res.end(text)
		} catch (error) {
			json(res, 500, { error: String(error && error.message ? error.message : error) })
		}
	}

	ctx.effect(() => webServer.register({ kind: 'prefix', path: ROUTE, handler }), 'art-search: proxy route')
}

export const inject = ['webServer']
export { apply }
