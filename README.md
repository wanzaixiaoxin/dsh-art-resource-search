# DSH Art Resource Search

在 DSH 侧栏内搜索并预览 3D 模型、PBR 材质、贴图与参考图片。支持 Poly Haven、ambientCG、Sketchfab 可下载 CC0 模型、NASA 图片库、3DTextures.me、大都会博物馆 Met、Game-Icons.net；部分数据源经本机 DSH Host 同源代理访问。

## 数据源

| 源 | 内容 | 授权 | 接入方式 |
| --- | --- | --- | --- |
| Poly Haven | 3D 模型 / PBR 贴图 / HDRI | CC0 | 官方 API，浏览器直连 |
| ambientCG | PBR 材质 / 模型 | CC0 | Host 同源代理 |
| Sketchfab | 仅 API 标记可下载且 CC0 的模型 | CC0 | Host 同源代理 |
| NASA 图片库 | 航天影像与参考图 | 逐项核验 | Host 同源代理 |
| 3DTextures.me | 无缝 PBR 贴图 | CC0（站点声明） | WordPress REST，浏览器直连 |
| 大都会博物馆 Met | 艺术参考图 | 公有领域标记仅代表作品本身 | 官方 API，浏览器直连 |
| Game-Icons.net | 4200+ SVG 图标 | CC-BY 3.0（**须署名作者**） | 上游图标库索引，浏览器直连 |

后三个源来自 [wanzaixiaoxin/gresource](https://github.com/wanzaixiaoxin/gresource) 免费素材索引里可程序化访问的部分。索引中其余站点（Kenney、OpenGameArt、itch.io、Pixabay、Freesound 等）没有免密钥公开 API，或不允许跨域，因此没有接入；填 URL 硬接会直接报 CORS 错误。

Game-Icons 首次搜索会拉取一次图标索引（约 4200 个文件，数秒），本会话内缓存。

## 安装

从 GitHub 安装（推荐）：

```sh
dsh plugin --profile <profile> add github:wanzaixiaoxin/dsh-art-resource-search
```

也可在 Releases 页下载 `dsh-art-resource-search-0.1.1.tgz` 后本地安装。安装或升级后按宿主提示重启或刷新。本包尚未发布到 npm，原因见 [PUBLISHING.md](PUBLISHING.md)。

## 授权提示

- **Poly Haven**：CC0。https://polyhaven.com/license
- **ambientCG**：CC0。https://ambientcg.com/license
- **Sketchfab**：只查询 API 标记为可下载且 CC0 的模型；单条授权仍要看原页。https://api.sketchfab.com
- **NASA Images**：参考图片，不是 3D 模型库；授权与署名要求逐条不同，用前核对原页。
- **3DTextures.me**：站点声明 CC0，逐条复核更稳。
- **Met**：`isPublicDomain` 只描述作品本身，摄影/修复版权另计。
- **Game-Icons.net**：CC-BY 3.0，**分发时必须署名图标作者**（结果卡片里带作者名）。

搜索源可在插件「管理搜索源」中启停、编辑或删除。自定义 JSON 源需填写 API URL、列表路径及字段映射。浏览器安全策略要求目标 API 开放 CORS；不开放 CORS 的源需由插件 Host 代理支持，不能仅靠填写 URL 绕过。

搜索结果仅用于发现与预览。商业使用、再分发和署名义务以每个资源原始页面及其许可证为准；不要把来源网站整体授权状态当作单条资源授权。

搜索源可在插件「管理搜索源」中启停、编辑或删除。自定义 JSON 源需填写 API URL、列表路径及字段映射。浏览器安全策略要求目标 API 开放 CORS；不开放 CORS 的源需由插件 Host 代理支持，不能仅靠填写 URL 绕过。

搜索结果仅用于发现与预览。商业使用、再分发和署名义务以每个资源原始页面及其许可证为准；不要把来源网站整体授权状态当作单条资源授权。

## 当前限制

本插件使用固定的中英关键词映射与本地相关度排序，不调用大模型。搜索质量受各资源站 API 的目录内容与关键词影响；模型可能出现近似词误匹配，预览页会展示原始来源与授权信息供复核。

Host 同源代理仅转发代码内白名单的 ambientCG、Sketchfab 与 NASA API，不接受任意目标 URL，避免成为开放代理。添加新源需审查其 API、授权、CORS/代理需求后再改代码。

## 开发与发布

```sh
node scripts/smoke.mjs      # 14 项冒烟测试：结构、源迁移、三个新引擎实跑、Host 代理
npm pack --dry-run          # 预览发布文件（7 个）
```

分发走 GitHub（tag `v0.1.1` + Release 附件），社区目录条目不依赖 npm：`awesome-dsh-plugin` 的条目只记录仓库地址、分类与描述，dsh-m 用 `github:wanzaixiaoxin/dsh-art-resource-search` 按 tag 锁定 commit 安装。剩余步骤见 [PUBLISHING.md](PUBLISHING.md)。

## License

MIT
