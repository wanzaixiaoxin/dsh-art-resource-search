# DSH 插件市场「同类功能」调研

> 日期：2026-12-28　·　对象：`dsh-art-resource-search` v0.2.0
> 目的：在 DSH 插件市场里找功能相似的插件，判断哪些做法值得借鉴，用来补全我们自己的内容（功能、交互、文档、市场条目）。
> 数据源侧的可补充候选另见 [source-expansion.md](./source-expansion.md)。

## 0. 一句话结论

市场上**没有第二个「多源美术资源搜索」的直接竞品**（1,840 条 Open Plugin Market 索引里没有匹配；17,893 条 awesome-dsh-plugin 索引里只有我们自己）。真正值得学的是隔壁两类：**单站垂类搜索的「工具化」**（`dsh-booth-search`）和**素材收藏 / 参考板的「沉淀与复用」**（`dsh-moodboard`、`dsh-icon-library`、`dsh-asset-library`）。优先级最高的不是再加数据源，而是三件事：**给 Agent 可调用的工具**、**给 HTTP 路由加 DSH 权限校验**、**把搜到的资源能收藏/送进会话**。

---

## 1. 调研范围与方法

| 数据源 | 条数 | 说明 |
| --- | ---: | --- |
| Open Plugin Market `https://dshopen.org/index.json` | 1,840 | `plugin_market` 工具的索引源；搜 art / asset / 3d / texture / image / icon / font / moodboard 等词 |
| awesome-dsh-plugin / dshmarket `https://awesome-dsh-plugin.com/plugins.json` | 17,893 | DSH 插件市场（dshmarket）的登记表；带 downloads / capabilities / screenshots 字段，快照 2026-12-27；**我们的条目在这里** |
| 候选 README | 23 份 | 逐份读过的 GitHub 原始 README（链接见第 6 节） |

筛选过程：先按关键词（art asset、3D 模型、贴图、纹理、图标库、字体、参考图、moodboard、CC0、polyhaven、ambientcg、sketchfab 等）在两份索引里粗筛（Open Plugin Market 命中约 15 条；awesome 命中约 107 条），再按「和美术资源发现/管理有没有直接关系」人工筛到 24 个候选，逐个读 README。

> 市场条目现状（顺手核查）：我们的 `dsh-art-resource-search` 在 awesome-dsh-plugin 里已有条目（category `tools`，0 星，无下载量），但**页面上的 README 还是 v0.1.1 的旧文案**（只列 7 个源、没有 GResource 目录），**没有截图、没有 icon、没有 npm 下载量**；条目描述末尾还带着一句平台审计话术：「其 HTTP 路由未做 DSH 权限校验，浏览器中打开的任意网页都可能直接调用。」——这是市场侧能看到的「负面内容」，优先级 P0 修掉。

---

## 2. 相似度版图（从近到远）

### A. 同一件事（直接同类）

| 插件 | 数据 | 做什么 | 最值得看的一点 |
| --- | --- | --- | --- |
| **dsh-booth-search** | ★0 | 在会话旁的 BOOTH 独立页 / 两个只读工具里搜 VRChat 素材（衣装、着色器、素体、配饰、贴图、动画、小物） | **工具 + 独立页共用一套 Host 搜索**：`booth_search` / `booth_item`，有 kind / sort / 价格区间 / page / limit |
| **dsh-blender-studio** | ★4 · 3,979 dl | Blender 3D 工作台（6 工具、9 技能）；`blender_assets` 里有**默认关闭、严格白名单限域**的 Poly Haven CC0 HDRI/贴图/模型检索导入 | 「检索 → 进入生产」的闭环，以及默认关闭 + 白名单的克制开关 |
| **dsh-art-resource-search**（我们） | ★0 | 16 引擎 / 19 源（含新增 HDRI、P1 四源与 Sketchfab CC-BY）+ GResource 目录 90 条 | — |

结论：**我们的「多源 + 目录 + 授权核验」组合是唯一的**；但「把单个垂类搜索做成可被 Agent 调用的顺手工具」邻居已经做到了，值得对齐。

### B. 素材 / 参考管理（能力相邻，借鉴密度最高）

