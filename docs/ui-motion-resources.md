# UI / 特效 / 动效 类资源调研

> 日期：2026-12-29　·　对象：`dsh-art-resource-search` v0.3.0
> 问题：除了 3D 模型 / 贴图 / HDRI / 图标 / 字体 / 参考图，还有没有 UI、特效、动效 之类的资源可以补？

## 0. 结论

**有，但分布比 3D 素材分散得多 —— UI（图标）有现成的大 API，特效 / 动效没有大一统的公开 API。**

- **UI 图标：立刻可接的是 Iconify API**。`https://api.iconify.design/search?query=house&limit=5` 实测 200、`Access-Control-Allow-Origin: *`；`/collections` 共 **296 个图标集、626,980 个图标**，并且可以按集查到许可证（如 mdi = Apache-2.0）。接一个引擎就能覆盖 Material Symbols、Material Design Icons、Tabler、Iconoir、Solar 等几乎所有主流 UI 图标。
- **特效 / 动效：现有 OpenGameArt CC0 源已经能搜到不少**（CC0 过滤下：`explosion` 167 条、`particle` 64 条、`effect` 1,215 条、`animation` 1,157 条、`button` 302 条）；**Kenney 源**本来就有 UI Pack / Particle Pack 等。
- **专门做动效的网站（LottieFiles / Shadertoy / Uiverse）在本机都被 Cloudflare 403**，暂时接不了；Rive 页面可开但没有发现公开搜索 API。

## 1. 现有源已经能搜到的（不用新增）

| 类型 | 来源 | 搜索示例（实测） |
| --- | --- | ---: |
| 游戏向 UI 图标 | Game-Icons.net（已有） | 4,200+ SVG，CC-BY 3.0 |
| UI / 特效素材包 | Kenney.nl（已有） | `ui` → 8 个匹配（UI Pack、UI Pack Sci-Fi、Input Prompts、Fantasy UI Borders…）；`particle` 有 Particle Pack |
| 2D 特效 / 动画帧 | OpenGameArt CC0（v0.3.0 新增） | `explosion` 167、`particle` 64、`effect` 1,215、`animation` 1,157、`button` 302 |
| 字体 | Google Fonts（已有，默认停用） | OFL / Apache / UFL |
| 光照 / 环境 | Poly Haven HDRI（v0.3.0 新增） | 1,088 条 |
| 设计风格 / 摄影参考 | 未接入，仅在插件市场：`dsh-design-leapavid` 84 套品牌风格；`@local/lumina-kitchen` 7 维 454 条摄影概念 + 97 个运镜 GIF | — |

## 2. 新增候选：已实测的 UI 图标源

### 2.1 Iconify Search API —— 首推

```text
GET https://api.iconify.design/search?query=house&limit=5
→ 200, CORS: *
→ {"icons":["material-symbols:house", "mdi:house", ...], "total":32, "limit":32, ...}

GET https://api.iconify.design/collections?prefix=mdi
→ 200: { name:"Material Design Icons", total:7447,
         author:{name:"Pictogrammers"}, license:{spdx:"Apache-2.0"} }

集合总数：296 个；图标总数：626,980 个
图标 SVG：https://api.iconify.design/<prefix>/<name>.svg
```

- **一个引擎覆盖所有主流 UI 图标**：Material Symbols（Google，15,828）、Material Design Icons（mdi，7,447）、Tabler、Iconoir、Solar 等。
- 返回的是 `prefix:name` 字符串；名称里的 `-` 要还原成空格做显示。按前缀到 `/collections` 查 license（**按图标集授权，不是一个统一许可**：Apache-2.0 / MIT / CC0 / CC-BY…）。
- 浏览器可直连（CORS `*`），不需要 Host 代理。可以在 `fetchIconify` 里缓存 `/collections` 的 map。
- 建议 row：`kind:'图标 (SVG)'`、`license: 集合的 spdx`、`link: https://icon-sets.iconify.design/<prefix>/<name>/`、`thumb/download: https://api.iconify.design/<prefix>/<name>.svg`。

### 2.2 GitHub 图标仓库（无需 API，GitHub tree 即可）

| 仓库 | 图标量（实测） | 许可 | 体积/备注 |
| --- | ---: | --- | --- |
| `tabler/tabler-icons` | 7,078 个 svg（icons/） | MIT | tree 2.0 MB |
| `lucide-icons/lucide` | 2,214 个 svg（icons/） | ISC | tree 1.6 MB |
| `tailwindlabs/heroicons` | 1,288 个 svg | MIT | tree 650 KB |
| `simple-icons/simple-icons` | 3,480 个品牌图标 | CC0-1.0 | tree 840 KB |
| `hfg-gmuend/openmoji` | 4,572 彩色 + 4,572 黑白 | CC-BY-SA-4.0 | tree 7.3 MB |

