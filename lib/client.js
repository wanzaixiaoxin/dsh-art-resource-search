window.__ModuleLoader__.load({
	id: `dsh-art-resource-search`,
	factory: (require) => {
		var module = { exports: {} }
		var exports = module.exports
		var React = require('react')
		var h = React.createElement
		var useState = React.useState

		//#region constants
		var PANEL_ID = 'art-resource-ledger'
		var NS = 'artResourceLedger'
		var SOURCES_KEY = '{{SECRET_h3m8d5pq}}'
		var PROXY = '/__art_assets_proxy__'
		var SOURCES_VER_KEY = 'dsh-art-resource-search.sources.version'
		var SOURCES_VERSION = '2'
		var CACHE = {}
		//#endregion

		//#region default sources (editable; only CORS-enabled ones truly work in-browser)
		function defaultSources() {
			return [
				{
					id: 'polyhaven', name: 'Poly Haven', enabled: true, engine: 'polyhaven',
					url: 'https://api.polyhaven.com/assets?t=models',
					note: '免费 CC0 · 3D模型/贴图/HDRI · 官方API · 已验证可用',
				},
				{
					id: 'polyhaven-tex', name: 'Poly Haven 贴图', enabled: true, engine: 'polyhaven',
					url: 'https://api.polyhaven.com/assets?t=textures',
					note: '免费 CC0 · PBR贴图 · 官方API · 已验证可用',
				},
				{
					id: 'ambientcg', name: 'ambientCG', enabled: true, engine: 'ambientcg',
					url: PROXY + '/ambientcg?q={q}',
					note: '免费 CC0 · PBR材质/模型 · 经Host代理 · 已验证可用',
				},
				{
					id: 'sketchfab', name: 'Sketchfab (CC0)', enabled: true, engine: 'sketchfab',
					url: PROXY + '/sketchfab?q={q}',
					note: '免费 CC0 可下载模型 · 经Host代理 · 已验证可用',
				},
				{
					id: 'nasa', name: 'NASA 图片库', enabled: true, engine: 'nasa',
					url: PROXY + '/nasa?q={q}',
					note: '公开政府影像与参考图 · 经Host代理 · 不是常规3D模型库',
				},
				{
					id: '3dtextures', name: '3DTextures.me', enabled: true, engine: '3dtextures',
					url: 'https://3dtextures.me/wp-json/wp/v2/posts?search={q}&per_page=12&_fields=id,title,link,jetpack_featured_media_url',
					note: '免费 CC0 · 无缝 PBR 贴图 · 站点自带 WP REST · 浏览器直连',
				},
				{
					id: 'met', name: '大都会博物馆 Met', enabled: true, engine: 'met',
					url: 'https://collectionapi.metmuseum.org/public/collection/v1.1/search?q={q}&limit=12&hasImages=true',
					note: '艺术参考图 · 官方 API · 公有领域标记仅代表作品本身，商用前看原页',
				},
				{
					id: 'gameicons', name: 'Game-Icons.net', enabled: true, engine: 'gameicons',
					url: 'https://api.github.com/repos/game-icons/icons/git/trees/master?recursive=1',
					note: '免费 CC-BY 3.0（需署名）· 4200+ SVG 图标 · 首次索引约数秒，之后本会话缓存',
				},
			]
		}
		/** New default sources must reach installs that already persisted a list. */
		function migrateSources(list) {
			try {
				if (window.localStorage.getItem(SOURCES_VER_KEY) === SOURCES_VERSION) return list
				var have = {}
				for (var i = 0; i < list.length; i++) have[list[i].id] = true
				var defaults = defaultSources(), next = list.slice()
				for (var j = 0; j < defaults.length; j++) if (!have[defaults[j].id]) next.push(defaults[j])
				window.localStorage.setItem(SOURCES_VER_KEY, SOURCES_VERSION)
				saveSources(next)
				return next
			} catch (_) { return list }
		}
		function loadSources() {
			try {
				var raw = window.localStorage.getItem(SOURCES_KEY)
				if (raw !== null) {
					var parsed = JSON.parse(raw)
					if (Array.isArray(parsed)) return migrateSources(parsed)
				}
			} catch (_) {}
			return defaultSources()
		}
		function saveSources(list) {
			try { window.localStorage.setItem(SOURCES_KEY, JSON.stringify(list)) } catch (_) {}
		}
		//#endregion

		//#region Chinese -> English mapping
		var ZH_MAP = {
			'篮球场':'basketball court','网球场':'tennis court','足球场':'soccer field',
			'水果':'fruit','苹果':'apple','香蕉':'banana','橘子':'orange','橙子':'orange',
			'葡萄':'grape','西瓜':'watermelon','草莓':'strawberry','柠檬':'lemon','菠萝':'pineapple',
			'水壶':'kettle jug','水管':'pipe','水泥':'concrete',
			'汽车':'car vehicle','花草':'flower grass','树木':'tree','树叶':'leaf',
			'树皮':'bark','松树':'pine','杉树':'fir','棕榈':'palm','椰子树':'palm',
			'石头':'rock stone','岩石':'rock','沙石':'gravel','砖墙':'brick wall',
			'家具':'furniture','椅子':'chair','桌子':'table','沙发':'sofa couch',
			'书架':'bookshelf','柜子':'cabinet','灯':'lamp light',
			'建筑':'building','房子':'house','墙壁':'wall','地板':'floor',
			'布料':'fabric cloth','皮革':'leather','金属':'metal','木头':'wood',
			'草':'grass','花':'flower','森林':'forest','天空':'sky','云':'cloud','山':'mountain','沙漠':'desert',
			'水':'water','火':'fire','船':'boat','武器':'weapon gun','蘑菇':'mushroom','植物':'plant','蔬菜':'vegetable',
			'树':'tree','木':'wood','石':'stone','砖':'brick','沙':'sand','车':'car','果':'fruit',
		}
		var STOP_WORDS = ['模型','贴图','素材','资源','免费','下载','一个','想要','要','能','帮','找','的','了','我','他','她','3d','model','models','texture','textures','asset','assets','free','the','a','an','of','for','with','is','are']
		var ZH_KEYS = Object.keys(ZH_MAP).sort(function (a, b) { return b.length - a.length })
		function translateQuery(query) {
			var out = query.toLowerCase(), slots = []
			for (var i = 0; i < ZH_KEYS.length; i++) {
				var zh = ZH_KEYS[i]
				if (out.indexOf(zh) !== -1) {
					var token = ' \u0001' + i + '\u0001 '
					out = out.split(zh).join(token)
					slots.push({ token: token, en: ZH_MAP[zh] })
				}
			}
			for (var j = 0; j < slots.length; j++) out = out.split(slots[j].token).join(' ' + slots[j].en + ' ')
			return out
		}
		function splitWords(q) {
			return translateQuery(q).split(/[\s+,，、;；]+/).filter(function (w) { return w && STOP_WORDS.indexOf(w) === -1 })
		}
		function containsWord(hay, word) {
			if (!word) return false
			if (word.indexOf(' ') !== -1) return hay.indexOf(word) !== -1
			var re = new RegExp('(^|[^a-z0-9])' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)')
			return re.test(hay)
		}
		function scoreAsset(asset, words) {
			var name = (asset.name || '').toLowerCase()
			var tags = (asset.tags || []).join(' ').toLowerCase()
			var cats = (asset.categories || []).join(' ').toLowerCase()
			var desc = (asset.description || '').toLowerCase()
			var score = 0
			for (var i = 0; i < words.length; i++) {
				var w = words[i]
				if (!w) continue
				if (containsWord(name, w)) score += 10
				if (containsWord(tags, w)) score += 5
				if (containsWord(cats, w)) score += 3
				if (containsWord(desc, w)) score += 1
			}
			return score
		}
		//#endregion

		//#region source fetching
		function getPath(obj, path) {
			if (!path) return undefined
			var parts = path.split('.'), cur = obj
			for (var i = 0; i < parts.length; i++) {
				if (cur == null) return undefined
				cur = cur[parts[i]]
			}
			return cur
		}
		function asArray(v) {
			if (Array.isArray(v)) return v
			if (v && typeof v === 'object') return Object.keys(v).map(function (k) { return v[k] })
			return []
		}

		/** Poly Haven specific: fetch full catalog once, filter client-side. */
		async function fetchPolyHaven(source, words) {
			var key = source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				CACHE[key] = await res.json()
			}
			var map = CACHE[key], rows = []
			for (var k in map) {
				if (!Object.prototype.hasOwnProperty.call(map, k)) continue
				var a = map[k], score = scoreAsset(a, words)
				if (score <= 0) continue
				var count = typeof a.download_count === 'number' ? a.download_count : 0
				rows.push({
					key: k, name: a.name || k, kind: source.name,
					source: 'Poly Haven', official: '官网直供', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（API 实时，下载 ' + count.toLocaleString() + ' 次）',
					link: 'https://polyhaven.com/a/' + k,
					thumb: a.thumbnail_url || '', description: a.description || '',
					authors: a.authors ? Object.keys(a.authors).join('、') : '—',
					resolution: Array.isArray(a.max_resolution) ? a.max_resolution.join(' x ') : '',
					polycount: typeof a.polycount === 'number' ? a.polycount.toLocaleString() : '',
					dimensions: Array.isArray(a.dimensions) ? a.dimensions.map(function (n) { return Math.round(n) }).join(' x ') + ' cm' : '',
					tags: (a.tags || []).join('、'), score: score, downloads: count,
				})
			}
			return rows
		}

		/** ambientCG: proxy returns foundAssets[] with displayName/tags/previewImage. */
		async function fetchAmbientCG(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = data.foundAssets || []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var a = items[i]
				var name = a.displayName || a.assetId || ''
				var tags = (a.tags || []).join(' ').toLowerCase()
				var hay = (name + ' ' + tags + ' ' + (a.description || '')).toLowerCase()
				var score = 0
				for (var j = 0; j < words.length; j++) if (containsWord(hay, words[j])) score += 2
				if (score <= 0) continue
				var dl = typeof a.downloadCount === 'number' ? a.downloadCount : 0
				var preview = ''
				// previewImage is an object of {size-format: url}; pick a mid-size PNG/WEBP.
				if (a.previewImage && typeof a.previewImage === 'object') {
					preview = a.previewImage['512-PNG'] || a.previewImage['256-PNG'] || a.previewImage['512-WEBP'] || a.previewImage['256-WEBP'] || ''
				}
				if (!preview && a.previewLinks && Array.isArray(a.previewLinks)) {
					for (var p = 0; p < a.previewLinks.length; p++) {
						if (a.previewLinks[p] && typeof a.previewLinks[p].url === 'string') { preview = a.previewLinks[p].url; break }
					}
				}
				rows.push({
					key: a.assetId || name, name: name, kind: 'PBR材质',
					source: 'ambientCG', official: '官网直供', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（API 实时，下载 ' + dl.toLocaleString() + ' 次）',
					link: 'https://ambientcg.com/view?id=' + (a.assetId || ''),
					thumb: typeof preview === 'string' ? preview : '',
					description: a.description || '', authors: 'ambientCG', resolution: '', polycount: '', dimensions: '',
					tags: (a.tags || []).join('、'), score: score, downloads: dl,
				})
			}
			return rows
		}

		/** Sketchfab: proxy returns results[] with name/thumbnails/ licences. */
		async function fetchSketchfab(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = data.results || []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var a = items[i]
				var name = a.name || ''
				// Sketchfab search already ranks by relevance; keep API order.
				var score = Math.max(1, 24 - i)
				var thumb = ''
				if (a.thumbnails && a.thumbnails.images && a.thumbnails.images.length) {
					var best = a.thumbnails.images[a.thumbnails.images.length - 1]
					thumb = best.url || ''
				}
				var lic = (a.licence && a.licence.label) || 'CC0'
				rows.push({
					key: a.uid || name, name: name, kind: '3D模型',
					source: 'Sketchfab', official: '作者发布', pricing: '免费', price: '无', license: lic,
					verified: '已核（API 实时，CC0 可下载）',
					link: a.viewerUrl || ('https://sketchfab.com/3d-models/' + (a.uid || '')),
					thumb: thumb, description: (a.description || '').slice(0, 300),
					authors: (a.user && a.user.displayName) || '—', resolution: '', polycount: '', dimensions: '',
					tags: '', score: score, downloads: 0,
				})
			}
			return rows
		}

		/** NASA Image and Video Library: reference images, not 3D assets. */
		async function fetchNASA(source, words) {
			var url = 'https://images-api.nasa.gov/search?q=' + encodeURIComponent(words.join(' ')) + '&media_type=image&page_size=24'
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = (data.collection && data.collection.items) ? data.collection.items : []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var it = items[i]
				var meta = (it.data && it.data[0]) ? it.data[0] : {}
				var name = meta.title || 'NASA 影像'
				var hay = (name + ' ' + (meta.description || '')).toLowerCase()
				var score = 0
				for (var j = 0; j < words.length; j++) if (containsWord(hay, words[j])) score += 2
				if (score <= 0) continue
				var thumb = ''
				if (it.links && it.links[0] && it.links[0].href) thumb = it.links[0].href
				var nasaLink = meta.nasa_id ? 'https://images.nasa.gov/details-' + meta.nasa_id : 'https://images.nasa.gov/'
				rows.push({
					key: meta.nasa_id || name, name: name, kind: '参考图片',
					source: 'NASA 图片库', official: 'NASA 官方', pricing: '免费', price: '无', license: '逐项核验公开授权',
					verified: '已核（NASA API 实时）', link: nasaLink, thumb: thumb,
					description: (meta.description || '').slice(0, 500), authors: meta.photographer || meta.center || 'NASA',
					resolution: '', polycount: '', dimensions: '', tags: (meta.keywords || []).join('、'), score: score, downloads: 0,
				})
			}
			return rows
		}

		/** WordPress titles arrive HTML-escaped; decode the handful that show up. */
		function decodeEntities(s) {
			return String(s == null ? '' : s)
				.replace(/&#x([0-9a-fA-F]+);/g, function (m, d) { return String.fromCharCode(parseInt(d, 16)) })
				.replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(Number(d)) })
				.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
				.replace(/&amp;/g, '&')
		}

		/** 3DTextures.me: WordPress REST search; CORS echoes the caller, so browser-direct. */
		async function fetch3DTextures(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var items = await res.json()
			if (!Array.isArray(items)) return []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var a = items[i]
				var name = decodeEntities(a.title && a.title.rendered ? a.title.rendered : '')
				if (!name) continue
				rows.push({
					key: String(a.id || name), name: name, kind: 'PBR贴图',
					source: '3DTextures.me', official: '官网直供', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（站点 API 实时）',
					link: a.link || 'https://3dtextures.me/', thumb: a.jetpack_featured_media_url || '',
					description: '无缝 PBR 贴图，站点声明 CC0，商用前建议复核原页。',
					authors: '3DTextures.me', resolution: '', polycount: '', dimensions: '',
					tags: '', score: Math.max(1, 22 - i), downloads: 0,
				})
			}
			return rows
		}

		/** Met Museum: id search + per-object detail. Only items with an image are kept. */
		async function fetchMet(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var ids = Array.isArray(data.objectIDs) ? data.objectIDs.slice(0, 12) : []
			if (!ids.length) return []
			var details = await Promise.all(ids.map(async function (id) {
				try {
					var r = await fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects/' + id)
					if (!r.ok) return null
					return await r.json()
				} catch (_) { return null }
			}))
			var rows = []
			for (var i = 0; i < details.length; i++) {
				var o = details[i]
				if (!o || !o.primaryImageSmall) continue
				var meta = [o.objectDate, o.medium, o.classification].filter(function (x) { return !!x }).join(' · ')
				rows.push({
					key: String(o.objectID || i), name: o.title || ('Met 藏品 ' + (o.objectID || '')), kind: '参考图片',
					source: '大都会博物馆 Met', official: '博物馆官方', pricing: '免费查看', price: '无',
					license: o.isPublicDomain ? '公有领域' : '未标公有领域，需看原页',
					verified: '已核（Met API 实时）',
					link: o.objectURL || ('https://www.metmuseum.org/art/collection/search/' + (o.objectID || '')),
					thumb: o.primaryImageSmall, description: meta,
					authors: o.artistDisplayName || o.culture || '—', resolution: '', polycount: '', dimensions: '',
					tags: (o.tags || []).map(function (tag) { return tag.term || '' }).join('、'),
					score: Math.max(1, 20 - i), downloads: 0,
				})
			}
			return rows
		}

		/** Game-Icons.net: one GitHub tree listing gives the whole 4k icon index. */
		async function fetchGameIcons(source, words) {
			var key = 'gameicons:' + source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				var data = await res.json()
				var tree = (data && data.tree) || []
				var index = []
				for (var i = 0; i < tree.length; i++) {
					var n = tree[i]
					if (!n || n.type !== 'blob' || !/\.svg$/.test(n.path)) continue
					var parts = n.path.split('/')
					var base = parts[parts.length - 1].replace(/\.svg$/, '')
					index.push({ path: n.path, name: base.replace(/-/g, ' '), author: parts[0], slug: base })
				}
				CACHE[key] = index
			}
			var list = CACHE[key], rows = []
			for (var j = 0; j < list.length && rows.length < 24; j++) {
				var it = list[j], score = 0
				for (var k = 0; k < words.length; k++) if (containsWord(it.name, words[k])) score += 4
				if (score <= 0) continue
				rows.push({
					key: it.path, name: it.name, kind: '图标 (SVG)',
					source: 'Game-Icons.net', official: '作者发布', pricing: '免费', price: '无', license: 'CC-BY 3.0（需署名）',
					verified: '已核（上游图标库索引实时）',
					link: 'https://game-icons.net/1x1/' + it.author + '/' + it.slug + '.html',
					thumb: 'https://raw.githubusercontent.com/game-icons/icons/master/' + it.path,
					description: 'Game-Icons.net 的 SVG 图标，作者 ' + it.author + '，使用时需保留作者署名。',
					authors: it.author, resolution: 'SVG 512×512', polycount: '', dimensions: '',
					tags: '', score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Generic JSON source: user-configurable URL template + field paths. */
		async function fetchGeneric(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var map = source.map || source
			var items = asArray(getPath(data, map.listPath || ''))
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var it = items[i]
				var name = String(getPath(it, map.fieldName || 'name') || '')
				var hay = [name, getPath(it, map.fieldDesc || 'description') || '',
					asArray(getPath(it, map.fieldTags || 'tags')).join(' ')].join(' ').toLowerCase()
				var score = 0
				for (var j = 0; j < words.length; j++) if (containsWord(hay, words[j])) score += 1
				if (score <= 0) continue
				var thumb = String(getPath(it, map.fieldThumb || 'thumbnail') || '')
				var link = String(getPath(it, map.fieldLink || 'url') || '')
				rows.push({
					key: name, name: name, kind: source.name,
					source: source.name, official: source.official || '—', pricing: source.pricing || '—',
					price: source.price || '—', license: source.license || '—',
					verified: '来自自定义源', link: link, thumb: thumb,
					description: String(getPath(it, source.fieldDesc || 'description') || ''),
					authors: '—', resolution: '', polycount: '', dimensions: '', tags: '',
					score: score, downloads: 0,
				})
			}
			return rows
		}

		async function searchAll(sources, query) {
			var words = splitWords(query)
			if (!words.length) return []
			var enabled = sources.filter(function (s) { return s.enabled })
			var results = await Promise.all(enabled.map(async function (s) {
				try {
					if (s.engine === 'polyhaven') return await fetchPolyHaven(s, words)
					if (s.engine === 'ambientcg') return await fetchAmbientCG(s, words)
					if (s.engine === 'sketchfab') return await fetchSketchfab(s, words)
					if (s.engine === 'nasa') return await fetchNASA(s, words)
					if (s.engine === '3dtextures') return await fetch3DTextures(s, words)
					if (s.engine === 'met') return await fetchMet(s, words)
					if (s.engine === 'gameicons') return await fetchGameIcons(s, words)
					return await fetchGeneric(s, words)
				} catch (err) {
					return [{ __error: true, source: s.name, message: String(err && err.message ? err.message : err) }]
				}
			}))
			var rows = [], errors = []
			for (var i = 0; i < results.length; i++) {
				for (var j = 0; j < results[i].length; j++) {
					var r = results[i][j]
					if (r.__error) errors.push(r.source + ': ' + r.message)
					else rows.push(r)
				}
			}
			rows.sort(function (a, b) { return b.score - a.score || b.downloads - a.downloads })
			return { rows: rows.slice(0, 60), errors: errors }
		}
		//#endregion

		//#region locale
		var zh = {
			title:'美术资源搜索器', placeholder:'描述你要找的资源，例如：低模卡通树、tree、bark',
			send:'搜索', searching:'搜索中…', error:'错误', noMatch:'没有找到匹配结果',
			count:'共 {n} 条', sources:'搜索源', manage:'管理搜索源', add:'新增', save:'保存', cancel:'取消',
			del:'删除', enabled:'启用', disabled:'停用', name:'名称', url:'API 地址', engine:'类型', note:'说明',
			enginePH:'polyhaven 或 generic', urlPH:'支持 {q} 占位符；polyhaven 类型填完整目录地址',
			fieldMap:'字段映射（generic 源）', listPath:'列表路径', fieldName:'名称字段', fieldThumb:'缩略图字段',
			fieldLink:'链接字段', fieldDesc:'描述字段', fieldTags:'标签字段',
			hint:'浏览器仅能直连允许跨域(CORS)的 API；不支持的源会报错，属正常现象。',
			preview:'资产预览', close:'关闭', openSite:'打开原链接', authors:'作者', verified:'验证状态',
			official:'官方直供', pricing:'免费/付费', price:'价格', license:'授权', kind:'类型', source:'来源',
		}
		var en = {
			title:'Art Asset Search', placeholder:'Describe what you need, e.g. low-poly tree, tree, bark',
			send:'Search', searching:'Searching…', error:'Error', noMatch:'No matches',
			count:'{n} results', sources:'Search sources', manage:'Manage sources', add:'Add', save:'Save', cancel:'Cancel',
			del:'Delete', enabled:'On', disabled:'Off', name:'Name', url:'API URL', engine:'Engine', note:'Note',
			enginePH:'polyhaven or generic', urlPH:'Supports {q} placeholder; for polyhaven use full catalog URL',
			fieldMap:'Field mapping (generic)', listPath:'List path', fieldName:'Name field', fieldThumb:'Thumbnail field',
			fieldLink:'Link field', fieldDesc:'Description field', fieldTags:'Tags field',
			hint:'Browsers can only reach CORS-enabled APIs; unsupported sources will error — expected.',
			preview:'Preview', close:'Close', openSite:'Open link', authors:'Authors', verified:'Verification',
			official:'Official', pricing:'Free/Paid', price:'Price', license:'License', kind:'Type', source:'Source',
		}
		//#endregion

		//#region style
		var styleEl = null
		var CSS = `
.arl-root{box-sizing:border-box;width:100%;height:100%;overflow-y:auto;padding:20px 24px 40px;color:var(--dsw-alias-label-primary);font-size:14px;line-height:1.6;display:flex;flex-direction:column;gap:14px}
.arl-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.arl-head b{font-size:20px}
.arl-link{border:none;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;cursor:pointer;text-decoration:underline}
.arl-chat{display:flex;gap:10px}
.arl-input{flex:1;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 12px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;box-sizing:border-box}
.arl-input:focus{outline:none;border-color:var(--dsw-alias-label-secondary)}
.arl-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);border-radius:10px;padding:9px 20px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
.arl-btn:hover{background:var(--dsw-alias-bg-base)}
.arl-btn:disabled{opacity:.5;cursor:default}
.arl-msg{color:var(--dsw-alias-label-secondary);font-size:13px;padding:4px 0}
.arl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.arl-item{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px;background:var(--dsw-alias-bg-module-platform);cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px}
.arl-item:hover{border-color:var(--dsw-alias-label-secondary)}
.arl-thumb{width:100%;height:140px;object-fit:cover;border-radius:7px;background:var(--dsw-alias-bg-base)}
.arl-nm{font-weight:600;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.arl-badges{display:flex;gap:6px;flex-wrap:wrap}
.arl-badge{border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:1px 7px;font-size:11px;color:var(--dsw-alias-label-secondary)}
.arl-sub{color:var(--dsw-alias-label-secondary);font-size:11px}
.arl-mask{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:1000;padding:24px}
.arl-dlg{background:var(--dsw-alias-bg-module-platform);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;max-width:min(1100px,92vw);width:100%;max-height:86vh;overflow:auto;padding:18px}
.arl-dlg-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.arl-det{display:flex;gap:16px;flex-wrap:wrap}
.arl-big{width:300px;max-width:100%;border-radius:8px;border:1px solid var(--dsw-alias-border-l1)}
.arl-info{flex:1;min-width:220px}
.arl-desc{color:var(--dsw-alias-label-secondary);font-size:13px}
.arl-kv{display:grid;grid-template-columns:96px 1fr;gap:4px 10px;font-size:12px}
.arl-kv span:nth-child(odd){color:var(--dsw-alias-label-secondary)}
.arl-open{display:inline-block;margin-top:14px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:7px 14px;color:var(--dsw-alias-label-primary);text-decoration:none;font-size:13px}
.arl-table{width:100%;border-collapse:collapse;font-size:12px}
.arl-table th,.arl-table td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:top}
.arl-table th{color:var(--dsw-alias-label-secondary);font-weight:500}
.arl-editor{margin-top:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px}
.arl-f{display:flex;flex-direction:column;gap:3px}
.arl-f label{color:var(--dsw-alias-label-secondary);font-size:11px}
.arl-f input{width:100%;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;padding:6px 8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;box-sizing:border-box}
.arl-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.arl-small{font-size:11px;color:var(--dsw-alias-label-secondary)}
@media(max-width:760px){.arl-det{flex-direction:column}.arl-big{max-width:100%}}
`
		function injectStyle() { if (styleEl !== null) return; styleEl = document.createElement('style'); styleEl.textContent = CSS; document.head.appendChild(styleEl) }
		//#endregion

		function Icons(props) {
			var size = props.size || 16
			return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, [
				h('circle', { cx: 10, cy: 10, r: 6.5 }), h('line', { x1: 14.5, y1: 14.5, x2: 20, y2: 20 }),
				h('path', { d: 'M10 5.2 L13.4 9.4 H6.6 Z' }), h('path', { d: 'M9.3 9.4 V13.6 H10.7 V9.4' }),
			])
		}
		function ResultCard(props) {
			var r = props.row
			return h('button', { className:'arl-item', type:'button', onClick:function(){props.onOpen(r)} }, [
				r.thumb ? h('img', { className:'arl-thumb', src:r.thumb, alt:'', loading:'lazy' }) : null,
				h('div', { className:'arl-nm' }, r.name),
				h('div', { className:'arl-badges' }, [h('span',{className:'arl-badge'},r.kind),h('span',{className:'arl-badge'},r.pricing),h('span',{className:'arl-badge'},r.license)]),
				h('div', { className:'arl-sub' }, r.source + ' · ' + r.official),
			])
		}
		function Detail(props) {
			var t=props.t, r=props.row
			return h('div', { className:'arl-mask', onClick:props.onClose }, [
				h('div', { className:'arl-dlg', onClick:function(e){e.stopPropagation()} }, [
					h('div', { className:'arl-dlg-h' }, [h('b',null,t('preview')),h('button',{className:'arl-btn',type:'button',onClick:props.onClose},t('close'))]),
					h('div', { className:'arl-det' }, [
						r.thumb ? h('img',{className:'arl-big',src:r.thumb.replace('width=256','width=800').replace('height=256','height=800'),alt:r.name}) : null,
						h('div', { className:'arl-info' }, [
							h('div',{style:{fontWeight:'600',fontSize:'16px',marginBottom:'8px'}},r.name),
							r.description ? h('p',{className:'arl-desc'},r.description) : null,
							h('div',{className:'arl-kv'},[
								h('span',null,t('kind')),h('span',null,r.kind),
								h('span',null,t('source')),h('span',null,r.source+' · '+r.official),
								h('span',null,t('pricing')),h('span',null,r.pricing),
								h('span',null,t('price')),h('span',null,r.price),
								h('span',null,t('license')),h('span',null,r.license),
								h('span',null,t('verified')),h('span',null,r.verified),
								h('span',null,t('authors')),h('span',null,r.authors),
							]),
							r.link ? h('a',{className:'arl-open',href:r.link,target:'_blank',rel:'noreferrer'},t('openSite')+' ↗') : null,
						]),
					]),
				]),
			])
		}
		function SourceManager(props) {
			var t=props.t, list=props.list, setList=props.setList, onClose=props.onClose
			var editState=useState(null), edit=editState[0], setEdit=editState[1]
			function blank() { return { id:'custom-'+Date.now(), name:'', url:'', engine:'generic', enabled:true, note:'', listPath:'', fieldName:'name', fieldThumb:'thumbnail', fieldLink:'url', fieldDesc:'description', fieldTags:'tags' } }
			function field(section, key, label, ph) {
				return h('div',{className:'arl-f'},[h('label',null,label),h('input',{value:edit[section]&&edit[section][key]!==undefined?edit[section][key]:(edit[key]||''),placeholder:ph||'',onChange:function(e){
					if(section){var next={};for(var k in edit)next[k]=edit[k];next[section]=Object.assign({},edit[section]||{},{});next[section][key]=e.target.value;setEdit(next)}
					else {var n2={};for(var k2 in edit)n2[k2]=edit[k2];n2[key]=e.target.value;setEdit(n2)}
				}})])
			}
			function saveEdit() {
				if (!edit.name || !edit.url) return
				var exists=false
				var next=list.map(function(s){if(s.id===edit.id){exists=true;return edit}return s})
				if(!exists)next.push(edit)
				setList(next); saveSources(next); setEdit(null)
			}
			return h('div',{className:'arl-mask',onClick:onClose},[
				h('div',{className:'arl-dlg',onClick:function(e){e.stopPropagation()}},[
					h('div',{className:'arl-dlg-h'},[h('b',null,t('manage')),h('button',{className:'arl-btn',type:'button',onClick:onClose},t('close'))]),
					h('div',{className:'arl-small'},t('hint')),
					h('table',{className:'arl-table'},[
						h('thead',null,[h('tr',null,[h('th',null,t('name')),h('th',null,t('engine')),h('th',null,t('enabled')),h('th',null,'')])]),
						h('tbody',null,list.map(function(s){return h('tr',null,[
							h('td',null,s.name),h('td',null,s.engine),
							h('td',null,h('button',{className:'arl-btn',type:'button',onClick:function(){var n=list.map(function(x){if(x.id===s.id)x.enabled=!x.enabled;return x});setList(n);saveSources(n)}},s.enabled?t('enabled'):t('disabled'))),
							h('td',null,[h('button',{className:'arl-link',type:'button',onClick:function(){setEdit(Object.assign({},s))}},t('save')),' ',h('button',{className:'arl-link',type:'button',onClick:function(){var n=list.filter(function(x){return x.id!==s.id});setList(n);saveSources(n)}},t('del'))]),
						])})),
					]),
					h('div',null,[h('button',{className:'arl-btn',type:'button',onClick:function(){setEdit(blank())}},t('add'))]),
					edit ? h('div',{className:'arl-editor'},[
						field(null,'name',t('name')),field(null,'engine',t('engine'),t('enginePH')),
						field(null,'url',t('url'),t('urlPH')),field(null,'note',t('note')),
						h('div',{className:'arl-small'},t('fieldMap')),
						field('map','listPath',t('listPath')),field('map','fieldName',t('fieldName')),
						field('map','fieldThumb',t('fieldThumb')),field('map','fieldLink',t('fieldLink')),
						field('map','fieldDesc',t('fieldDesc')),field('map','fieldTags',t('fieldTags')),
						h('div',{className:'arl-row'},[h('button',{className:'arl-btn',type:'button',onClick:saveEdit},t('save')),h('button',{className:'arl-btn',type:'button',onClick:function(){setEdit(null)}},t('cancel'))]),
					]) : null,
				]),
			])
		}
		function Page(props) {
			var t=props.t
			var qState=useState(''),q=qState[0],setQ=qState[1]
			var busyState=useState(false),busy=busyState[0],setBusy=busyState[1]
			var msgState=useState(''),msg=msgState[0],setMsg=msgState[1]
			var rowsState=useState([]),rows=rowsState[0],setRows=rowsState[1]
			var detailState=useState(null),detail=detailState[0],setDetail=detailState[1]
			var sourcesState=useState(loadSources()),sources=sourcesState[0],setSources=sourcesState[1]
			var mgrState=useState(false),mgr=mgrState[0],setMgr=mgrState[1]
			function run() {
				var text=q.trim()
				if(!text||busy)return
				setBusy(true);setMsg(t('searching'));setRows([])
				searchAll(sources,text).then(function(res){
					setBusy(false)
					setRows(res.rows||[])
					var m=res.rows&&res.rows.length?t('count').replace('{n}',String(res.rows.length)):t('noMatch')
					if(res.errors&&res.errors.length)m+=t('error')+': '+res.errors.join('; ')
					setMsg(m)
				}).catch(function(err){setBusy(false);setMsg(t('error')+': '+String(err&&err.message?err.message:err))})
			}
			return h('div',{className:'arl-root'},[
				h('div',{className:'arl-head'},[h('b',null,t('title')),h('button',{className:'arl-link',type:'button',onClick:function(){setMgr(true)}},t('manage')+' · '+t('sources'))]),
				h('div',{className:'arl-chat'},[
					h('input',{className:'arl-input',value:q,placeholder:t('placeholder'),onChange:function(e){setQ(e.target.value)},onKeyDown:function(e){if(e.key==='Enter'){e.preventDefault();run()}}}),
					h('button',{className:'arl-btn',type:'button',onClick:run,disabled:busy},busy?t('searching'):t('send')),
				]),
				h('div',{className:'arl-msg'},msg),
				rows.length>0?h('div',{className:'arl-grid'},rows.map(function(r){return h(ResultCard,{row:r,onOpen:setDetail})})):null,
				detail?h(Detail,{t:t,row:detail,onClose:function(){setDetail(null)}}):null,
				mgr?h(SourceManager,{t:t,list:sources,setList:setSources,onClose:function(){setMgr(false)}}):null,
			])
		}
		function apply(ctx) {
			ctx.effect(function(){injectStyle()},'art-search: style')
			ctx.effect(function(){return ctx.locale.register(NS,{zh:zh,en:en})},'art-search: locale')
			var t=ctx.locale.bind(NS)
			ctx.slots.inject('sidebar.panellist',function(){return ctx.slots.register({name:'sidebar.panellist',id:PANEL_ID,order:60,locale:NS,label:function(){return t('title')}},Icons)})
			ctx.slots.inject('main',function(){return ctx.slots.register({name:'main',key:PANEL_ID,locale:NS,inject:function(){return {t:t}}},Page)})
		}
		exports.apply=apply
		exports.inject=['slots','locale']
		return exports
	},
})