| 插件 | 数据 | 做什么 | 最值得看的一点 |
| --- | --- | --- | --- |
| **dsh-moodboard** | ★3 · 2,688 dl | 参考图板：参考图 + 标签 + 备注 + 置顶风格指南；Agent 在做 UI 前先读这些参考 | **把图片作为 image block 交给模型**、`active/query/brief` 工具、`connection.admit()` 路由权限、重复检测（URL + 同字节） |
| **dsh-icon-library** | ★2 · 2,249 dl | 项目级图标库：名称 + 应用规则 + SVG 同源，改一处全站同步 | `icon_list/get/save/annotate` 四个 Agent 工具；内容哈希去重；`.icons.json` 落盘可进 git；重复检查 CLI |
| **dsh-asset-library** | ★0 | 跨项目本地参考图库，输入框 `@关键词` 直接引用参考图 | **原生 `@` 提及接图**（@ 触发附件）；分组 + 标签 + 内容去重；`asset_library` 工具 |
| **dsh-gallery** | ★1 | 对话里的图片收藏夹：本地文件/网图/附件收进专辑，按标签找图，原生 markdown 发图 | 内容哈希去重、专辑、图包市场（SHA-256）、ZIP 导入导出 |
| **dsh-design-leapavid** | ★1 · 2,128 dl | 84 套品牌设计风格库，token 现场渲染，`design_md` 工具 | 收藏 + 最近使用 + 相似风格；一键把带规范的提示词送进会话 |
| **@local/lumina-kitchen** | ★0 | 摄影参考 + 运镜演示（454 概念 / 7 维度 / 97 GIF） | 7 维概念词表（构图/光影/色彩/光学/材质/运镜/风格）+ 例图 + 原理 + 常见误区；并排对照 |
| **scientific-figure-library** | ★144 | 本地科研图片 + 代码库，可搜索、可「物化」到项目 | 评审/确认后才落地的模板物化流程；provenance 可追溯 |
| **dsh-ref-autofill** | ★0 | 参考图选择器：脸 / 服装 / 姿势 三个参考库，一键填参考图 + 提示词 | 「参考包」式分类 + 自动生成提示词 |
| **dsh-meme** | ★629 · 53,040 dl | 表情包图库：搜索、图库市场、学习新图 | 搜索排序（同义词/去噪/曝光公平 + 可选 embedding）、图库体检、SHA-256 图包市场 |

### C. 预览 / 浏览 / 支撑

| 插件 | 数据 | 最值得看的一点 |
| --- | --- | --- |
| **pbr-render** | ★6 | 会话内 PBR 3D 预览：GLB/GLTF + 贴图，**材质通道检查器**（基础色/法线/粗糙度/金属度/AO/自发光/线框）；5 套 Poly Haven 1K CC0 HDR 环境；`pbr3d` 围栏 |
| **dsh-3d-viewer**（ybniaobu） | ★2 · 2,532 dl | 右侧栏预览工作区 3D 模型与纹理；FBX/OBJ/glTF/GLB/DAE/STL + PNG/JPEG/TGA/EXR/HDR |
| **dsh-chat-image-lightbox** | ★3 · 2,361 dl | 全屏灯箱：滚轮缩放/拖动/翻页/下载原图/复制本地路径/资源管理器定位；缩略图墙（列数 1–12 可调）；隐藏/恢复 |
| **dsh-reel** | ★2 · 1,469 dl | 本地媒体库：网格/列表、HTTP Range 流播、悬停缩略图、全屏播放 |
| **dsh-artifacts**（modusensus 版） | ★0 · 490 dl | 侧边栏产物架：SHA-256 内容哈希去重、五类筛选、灯箱、`save_artifact` 工具（同名另有 amd47802574 版，★1 · 3,583 dl） |
| **dsh-resource-nav** | ★0 · 3,277 dl | 侧栏资源树：6 种资源类型、无限分组、标签、拖拽排序、置顶、指定打开程序、JSON 导入导出 |
| **dsh-taste-skill** | ★2 | 20 个艺术方向 / 58 首屏构图 / 44 字体系统 / 56 配色 / 19 组摄影参考；**开放许可照片记录标题、作者、许可证用于署名** |

### D. 生产 / 生成（不是我们要做的方向，但可对接）

