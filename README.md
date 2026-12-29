# DSH Art Resource Search

在 DSH 侧栏完成美术资源的**检索 → 授权核验 → 下载/署名 → 全量目录发现**链路。支持 17 类引擎 / 20 个默认源：Poly Haven（模型 / 贴图 / HDRI）、ambientCG、Sketchfab CC0 / CC-BY、Kenney、Quaternius、Mint Free 3D Models、Horrd、NASA 图片库、NASA 3D Resources、3DTextures.me、大都会博物馆 Met、Cleveland Museum of Art、Game-Icons.net、Iconify、OpenGameArt（CC0）、Poly Pizza、Google Fonts，并内置 [wanzaixiaoxin/gresource](https://github.com/wanzaixiaoxin/gresource) 全量免费素材索引（90 条、13 个分类）。

## 资源链

1. **资源搜索**：按中英文关键词并行查询 17 类引擎（支持「像素 UI」「斩击特效」「战斗」等中文词），结果卡片展示规范大类、授权、来源与是否提供直链下载（↓）。支持「严格匹配（多词全中）」开关、按 **资源大类 / 授权 / 来源** 叠加筛选、以及「加载更多」分页（每源最多 24 条、候选最多 120 条）。
2. **授权核验**：详情弹窗展示来源、作者、许可证、验证状态、面数/尺寸/文件大小与获取方式，并提供「复制署名/授权」。
3. **直接获取**：ambientCG（2K-JPG zip）、Poly Haven（2K 文件 API 实时解析）、Mint（GLB）、Horrd（提供 GLB 的条目）、NASA 3D Resources（GLB）、Game-Icons（SVG）、Iconify（SVG）、Google Fonts（TTF）均支持下载直链或一键复制链接；Kenney、Quaternius、3DTextures.me、Sketchfab、Met、NASA 图片库、Cleveland Museum of Art、OpenGameArt、Poly Pizza 跳原页下载。
4. **GResource 目录**：侧栏顶部切换到「GResource 目录」，按分类、CC0/可商用/需署名和关键词筛选 90 个免费素材站与工具，一键直达原站。目录内嵌 CC0 快照（离线可用），打开时自动尝试拉取上游最新数据。

## 数据源

| 源 | 内容 | 授权 | 接入方式 | 直链下载 |
| --- | --- | --- | --- | --- |
| Poly Haven（模型/贴图/HDRI） | 3D 模型 / PBR 贴图 / HDRI 环境贴图 | CC0 | 官方 API，浏览器直连（models / textures / hdris 三个源） | 2K 文件 API 解析 |
| ambientCG | PBR 材质 / 模型 | CC0 | Host 同源代理 | 2K-JPG zip |
| Sketchfab | 仅 API 标记可下载且 CC0 的模型 | CC0 | Host 同源代理 | 需登录，跳原页 |
| Sketchfab (CC-BY) | 仅 API 标记可下载且 CC-BY 的模型 | CC-BY（需署名） | Host 同源代理，默认停用 | 需登录，跳原页 |
| NASA 图片库 | 航天影像与参考图 | 逐项核验 | Host 同源代理 | 跳原页 |
| NASA 3D Resources | 257 个 GLB 航天模型 | 公有领域 | GitHub 仓库树，浏览器直连 | GLB 直链 |
| 3DTextures.me | 无缝 PBR 贴图 | CC0（站点声明） | WordPress REST，经 Host 代理 | 跳原页 |
| 大都会博物馆 Met | 艺术参考图 | 公有领域标记仅代表作品本身 | 官方 API，浏览器直连 | 跳原页 |
| Cleveland Museum of Art | 艺术参考图 | CC0（cc0=1 过滤） | Open Access API，经 Host 代理 | 跳原页 |
| Game-Icons.net | 4200+ SVG 图标 | CC-BY 3.0（**须署名作者**） | 上游 GitHub 索引，浏览器直连 | SVG 直链 |
| Iconify | 296 套 UI 图标 / 626,980 个 | 逐集许可（Apache-2.0 / MIT / CC0 / CC-BY…） | 官方搜索 API，浏览器直连 | SVG 直链 |
| Kenney.nl | 219 个 2D/3D/UI/音频素材包 | CC0 | Host 代理解析官网分页 | 跳素材包页 |
| OpenGameArt (CC0) | 游戏素材（CC0 过滤） | CC0 | 经 Host 代理解析搜索页 | 跳原页 |
| Quaternius | 85 个低多边形素材包 | CC0 | 官网目录，浏览器直连 | 跳素材包页 |
| Poly Pizza | 低多边形 3D 模型 | CC0 / CC-BY（逐条 licence） | 经 Host 代理 | 跳原页 |
| Mint Free 3D Models | 9,659 个带贴图 GLB 模型 | CC0 | 官方 `catalog.json`，浏览器直连 | GLB 直链 |
| Horrd | 模型与贴图 | CC0-1.0（逐条标注） | 官方 `catalog.json`，浏览器直连 | GLB 直链，只有预览图时打开来源页 |
| Google Fonts | 开源 TTF 字体 | OFL / Apache / UFL | 上游 GitHub 文件树，默认停用 | TTF 直链 |

资源大类分 10 种：`3D模型`、`贴图材质`、`HDRI`、`图标`、`UI`、`特效动效`、`字体`、`参考图`、`素材包`、`音频`，用于在筛选芯片里直接指定类型（例如选 `UI` 或 `特效动效`）。

Poly Haven HDRI 目录约 1.2 MB（1,088 条），NASA 3D Resources 的 GitHub 仓库树约 0.4 MB（257 个 GLB），Iconify 集合许可表约 120 KB（296 套），三者首次检索后本会话内缓存。Mint 与 Horrd 的目录约 5–7 MB，首次检索需数秒，之后本会话内缓存；Google Fonts 同理，默认停用以免拖慢常规搜索，可在「管理搜索源」中启用。Game-Icons 首次搜索拉取一次图标索引（约 1 MB），本会话内缓存。

其余 gresource 站点（itch.io、Pixabay、Freesound、Mixamo、Textures.com 等）没有免密钥公开 API、需要登录或不允许跨域，因此收录在「GResource 目录」中直达原站，不伪装成可搜索源。

## 安装

从 GitHub 安装（推荐）：

```sh
dsh plugin --profile <profile> add github:wanzaixiaoxin/dsh-art-resource-search
```

也可在 Releases 页下载 `dsh-art-resource-search-0.4.0.tgz` 后本地安装。安装或升级后按宿主提示重启或刷新。本包尚未发布到 npm，原因见 [PUBLISHING.md](PUBLISHING.md)。

## 授权提示

- **Poly Haven / ambientCG / Kenney / Quaternius / Mint / Horrd**：CC0，可商用、免署名；Horrd 逐条标注许可，Mint 目录还汇总了 Kenney、Quaternius、Poly Haven、Smithsonian 等原始 CC0 来源。
- **Sketchfab**：只查询 API 标记为可下载且 CC0 的模型；单条授权仍要看原页。https://api.sketchfab.com
- **Sketchfab (CC-BY)**：只查询 API 标记可下载且 CC-BY 的模型（默认停用），**必须署名作者**。
- **NASA Images**：参考图片，不是 3D 模型库；授权与署名要求逐条不同，用前核对原页。
- **NASA 3D Resources**：NASA 官方 3D 模型，公有领域，GLB 直链。
- **3DTextures.me**：站点声明 CC0，逐条复核更稳。
- **Met**：`isPublicDomain` 只描述作品本身，摄影/修复版权另计。
- **Cleveland Museum of Art**：只请求 `cc0=1` 的 Open Access 记录（`share_license_status=CC0`），用前看原页。
- **Poly Pizza**：逐条 `licence` 为 CC0 1.0 或 CC-BY 3.0；**CC-BY 必须署名作者**（结果卡片带 creator）。
- **OpenGameArt**：只返回 `field_art_licenses_tid[]=4`（CC0）过滤后的结果；作者与详情看原页。
- **Game-Icons.net**：CC-BY 3.0，**分发时必须署名图标作者**（结果卡片与详情里带作者名）。
- **Iconify**：每个图标集独立许可（Apache-2.0 / MIT / CC0 / CC-BY / GPL 等，详情与结果卡片显示 `license.spdx`）；CC-BY 须署名，GPL 类须遵守对应条款。
- **Google Fonts**：按字体家族目录区分 OFL / Apache / UFL，商用前看原页。
- **GResource 目录**：许可标签来自索引，商用/署名列只作筛选参考，最终以每个资源原页为准。索引文档本身采用 CC0 1.0 发布，本插件内嵌其结构化快照并保留上游署名。

搜索源可在插件「管理搜索源」中启停、编辑或删除。自定义 JSON 源需填写 API URL、列表路径及字段映射。浏览器安全策略要求目标 API 开放 CORS；不开放 CORS 的源需由插件 Host 代理支持，不能仅靠填写 URL 绕过。

搜索结果仅用于发现、预览与获取。商业使用、再分发和署名义务以每个资源原始页面及其许可证为准；不要把来源网站整体授权状态当作单条资源授权。

## 当前限制

本插件使用固定的中英关键词映射与本地相关度排序，不调用大模型。所有源共用同一个字段打分器（名称 10 分、标签 5 分、分类 3 分、描述 1 分，整词匹配并兼容简单复数），不采用 API 返回顺序；同名去重，每源最多进入 24 条、候选最多 120 条，前端按 24 条分页。默认开启「严格匹配」要求多词全部命中，无结果时可一键切为任一匹配。搜索质量仍受各资源站 API 的目录内容与关键词影响，预览页会展示原始来源与授权信息供复核。

Host 同源代理仅转发代码内白名单的 ambientCG、Sketchfab、NASA 图片库、3DTextures.me、Kenney、Cleveland Museum of Art、Poly Pizza 与 OpenGameArt，不接受任意目标 URL，避免成为开放代理；Kenney 全量目录在 Host 侧缓存 30 分钟。添加新源需审查其 API、授权、CORS/代理需求后再改代码。

## 开发与发布

```sh
node scripts/smoke.mjs          # 39 项冒烟测试：结构、目录快照、17 个引擎实跑、资源大类/严格匹配、相关度回归、下载解析、Host 代理
node scripts/sync-gresource.mjs # 从 gresource 上游刷新内嵌目录快照
npm pack --dry-run              # 预览发布文件（7 个）
```

分发走 GitHub（tag `v0.4.0` + Release 附件 `dsh-art-resource-search-0.4.0.tgz`），社区目录条目不依赖 npm：`awesome-dsh-plugin` 的条目只记录仓库地址、分类与描述，dsh-m 用 `github:wanzaixiaoxin/dsh-art-resource-search` 按 tag 锁定 commit 安装。市场条目状态见 `market-submission.json`。

## License

MIT（内嵌 gresource 目录数据遵循上游 CC0 1.0）