- 可复用 `gameicons` 的「GitHub tree → 名字 → SVG 直链」写法（curl raw 直链）；但 GitHub API 未登录 60 次/小时，建议缓存整棵 tree。
- **Iconify 已聚合了大部分图标集，优先接 Iconify 就行，不再重复接这些 GitHub tree 源**；只有要精确版本 / 必须纯 GitHub 直链时才考虑。

## 3. 特效 / 动效的候选（可达性）

| 源 | 实测 | 判断 |
| --- | --- | --- |
| OpenGameArt CC0（已有源） | `explosion` 167 / `particle` 64 / `effect` 1215 / `animation` 1157 | **现在就能用**；在 `ZH_MAP` 里加 特效→effect、动效→animation、粒子→particle、爆炸→explosion、按钮→button、发光→glow |
| Kenney（已有源） | `ui` 8 个包、`particle` 素材包 | 现在就能用 |
| LottieFiles | 403 Cloudflare | 接不了（且授权逐条核） |
| Shadertoy | 403 Cloudflare / API 要 key | 暂不可接 |
| Uiverse.io | 403 Cloudflare | 暂不可接 |
| Rive community | 200 但为 JS 页面，无公开搜索 API | 未验证 |
| unDraw（插画） | `/api/illustrations` 404 | 无公开 API |

**目前没有找到**「像 Poly Haven / Iconify 那样对全部免费动效素材有公开检索 API」的大站。要补动效，短期只能靠 OpenGameArt/Kenney 的现有搜索；LottieFiles 等如需接要另查授权和网络可达性。

## 4. 建议

1. **P1：接 Iconify API**（1 个新 `iconify` 引擎，浏览器直连 + `/(collections)` 缓存）。可直接补上「UI 图标」这一整类，且是现有资源类型最缺的（目前图标只有 Game-Icons 游戏向）。
2. 给 `ZH_MAP` 补 UI/特效/动效术语：`界面→ui`、`按钮→button`、`特效→effect`、`动效→animation`、`粒子→particle`、`爆炸→explosion`、`发光→glow`、`转场→transition`。
3. 在 `GResource 目录` 的 icons 分类补一条 `Iconify`（当前 5 条：Game-Icons.net / Kenney UI 套件 / World Pixel UI / Ionicons / SVG Repo）；`Ionicons`、`SVG Repo` 可借 Iconify/自建索引一并覆盖。
4. 若要动效专门源：先解决 LottieFiles 可达性和授权（不要用抓取绕 Cloudflare）；Shadertoy 需官方 API key。暂时不要做。

<sub>以上数据为 2026-12-29 本机实测：Iconify API、GitHub API（tabler/lucide/heroicons/simple-icons/openmoji）、OpenGameArt CC0 搜索。</sub>

## 5. 现在怎么搜（v0.3.0 的现有功能）

> v0.4.0 已接 Iconify（296 套 / 626,980 图标）、补中文 UI/特效词表、加资源大类筛选与严格匹配，见 [release-notes-v0.4.0.md](./release-notes-v0.4.0.md)。现在可直接搜「像素 UI」「斩击特效」「界面」「战斗」并用「UI / 特效动效 / 图标」大类筛选。

1. 侧栏打开「美术资源搜索器」→「资源搜索」。
2. **用英文关键词**（`ZH_MAP` 里还没有 UI 词）：`ui`、`button`、`menu`、`panel`、`hud`、`cursor`、`input prompt`、`health bar`、`panel`、`frame`、`border`；特效：`effect`、`explosion`、`particle`、`glow`；动效：`animation`、`sprite sheet`；图标：`sword`、`heart` 这类具体词。可叠加：`ui pack`、`pixel ui`。
3. 搜出结果后用新筛选缩小：**来源**选 `Kenney.nl`（UI Pack / Input Prompts 等 8 个匹配）或 `OpenGameArt` / `Game-Icons.net`；**授权**选 `CC0`；**类型**选 `素材包` / `图标 (SVG)`。
4. 「GResource 目录」tab → 分类「图标 / UI」，或搜 `UI`：`Kenney UI 套件`、`World Pixel UI 免费样品`、`Ionicons`、`SVG Repo`、`Game-Icons.net` 都在目录里可直接点开。
5. 字体要搜 Google Fonts 需先在「管理搜索源」里启用（默认停用）。