`dsh-blender-plugin`（★2,633）、`@deepblend/dsh-blender-bundle`（★95）、`dsh-game-material-master`（★213 · 7,190 dl，八方向精灵/序列帧/地图/音乐）、`dsh-sprite-studio`（★1，LPC 素材库）。这些是「素材的下一站」：我们的直链可以喂给它们，但不要把生成能力做进我们插件。

---

## 3. 重点候选拆解（可借鉴的具体做法）

### 3.1 dsh-booth-search —— 单站版「我们」，最值得照搬形态

Repo: <https://github.com/Where227-arch/dsh-booth-search>

- **两个只读工具**：`booth_search`（`query`、`kind` ∈ auto/clothing/shader/base_model/accessory/texture/animation/prop、`sort` ∈ recommended/newest/price_asc/price_desc、`minPrice`/`maxPrice`、`page`、`limit` 1–12、`includeCover`）与 `booth_item`（按商品号取全量）。
- **独立页**：注册在会话标题栏的视图排（对话 / 轨迹 / 上下文 / BOOTH / 画廊 / 编队）里；**打开即热销榜**（`sort=popular`），底部翻页；搜索框 + 分类 / 排序筛选，**清空关键词只选分类也能搜**（分类词）；点卡片右侧 sticky 详情栏（封面、价格区间、编号、简介、直达链接）；挂载时隐藏 composer。
- **全部走宿主同源接口** `/api/booth-search/search|item|image`，封面代理**只允许 `booth.pximg.net` 与 `booth.pm`**；配置项 `proxy` / `timeoutMs` / `lang` / `maxCovers`。
- **中文词在宿主侧转日文**再检索，响应与工具输出不带日文串。
- 可借鉴：① **工具化入口**（我们的 UI 现在没有任何模型可调用的工具）；② 查询参数心智（kind / sort / price / page / limit）；③ 首屏有「热销榜」、有翻页，不是空白等输入；④ **把检索搬到 Host**——我们 8 个源靠浏览器直连吃 CORS，搬家后全源都可搜、还能与工具共用一份实现；⑤ 图片代理域名白名单。
- 不照搬：挂载时隐藏 composer；只做单站。

### 3.2 dsh-moodboard —— 「搜到之后」的答案

Repo: <https://github.com/Stijnus/dsh-moodboard>（README 20KB，中英双语、有 GIF 演示）

- 参考图板：图片 + 标签 + 备注 + 来源 URL + **置顶 Style guide**；搜索名称/标签/备注/来源，标签过滤，拖拽排序，16:10 检查器，灯箱并排对比，批量选择，标签改名/合并，元数据复制粘贴。
- 导入：拖文件、⌘V 粘贴、**最多 20 条链接**（Open Graph/Twitter 预览）、**Discover 搜 Mobbin / Are.na**；**重复检测**（来源 URL / 同字节）。
- Agent 集成：`moodboard` 工具（`active`/`query`/`list`/`get`/`brief`/`import`/`sources`/`workflow`）；**`active` 和 `query` 会返回最多 6 张图片作为 image content block，让模型真的看像素**；`brief` 只回纯文字要点；两个 prompt section；composer 上一个 **Moodboard 按钮**，把参考指令插进草稿但不发送。
- 工程细节：状态在 `<DSH_HOME>/moodboard/board.json`（原子写、坏文件备份、revision 变更检测）；图片存 DSH attachment 服务（1600px / 8MiB 上限）；**所有请求过 `ctx.connection.admit()` + owner principal**；限制（200 图 / 20 标签 / 4000 字备注等）。
- 可借鉴：**收藏 / 参考板**（`$DSH_HOME/art-resource-search/board.json`）、pinned 当前参考、`art_search` 带 `includeImages` 的 image block 返回、**「把选中资源作为参考送进当前会话」**、重复检测、`connection.admit` 的写法与数据限额。

### 3.3 dsh-icon-library —— 资产要有「身份」

Repo: <https://github.com/brickhu/dsh-plugins/tree/main/icon-studio>

