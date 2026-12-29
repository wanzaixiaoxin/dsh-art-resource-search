# 资源量与检索体验改进方案（针对 v0.3.0 的两条反馈）

> 反馈：① 现在资源量少；② 搜索难，特别是指定类型的资源。
> 状态：2026-12-29 已按 P0 + P1（Iconify）实施，发布为 v0.4.0。

## 0. 先定位根因（不是「再加几个源」能解决的）

### 资源量少的真正原因

1. **硬截断**：`searchAll()` 把每个来源限制为最多 12 条，总结果最多 60 条（`lib/client.js`）。即使 Mint 有 9,659 个模型、Horrd 有 5,737 个、OpenGameArt 的 `effect` 有 1,215 条 CC0，一次搜索最多只展示 60 条，且每个源只进 12 条。
2. **单源 fetch 内部还再截一次**：多数引擎自身 `rows.length < 24` 就停；`fetchMet` 只取 12 个 objectID；`fetchAmbientCG` / `fetchSketchfab` / `fetchNASA` 由 Host 代理把上游限制在 24–40 条。
3. **没有分页 / 加载更多**：用户无法翻到第 13–60 条之后的候选。
4. **缺整类资源**：UI 图标只有 Game-Icons（4,200+ 游戏向 SVG）+ Kenney；Iconify 的 296 套 / 626,980 个图标完全没接；动效/特效没有专门源。

### 搜索难（指定类型）的真正原因

1. **关键词与「类型」是混在一起的**：用户必须猜英文词（`ui`、`slash effect`、`dialogue box`），而 `ZH_MAP` 只有 30 多个场景词、没有 UI / 特效 / 风格词；中文「界面」「特效」「二次元」「按钮」原样进英文打分器，几乎全部落空。
2. **打分器是「任一命中即加分」**：`scoreAsset` 对每个词分别累加，不要求全中。`anime ui` 的前 12 条全是 Mint 的「Anime Girl」3D 模型——因为 `anime` 命中加 10 分，而 `ui` 命中与否不影响留存。
3. **「类型」筛选是事后、且值很碎**：v0.3.0 的筛选芯片从 60 条截断后的结果里取 `kind` 的唯一值，得到的是 `Poly Haven`、`PBR材质`、`3D模型 (GLB)`、`CC0 素材` 等 10 多个来源特异标签，不是「3D模型 / 贴图 / HDRI / 图标 / UI / 特效 / 字体 / 参考图」这类规范类别。选「UI」根本没有这个选项。
4. **筛选不缩小取数**：即使选了某类型，仍是全源各取 12 条后再过滤，所以经常「筛选后 0 条」。

## 1. 改动方案（按优先级）

### P0 · 规范化「资源大类」+ 筛选前置（解决「指定类型」）

给每条结果新增规范字段 `category`（不是替换 `kind`）：

| category | 覆盖来源 / 判定 |
| --- | --- |
| `3D模型` | Poly Haven models、Sketchfab、Kenney 3D、Quaternius、Mint、Horrd Model、NASA 3D、Poly Pizza |
| `贴图材质` | Poly Haven textures、ambientCG、3DTextures、Horrd 贴图 |
| `HDRI` | Poly Haven HDRI |
| `图标` | Game-Icons、Iconify、Kenney Game Icons |
| `UI` | Kenney UI Pack / Input Prompts / Fantasy UI Borders、OpenGameArt 名称含 ui/hud/dialogue/menu/button/frame |
| `特效动效` | Kenney Particle Pack / Smoke Particles、OpenGameArt 名称含 effect/slash/explosion/particle/animation/fire/hit/impact/aura |
| `字体` | Google Fonts、Kenney Fonts |
| `参考图` | NASA 图片、Met、Cleveland |
| `素材包` | 其余 Kenney / Quaternius / OpenGameArt 包 |

- 搜索页把「类型」筛选从 `kind` 改为 `category` 芯片（带计数，中文标签）。
- **筛选前置**：点类型芯片后按 `category` 在候选池上重新组装结果（每源补足到上限，而不是从 60 条里筛），并把每源上限从 12 提到 24、总上限从 60 提到 120，配「加载更多」分页（每次 24 条）。
- 实测收益：`ui` 当前 9 条 → 加上 OpenGameArt 的 `hud` 83、`dialogue box` 5、`ui pack` 98 后，UI 类可到 40+；`slash effect` 10 条 → `hit effect` 69、`impact effect` 23、`fire effect` 68 等，特效类可到 100+。

### P0 · 查询解析升级（解决「搜索难」）

- `ZH_MAP` 补 UI / 特效 / 动效 / 风格词：
  `界面→ui`、`按钮→button`、`菜单→menu`、`面板→panel`、`对话框→dialogue box`、`血条→health bar`、`图标→icon`、`特效→effect`、`动效→animation`、`粒子→particle`、`爆炸→explosion`、`斩击→slash`、`受击→hit`、`光效→glow`、`魔法阵→magic circle`、`像素→pixel`、`二次元→anime`、`赛博朋克→cyberpunk`、`奇幻→fantasy`、`低多边形→low poly`。
- **查询模式**：加「全部词必须命中（AND）」开关（默认关或按词数自动：≥2 个词时 AND），并把「类型」作为筛选而不是塞进关键词；这样 `anime ui` 不再被 Anime 人物模型刷屏。
- 搜索框加示例提示：`二次元 战斗 特效`、`pixel ui`、`slash effect`。

### P1 · 资源扩充：Iconify（UI 图标）

- `GET https://api.iconify.design/search?query=<q>&limit=32` 实测 200、CORS `*`；`/collections` 296 套 / 626,980 图标，含 `license.spdx`。
- 新增 `iconify` 引擎（浏览器直连，缓存 collections map），`category: '图标'`，`license` 按集合取 Apache-2.0 / MIT / CC0 / CC-BY。
- 另可在 GResource 目录补 Iconify 条目。

### P1 · 结果呈现

- 「加载更多」分页；结果状态显示「候选 N 条，当前显示 M 条」，并提示哪些源失败/被限流。
- 可选：按相关度 / 下载量 / 名称排序（当前只有相关度）。

### P2 · 暂不做

- LottieFiles / Shadertoy / Uiverse（本机 403 Cloudflare）；无公开动效检索 API，先用 OpenGameArt CC0 的特效/动画帧覆盖。
- npm 发布（2FA 问题），保持 GitHub 固定 commit 安装。

## 2. 验收

- `node --use-system-ca scripts/smoke.mjs` 全绿，新增：category 归类、AND 查询、筛选前置、Iconify 引擎、分页。
- 手工实测四组查询：`ui`、`pixel ui`、`slash effect`、`二次元 战斗 特效`，确认类型芯片能直接选「UI / 特效动效」且结果不再被无关源刷屏。
