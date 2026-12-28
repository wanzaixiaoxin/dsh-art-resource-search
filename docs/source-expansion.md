# 可补充的美术资源源 · 候选清单与实测

> 日期：2026-12-28　·　对象：`dsh-art-resource-search` v0.2.0
> 问题：v0.2.0 原有 12 引擎 / 13 个默认源之外，还有没有能补进来的资源源？
> 状态：P0「Poly Haven HDRI」与可实施的 P1（Cleveland Museum of Art、NASA 3D Resources、Poly Pizza、OpenGameArt CC0、Sketchfab CC-BY）已在 2026-12-28 实现。

## 0. 结论

**有，而且有一个几乎零成本的。**

1. **Poly Haven HDRI（立刻可加）**：Poly Haven 官方 API 原本就带 `t=hdris`，**1,088 条**、`Access-Control-Allow-Origin: *`，字段结构与现有 `polyhaven` 引擎完全一致；现有默认源只加了 `models`（522 条）和 `textures`（878 条），**漏了史上最大的 1,088 条 HDRI**。只改 `defaultSources()` + `SOURCES_VERSION` + 下载解析的 HDRI 分支即可。
2. **4 个可直接接的公开 API（要加 Host 代理函数）**：Cleveland Museum of Art Open Access（全库 68,828 条，`cc0=1` 可过滤）、NASA 3D Resources（GitHub 仓库，257 个 GLB / 342 个 STL）、Poly Pizza（搜索 API 可用，`licence` 字段有 CC0 1.0 / CC-BY 3.0）、OpenGameArt 的 CC0 过滤（`tree` 命中 421 条 CC0，HTML 解析）。
3. **2 个“能通但要 key 或网络受限”的**：Smithsonian Open Access（`api_key=DEMO_KEY` 能通，15,066 条 `cat`，`metadata_usage.access = CC0`）、Art Institute of Chicago（本机 403 Cloudflare）、Openverse / Wikimedia Commons（本机网络超时）。

> 说明：以下数字都是 2026-12-28 在本机直接 `fetch` 的实测结果；网络环境不同可能波动。加了新源以后，记得同时更新 README 的「数据源」表、`SOURCES_VERSION`（已有用户的 localStorage 里是旧列表，靠它做迁移）与 `scripts/smoke.mjs`。

---

## 1. 改动前覆盖（避免重复加）

改动前默认 13 个源（`lib/client.js` `defaultSources()`）；本次 P0 新增 `polyhaven-hdri` 后为 14 个：

`polyhaven`（Poly Haven 模型，522 条）· `polyhaven-tex`（Poly Haven 贴图，878 条）· `ambientcg` · `sketchfab`（仅 CC0）· `nasa`（NASA Images API，仅 image）· `3dtextures` · `met`（大都会）· `gameicons`（Game-Icons.net）· `kenney` · `quaternius` · `mint3d`（Mint Free 3D Models）· `horrd` · `googlefonts`（默认停用，可在管理搜索源启用）。

另有 GResource 目录快照 90 条 / 13 分类，与 `wanzaixiaoxin/gresource` 上游 `data/assets.json` 的 `updated: 2026-12-24` 一致（**上游没有新版本可刷**；我们快照是最新的）。

---

## 2. 第一梯队：立刻可加（几乎零成本）

### 2.1 Poly Haven HDRI —— 首推

```text
GET https://api.polyhaven.com/assets?t=hdris
→ 200, 1,178,174 bytes, 1,088 个 key, CORS: *
```

- 字段与 `t=models` / `t=textures` 同构：`name / description / authors / tags / categories / download_count / thumbnail_url / max_resolution`（抽查 1,088 条：categories、tags、desc、name 都不缺）。
- 现有 `fetchPolyHaven` 原样能用（`scoreAsset` 读 name/tags/categories/description；`a.max_resolution` 是 `[24576,12288]` 也能展示）。
- 唯一要补：`resolvePolyHavenDownload` 现在只找 `gltf` / `blend` / `Diffuse` 三类，HDRI 的 `/files/<key>` 顶层是 `hdri`（`hdri['2k']['hdr'].url` / `['exr']`）；加一个 `hdri` 分支即可拿到 2K HDR 直链。
- 改法：在 `defaultSources()` 里加

  ```js
  { id: 'polyhaven-hdri', name: 'Poly Haven HDRI', enabled: true, engine: 'polyhaven',
    url: 'https://api.polyhaven.com/assets?t=hdris',
    note: '免费 CC0 · 1000+ HDRI 环境贴图 · 官方API · 已验证可用' }
  ```

  并把 `SOURCES_VERSION` 从 `'3'` 升到 `'4'`（否则已装用户的 localStorage 旧列表不会出现新源）；README 的「数据源」表、`scripts/smoke.mjs` 对应补一行。
- 收益：现有默认数据量从 522 + 878 = 1,400 条 → 2,488 条（**+78%**），还是所有源里最大的一类。