- 四件事：**语义引用**（`icon_list` / `icon_get` / `icon_annotate` 按语义选）、**单一源**（`.icons.json` 在项目根，IconifyJSON 形状、可 diff、可提交）、**多种入口**（粘贴 SVG / Iconify / IconMCP / 扫描工作区 / AI 生成）、**全局同步**（改一次图形全部引用跟着变；内容哈希去重、级联改名）。
- 有 `scripts/check-icons.mjs --strict` 做重复检查可进 CI。
- 可借鉴：**把选中的资源写进项目级「资产账本」**（例如 `.art-assets.json`：名称、来源、作者、许可证、原页 URL、内容哈希），之后「这个资源是谁、能不能商用」不用再查；`art_annotate` 一样的「使用经验写回」；「一处改、处处跟着」的思路。**资产跨会话可复现**，比一次性搜索结果有价值。

### 3.4 dsh-asset-library + dsh-ref-autofill —— `@` 提及是最顺的入口

- dsh-asset-library：跨项目本地图库；左下「资产库」入口；**在对话输入 `@关键词` 从原生候选菜单的「资产库」分组里选图，直接追加为原生待发送附件**；分组 + 标签 + 内容去重；PNG/JPEG/WebP/GIF、20 MiB；数据在 `~/.dsh/plugin-data/isdou-asset-library/`（原图 + index.json + trash），跨进程锁 + 原子索引 + SHA-256 核验；`asset_library` 工具；界面与工具同一操作。
- dsh-ref-autofill：脸 / 服装 / 姿势 三个参考库，一键填「高清参考图 + 自动生成的提示词」进草稿。
- 可借鉴：**用原生 `@` 触发/附件化我们的搜索结果**；「参考包」式分类；扩成「按 `@` 选图」的复用链路。

### 3.5 @local/lumina-kitchen —— 让「不知道搜什么词」的人也能搜

- 7 个维度（**构图、光影、色彩、光学、材质、运镜、风格**）共 **454 条概念**，每条有例图、原理、常见误区；「配料」分主导/辅助/点缀；**97 个运镜 GIF 演示**（可选下载 ~308MB）；多版并排对照、从这版继续。
- 可借鉴：把 `ZH_MAP` 从「词对词翻译」升级成**概念词表**（中文口语 → 专业词 + 关联词），给概念配例图和「常见误区」；「主导/辅助」权重；对照。我们的 `ZH_MAP` 现在只是 `低模->low poly` 这种固定映射，正是它的乞丐版。

### 3.6 预览类：我们最缺的体验环

- **pbr-render**：GLB/GLTF + PBR 通道检查（basecolor / normal / roughness / metallic / AO / emissive / wireframe），5 套 Poly Haven 1K CC0 HDR 环境（studio/sunset/outdoor/sunrise/night）可切；`pbr_render` 工具 + `pbr3d` 围栏；模型文件一出现自动预览；文件服务只放行工作区 + 扩展名白名单 + 512 MiB 上限。
- **dsh-chat-image-lightbox**：全屏灯箱、滚轮缩放/拖动/翻页/下载/复制路径/资源管理器定位；**缩略图网格列数 1–12**；隐藏图片不留空白；还有 host 侧 `display_image` 工具。
- **dsh-3d-viewer**：右侧栏直接开 STEP/STP/STL/GLB/GLTF，正交视图、PNG 截图。
- 可借鉴：我们的详情弹窗只有缩略图（<=300px）没有放大/翻页/缩略图墙；可先做**轻量灯箱**（最便宜、价值立竿见影）；3D 预览放 P2（用现成 GLB：Mint / Horrd / Poly Haven 的下载直链，接 pbr-render 的 `pbr3d` 围栏形式）。

### 3.7 其他直接可抄的小功能

