/**
 * Host half for the art-asset search plugin.
 * Registers a same-origin proxy so the browser can reach APIs that lack CORS
 * (ambientCG, Sketchfab, NASA, Kenney). Only whitelisted targets are forwarded.
 */
function apply(ctx) {
	const webServer = ctx.webServer
	if (!webServer || typeof webServer.register !== 'function') return

	const ROUTE = '/__art_assets_proxy__'
	const KENNEY_TTL = 30 * 60 * 1000
	let kenneyCache = { at: 0, items: [] }

	function decodeHtml(s) {
		return String(s || '')
			.replace(/&#x([0-9a-fA-F]+);/g, (_, d) => String.fromCharCode(parseInt(d, 16)))
			.replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
			.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
			.replace(/&apos;/g, "'").replace(/&amp;/g, '&')
	}

	function pickAmbientDownload(asset) {
		const folders = asset.downloadFolders && asset.downloadFolders.default
		const categories = folders && folders.downloadFiletypeCategories
		const zips = categories && categories.zip && categories.zip.downloads
		if (!Array.isArray(zips) || !zips.length) return ''
		const wanted = zips.find((d) => d && /2K-JPG/i.test(d.attribute || ''))
			|| zips.find((d) => d && /1K-JPG/i.test(d.attribute || ''))
			|| zips[0]
		return (wanted && (wanted.downloadLink || wanted.fullDownloadPath)) || ''
	}

	/** Kenney has no public JSON API and no CORS; parse its paginated asset pages server-side. */
	async function fetchKenneyCatalog() {
		if (kenneyCache.items.length && Date.now() - kenneyCache.at < KENNEY_TTL) return kenneyCache.items
		const pages = await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(async (n) => {
			const url = n === 1 ? 'https://kenney.nl/assets' : `https://kenney.nl/assets/page:${n}`
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('kenney upstream HTTP ' + r.status)
			return r.text()
		}))
		const items = []
		for (const html of pages) {
			const chunks = html.split("<div class='asset'>").slice(1)
			for (const chunk of chunks) {
				const link = (chunk.match(/href='(https:\/\/kenney\.nl\/assets\/[^']+)'/) || [])[1]
				const title = (chunk.match(/<h2><a href='[^']+'>([^<]+)<\/a><\/h2>/) || [])[1]
				const thumb = (chunk.match(/<img src="([^"]+)"/) || [])[1]
				if (!link || !title) continue
				// Kenney HTML-escapes some URLs (e.g. &#x3A;&#x2F;&#x2F; for ://).
				const safeThumb = thumb ? decodeHtml(thumb) : ''
				const plain = decodeHtml(chunk)
				const tags = []
				for (const prefix of ['category', 'series', 'tag']) {
					const re = new RegExp(prefix + ':([^"\'\\s<>]+)', 'g')
					let m
					while ((m = re.exec(plain)) !== null) {
						const value = decodeHtml(m[1]).trim()
						if (value && tags.indexOf(value) === -1) tags.push(value)
					}
				}
				const slug = link.replace(/\/+$/, '').split('/').pop()
				items.push({
					assetId: slug,
					displayName: decodeHtml(title),
					tags,
					previewImage: safeThumb ? { '400-PNG': safeThumb } : {},
					link,
					downloadUrl: '',
					description: 'Kenney.nl CC0 素材包：' + tags.join(' · '),
				})
			}
		}
		kenneyCache = { at: Date.now(), items }
		return items
	}

	const ALLOWED = {
		ambientcg: async (q) => {
			const url = 'https://ambientcg.com/api/v2/full_json?q=' + encodeURIComponent(q)
				+ '&limit=40&include=previewData,labelData,statisticsData,downloadData'
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('upstream HTTP ' + r.status)
			const data = await r.json()
			if (Array.isArray(data.foundAssets)) {
				for (const asset of data.foundAssets) {
					asset.downloadUrl = pickAmbientDownload(asset)
					delete asset.downloadFolders
				}
			}
			return data
		},
		sketchfab: async (q) => {
			const url = 'https://api.sketchfab.com/v3/search?type=models&q=' + encodeURIComponent(q)
				+ '&downloadable=true&license=cc0&count=24'
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('upstream HTTP ' + r.status)
			return r.json()
		},
		'sketchfab-ccby': async (q) => {
			const url = 'https://api.sketchfab.com/v3/search?type=models&q=' + encodeURIComponent(q)
				+ '&downloadable=true&license=by&count=24'
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('upstream HTTP ' + r.status)
			return r.json()
		},
		nasa: async (q) => {
			const url = 'https://images-api.nasa.gov/search?q=' + encodeURIComponent(q)
				+ '&media_type=image&page_size=24'
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('upstream HTTP ' + r.status)
			return r.json()
		},
		cleveland: async (q) => {
			const url = 'https://openaccess-api.clevelandart.org/api/artworks/?q=' + encodeURIComponent(q)
				+ '&limit=12&cc0=1'
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('upstream HTTP ' + r.status)
			return r.json()
		},
		polypizza: async (q) => {
			const url = 'https://poly.pizza/api/search/' + encodeURIComponent(q)
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('upstream HTTP ' + r.status)
			return r.json()
		},
		opengameart: async (q) => {
			const url = 'https://opengameart.org/art-search-advanced?keys=' + encodeURIComponent(q)
				+ '&field_art_licenses_tid%5B%5D=4'
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('upstream HTTP ' + r.status)
			const html = await r.text()
			const chunks = html.split('<div class="views-row').slice(1)
			const items = []
			for (const chunk of chunks) {
				const link = (chunk.match(/<span class="art-preview-title"><a href="([^"]+)"/) || [])[1]
				const name = (chunk.match(/<span class="art-preview-title"><a[^>]*>([^<]+)<\/a>/) || [])[1]
				const thumb = (chunk.match(/<img src='([^']+)'/) || [])[1] || ''
				if (!link || !name) continue
				items.push({
					id: link,
					name: decodeHtml(name).trim(),
					link: 'https://opengameart.org' + link,
					thumb,
					license: 'CC0',
				})
			}
			const total = (html.match(/Displaying[^<]*of\s*([\d,]+)/) || [])[1] || String(items.length)
			return { items, total: parseInt(total.replace(/,/g, ''), 10) }
		},
		'3dtextures': async (q) => {
			const url = 'https://3dtextures.me/wp-json/wp/v2/posts?search=' + encodeURIComponent(q)
				+ '&per_page=12&_fields=id,title,link,jetpack_featured_media_url'
			const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (DSH art-asset search)' } })
			if (!r.ok) throw new Error('upstream HTTP ' + r.status)
			return r.json()
		},
		kenney: async (q) => {
			const all = await fetchKenneyCatalog()
			const words = q.toLowerCase().split(/\s+/).filter(Boolean)
			const matched = words.length
				? all.filter((a) => {
					const hay = (a.displayName + ' ' + (a.tags || []).join(' ')).toLowerCase()
					return words.every((w) => hay.includes(w))
				})
				: all
			return { foundAssets: matched.slice(0, 40), total: all.length }
		},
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
			// Fetch from the Host side (no CORS restriction) with a timeout.
			const controller = new AbortController()
			const timer = setTimeout(() => controller.abort(), 30000)
			let upstream
			try {
				upstream = await build(q)
			} finally {
				clearTimeout(timer)
			}
			res.statusCode = 200
			res.setHeader('Content-Type', 'application/json; charset=utf-8')
			res.end(JSON.stringify(upstream))
		} catch (error) {
			json(res, 500, { error: String(error && error.message ? error.message : error) })
		}
	}

	ctx.effect(() => webServer.register({ kind: 'prefix', path: ROUTE, handler }), 'art-search: proxy route')
}

export const inject = ['webServer']
export { apply }