### 2.2 Sketchfab 放宽一个档（已有源上的小改）

`lib/index.js` 的 Sketchfab 代理目前写死 `downloadable=true&license=cc0&count=24`。可再开一个 `sketchfab-ccby` 源（清 `license=cc-by`）——会显著增大可选范围，但**必须显示作者署名**（结果卡片有 `authors`，但要注意 CC-BY 与 CC0 的混排）。建议默认关，或作为「更多」的第二个源。这是「改一行 query，不是新源」的零成本变体。

---

## 3. 第二梯队：有公开 API、要写 Host 解析（1 个小函数/源）

（按推荐顺序）

### 3.1 Cleveland Museum of Art Open Access API —— 艺术参考图扩充

```text
GET https://openaccess-api.clevelandart.org/api/artworks/?q=cat&limit=12&cc0=1
→ 200, JSON；info.total=86（q=cat）；不加 q 全库 total=68828
→ 响应头 access-control-allow-origin: null（无 CORS，需要走 Host 代理）
```

- 不需要 key。`data[]` 有 `id, accession_number, title, creation_date, type, share_license_status:"CC0", images.web.url (630px), images.print.url, url, creators, department, tombstone…`。
- 映射：name→`title`，kind→`type`，license→`share_license_status`，thumb→`images.web.url`，link→`url`，authors→`creators`（很多为空 → 用 `department` / 留空），description→`tombstone`（去掉重复的 title）。
- `cc0=1` 是官方过滤。相当于给 `met` 再加一家 CC0 艺术馆，不用自己造许可判断。

### 3.2 NASA 3D Resources —— NASA 的 3D 模型（不是仅 NASA 图片）

```text
GET https://api.github.com/repos/nasa/NASA-3D-Resources/git/trees/master?recursive=1
→ 200, 1,583 个 tree 节点, 1,199 个文件, CORS: *
→ 扩展名：glb 257 / stl 342 / png 353 / jpg 55 / tif 49 / blend 13 / fbx 2 …
```

- 现在 `nasa` 源只查 `images-api.nasa.gov` 的 `media_type=image`，完全没有 3D；可以让 `nasa3d` 新源走 GitHub tree，像 `gameicons` 一样按「目录名 = 模型名」聚合（如 `3D Models/1999 RQ36 asteroid/1999 RQ36 asteroid.glb` + `.png` 预览）。
- 授权：原本就在 GResource 里标 `Public domain`（NASA 官方素材）。
- 注意：GitHub API 未登录 60 次/小时共享（我们已有 gameicons 与 googlefonts 两个 GitHub 树源）→ 复用同一套 CACHE 即可；建议缓存整棵树而不是每次请求。

### 3.3 Poly Pizza —— 低多边形 3D 模型搜索

```text
GET https://poly.pizza/api/search/assets/?q=tree
→ 200, JSON: { results: [...], count: 6 }
→ result: { id, title, creator.username, url:"/m/3nj59_uuCbM",
            previewUrl:"https://static.poly.pizza/...webp",
            publicID:"3nj59_uuCbM", licence:"CC-BY 3.0" }
→ licence 实测出现：CC0 1.0 / CC-BY 3.0
→ 无 CORS（ACAO: null）→ Host 代理
```

- 官方有 API 文档页：`https://poly.pizza/docs/api/v1.1`（页面是 JS 渲染，内容靠 swagger）。
- 映射：name→`title`，authors→`creator.username`，license→`licence`，thumb→`previewUrl`，link→`https://poly.pizza` + `url`。
- 有 CC-BY，**必须逐条把 `licence` 显示出来并支持署名**；不要都当成 CC0。

### 3.4 OpenGameArt（只用 CC0 过滤） —— 量大，但要 HTML 解析

```text
GET https://opengameart.org/art-search-advanced?keys=tree&field_art_licenses_tid[]=4
→ 200, HTML, 24 条/页；tree 共 421 条 CC0（不加过滤是 836 条）
→ 结构：.art-preview-title > a [title + /content/slug]；预览 img 在 field-name-field-art-preview
→ 响应头无 CORS（ACAO: null）→ Host 代理
```

- 许可证字段的 `<select>` 里 `field_art_licenses_tid[]=4` = **CC0**（另有 CC-BY / GPL 等）。官方筛选就是它，不需要逐条爬；但列表不含 author/license，要拿作者就得再抓详情页（多一层成本）。
- 可先只上 CC0 过滤的一条源（搜索页本身足够做 name+thumb+link），comments 里不承诺作者。
- 量大（一个「tree」就 421 条），但 HTML 正则解析脆弱，建议放最后。

### 3.5 Godot Asset Library —— 数据量小，低优先级

```text
GET https://godotengine.org/asset-library/api/asset?filter=tree&max_results=3
→ 200, {"result":[{"asset_id","title","author","category","cost" ("MIT"),
   "icon_url","version","rating",...}], "total_items":63, "pages":13}
→ 无 CORS
```