| 来源 | 做法 | 我们可以怎么用 |
| --- | --- | --- |
| dsh-booth-search | 首屏热销榜 / 分页 / 空关键词按分类搜 / 回热销榜 | 搜索页「热门推荐」或「最近更新」 + 结果分页（现在只取前 60） |
| dsh-meme | 收藏、最近使用（LRU 24）、收藏置顶 | 「我的收藏」+ 最近搜索 |
| dsh-github-repo-search | 右侧栏回看、收藏、对比、**本机检索历史** | 搜索历史（localStorage 即可） |
| dsh-artifacts | 内容哈希去重、`save_artifact` 工具 | 「已获取素材」架：下载过的资源留档 + 去重 |
| dsh-resource-nav | 无限分组 / 标签 / 拖拽排序 / 置顶 / 指定打开程序 / JSON 导入导出 | GResource 目录的分组、收藏导出、自定义打开方式 |
| dsh-design-leapavid | 计数徽标、懒加载缩略图、相似风格、最近使用 | 筛选 chip 加计数（GResource 目录已做）；相似项推荐 |
| dsh-taste-skill | 开放许可照片记录标题 / 作者 / 许可证用于署名 | 我们的「复制署名」已有，可补成结构化字段 + 校验提醒 |

---

## 4. 差距矩阵（我们 v0.2.0 对照市场）

| 能力 | 我们 | 市场上谁做到了 | 优先级 |
| --- | --- | --- | --- |
| 16 引擎多源搜索 + 相关度打分 + 去重 | ✅ 有（每源最多 12 条，总上限 60） | 没有直接对手 | 护城河，保持 |
| GResource 目录 90 条、13 分类、许可筛选 | ✅ 独有 | 无 | 护城河，保持 |
| **模型可调用的搜索工具**（`art_search` / `art_get`） | ❌ **没有**（只有 UI） | dsh-booth-search、dsh-icon-library、dsh-moodboard、dsh-design-leapavid | **P0** |
| **HTTP 路由 DSH 准入检查** | ❌ `webServer.register` 裸路由，条目被市场点名 | dsh-moodboard 的 `connection.admit()`；dsh-asset-library | **P0** |
| 搜索筛选 / 排序 / 分页 | 只有目录页有筛选；搜索没有 | dsh-booth-search（kind/sort/price/page） | **P1** |
| 收藏 / 参考板 / 历史 | ❌ 只有 localStorage 的 source 配置 | dsh-moodboard、dsh-asset-library、dsh-gallery、dsh-meme | **P1** |
| 大图预览 / 灯箱 / 翻页 | ❌ 只有 300px 缩略图 | dsh-chat-image-lightbox、dsh-image-viewer | **P1** |
| 「送进会话 / 提示词块」 | 只能「复制署名」 | dsh-moodboard、dsh-design-leapavid、dsh-ref-autofill | **P1** |
| 结果持久化 / 数据落盘 | ❌（除 source 列表外都在内存 / localStorage） | dsh-moodboard 落 `DSH_HOME` | **P1** |
| 3D 预览（GLB/GLTF、PBR 通道） | ❌ 无 | pbr-render、dsh-3d-viewer | **P2** |
| 下载后的本地素材架 / 去重 | ❌ 只给直链 | dsh-artifacts | **P2** |
| 书目 / 数据源包分享 | ❌ 无 | dsh-meme 图包市场、dsh-gallery zip、dsh-resource-nav JSON | **P2** |
| 双语界面 | ✅ zh/en 有 | — | OK |
| 市场详情页 / 截图 / PNG icon / 英文说明 | ❌ 旧 README 快照、无截图无 icon | 好例子：dsh-moodboard（GIF、中英）、dsh-meme | **P1**（对外门面） |

---

## 5. 建议的 v0.3.0 待办（按投入/回报）

### P0（小改动、大杠杆）

1. **`feat(host): art_search / art_get 两个只读工具 + Host 端统一检索**
   - 把 12 个引擎的 fetch/评分搬到 Host，客户端改调 Host 同源路由；**顺手解决 CORS**（浏览器直连的 8 个源不再受限），UI 与工具共用一份实现（照 dsh-doc「user-actions」要求）。
   - 工具参数建议：`query`、`kind?`、`source?`、`license?`（cc0/commercial/attribution）、`limit?`、`page?`；返回精简 JSON（name/source/author/license/url/thumb/download）。
2. **`fix(security): /__art_assets_proxy__ 加连接准入`**
   - `ctx.connection.admit({ headers: req.headers, method: req.method, url: req.url })` 返回 `PeerAdmission`：有 `peer` 才放行，否则 `rejection` (401/403/503) 原样返回。读了 `cordis_inspect` 的 connection 契约确认有 `admit()`。
   - 加完把条目描述里那句「HTTP 路由未做 DSH 权限校验」去掉；README 增加「安全与权限」段。
3. **`docs(market)` 修门面**
   - 更新 awesome-dsh-plugin 快照到 v0.2.0 的 README（现在页面还是 v0.1.1 文案，只有 7 个源）；
   - 补 180×180 PNG icon、1–2 张截图（README 有示例）与 `meta.detail`（可选单图 DETAIL）。

### P1（v0.3 迭代）

4. **参考板 / 收藏**：`$DSH_HOME/art-resource-search/board.json`（原子写、revision），字段 name/source/author/license/url/thumb/tags/note/addedAt；「加入参考板」按钮 + 「我的参考板」tab；`art_board` 工具；支持批量加入、去重。
5. **搜索页增强**：筛选 chips（许可：CC0 / 可商用 / 需署名；类型；来源）；排序（相关度 / 来源）；分页 24/页；搜索历史；「搜索源状态」（哪个源失败，照 dsh-meme 图库体检）。（2026-12-28 已实现「授权 / 来源 / 类型」三组筛选 chips；其余未做。）
6. **灯箱**：点击详情大图可缩放 / 拖动 / 上一张下一张 / 下载 / 复制路径；做一张结果缩略图墙。
7. **送进会话**：选中结果生成一段结构化「参考块」（名称、来源、作者、许可证、URL、建议用途）一键复制或插入草稿。
8. **术语词表升级**：把 `ZH_MAP` 升级成概念词表（参考 lumina-kitchen 的 7 维 454 概念），给常见中文口语加同义词/关联词。

### P2（重投入）

9. **3D 预览**：对 GLB/GLTF 直接给 `pbr3d` 围栏预览（pbr-render 路线）；至少 `<model-viewer>` 级别。
10. **可选 embedding 语义检索**（照 dsh-meme 的 L4，默认关、异常回退）；扩大同义词典。
11. **已获取素材架**：下载时记录本地文件 + SHA-256 + 来源/许可，去重（dsh-artifacts 路线）。
12. **数据源包 / 参考包**：JSON 源列表导入导出（resource-nav 思路）；「脸 / 服装 / 姿势」参考包（ref-autofill）。

### 不建议照搬

- 不做生成（生图、Blender、游戏素材、音乐）——那是别人的长处，我们只要把「直链 / 下载链接」交给它们。
- 不做大而全的 moodboard（200 图、20 组导入）——先做轻量收藏，别背上复杂度。
- 不照 dsh-booth-search 的「挂载时隐藏 composer」。
- 不引入需要 API Key / 登录的源；不把「来源站整体授权」当单条授权。

---

## 6. 证据链接（调研过的仓库/索引）

- Open Plugin Market：<https://dshopen.org/index.json>
- awesome-dsh-plugin registry：<https://awesome-dsh-plugin.com/plugins.json>（我们的条目页：<https://awesome-dsh-plugin.com/p/wanzaixiaoxin/dsh-art-resource-search/>）
- 直接同类：<https://github.com/Where227-arch/dsh-booth-search> · <https://github.com/STARDUSTLC666/dsh-blender-studio>
- 参考板/资产：<https://github.com/Stijnus/dsh-moodboard> · <https://github.com/brickhu/dsh-plugins/tree/main/icon-studio> · <https://github.com/isdou/dsh-asset-library> · <https://github.com/cv588888888888888888888ju/dsh-gallery> · <https://github.com/magiccyclingz/dsh-design-leapavid> · <https://github.com/shenzhongchao/lumina-kitchen>
- 预览：<https://github.com/dhb861832993-star/pbr-render> · <https://github.com/loyalchiiina/dsh-chat-image-lightbox> · <https://github.com/ybniaobu/dsh-3d-viewer>
- 其他：<https://github.com/yyh-001/dsh-meme> · <https://github.com/lsjspl/dsh-reel> · <https://github.com/MrLiushimin/dsh-resource-nav> · <https://github.com/modusensus/dsh-artifacts>

---

<sub>调研快照：Open Plugin Market 1,840 条 / awesome-dsh-plugin 17,893 条（2026-12-27 快照）。数据会变动；重新调研请重新拉这两份 JSON。</sub>