实测 `total_items` 只有 63（该接口可能是旧版/旧引擎的资产库），量很小；且 `cost` 是**许可证名**的字符串，不能当「免费/付费」。不建议优先接。

---

## 4. 未证实的（本机网络限制，换网络再测）

| 源 | 尝试的端点 | 结果 |
| --- | --- | --- |
| Art Institute of Chicago | `https://api.artic.edu/api/v1/artworks/search?q=cat` | 403 Cloudflare challenge（有公开 API，通常无需 key；`is_public_domain`、IIIF `https://www.artic.edu/iiif/2/{image_id}/full/843,/0/default.jpg`） |
| Openverse | `https://api.openverse.org/v1/images/?q=cat` | 连接超时（官方称匿名可用） |
| Wikimedia Commons | `https://commons.wikimedia.org/w/api.php?...generator=search...` | 连接超时（MediaWiki API 标准开放；各图授权混合，需逐条署名） |

`ShareTextures` / `Texture Ninja` 的首页可访问但没有可用的搜索 API（SPA、无 `/search`）；`Pixabay` / `Pexels` / `Unsplash` / `Freesound` 都要 API key 且有各自的授权条款 → 不建议做默认源。

---

## 5. 另一类「资源」：可以直接补进内容的素材，不一定是 API

上一份 [market-analysis.md](./market-analysis.md) 里提到的插件，也带着可以「白拿」的内容资产：

| 来源 | 可补内容 |
| --- | --- |
| `@local/lumina-kitchen` | 7 维 454 条摄影概念词表（构图/光影/色彩/光学/材质/运镜/风格）+ 例图、原理、常见误区；97 个运镜 GIF → 可以补我们的 `ZH_MAP` 同义词表与「概念词表」 |
| `dsh-design-leapavid` | 84 套品牌 DESIGN.md token（MIT，需保留上游 THIRD-PARTY-NOTICES）→ 可作为「风格参考」的内容来源 |
| `dsh-taste-skill` | 19 组开放许可摄影参考（记录标题/作者/许可证，用于署名） |
| `dsh-moodboard` | Mobbin（需 Team 密钥）、Are.na（公开）→ 灵感图片发现源（可选） |
| `dsh-booth-search` | BOOTH / VRChat 素材可作「社区素材」补充，但**多为付费、授权复杂**，不适合作为默认免费源；可只放 GResource 目录的外链 |
| `dsh-blender-studio` | 它「默认关闭 + 严格白名单」的 Poly Haven CC0 检索证明：**Poly Haven 还有 HDRI 没被我们默认开**——见 2.1 |

---

## 6. 建议落地顺序

| 顺序 | 加什么 | 改动量 | 需要新引擎？ | 授权注意 |
| --- | --- | --- | --- | --- |
| **P0 · 立刻** | Poly Haven HDRI（1,088） | 1 个 source 字面量 + `SOURCES_VERSION` + `resolvePolyHavenDownload` 的 `hdri` 分支 + README/smoke | 否（复用 polyhaven 引擎） | CC0 |
| P1 | Cleveland Museum of Art（68,828，CC0 可筛） | Host `ALLOWED.cleveland` + client `fetchCleveland` + 代理映射 | 是，约 60 行 | `share_license_status=CC0`；`cc0=1` |
| P1 | NASA 3D Resources（257 GLB） | Host 侧或 GitHub tree → 复用 gameicons 的“树→列表”写法 | 是，约 50 行 | Public domain（NASA） |
| P1 | Poly Pizza | Host 代理 JSON → 新 fetch | 是，约 40 行 | `licence` 逐条：CC0 / CC-BY 3.0 |
| P2 | OpenGameArt CC0（421 for tree） | Host HTML 正则 + `field_art_licenses_tid[]=4` | 是，约 60 行 | 只用 CC0 过滤，需复核 |
| P2 | Smithsonian Open Access | api.data.gov 免费 key + 代理 | 是 + 需要 key 配置 | `metadata_usage.access=CC0` |
| 缓 | Sketchfab CC-BY（扩现有源） | `license` 参数化 | 否 | 必须逐条显示 CC-BY 作者 |
| 缓 | AIC / Openverse / Wikimedia | 先把网络打通再测 | 否 | 逐条授权 |

**验收最小集**（每个新源）：① Node/浏览器实测 200 且字段齐；② 若没有 CORS 则走 Host 白名单代理；③ 每条结果能拿到 license（不能整站一概而论）；④ 加进 `scripts/smoke.mjs` 的实跑清单；⑤ 改 README 数据源表。另：该轮改动同时把 `SOURCES_VERSION` 升到 4——已装用户没它就拿不到新默认源（`migrateSources` 只在版本不一致时补）。

---

<sub>数据为 2026-12-28 本机实测：Poly Haven API / Cleveland Open Access API / Smithsonian Open Access API / Godot Asset Library API / OpenGameArt / Poly Pizza API / GitHub API。</sub>
