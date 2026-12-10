# DSH Art Resource Search

在 DSH 侧栏内搜索并预览 3D 模型、PBR 材质与参考图片。支持 Poly Haven、ambientCG、Sketchfab 可下载 CC0 模型、NASA 图片库；部分数据源经本机 DSH Host 同源代理访问。

## 安装

从 GitHub 安装（推荐）：

```sh
dsh plugin --profile <profile> add github:wanzaixiaoxin/dsh-art-resource-search
```

也可在 Releases 页下载 `dsh-art-resource-search-0.1.0.tgz` 后本地安装。安装或升级后按宿主提示重启或刷新。本包尚未发布到 npm，原因见 [PUBLISHING.md](PUBLISHING.md)。

## 数据源与授权提示

- **Poly Haven**：模型与贴图，CC0。官方来源与授权说明见 https://polyhaven.com/license
- **ambientCG**：PBR 材质与模型，CC0。授权说明见 https://ambientcg.com/license
- **Sketchfab**：仅查询 API 标记为可下载且 CC0 的模型；实际条目授权请打开原页复核。API: https://api.sketchfab.com
- **NASA Images**：参考图片，不是 3D 模型库；NASA 图片/媒体授权和署名要求可能随条目而异，使用前需核对原页。

搜索源可在插件「管理搜索源」中启停、编辑或删除。自定义 JSON 源需填写 API URL、列表路径及字段映射。浏览器安全策略要求目标 API 开放 CORS；不开放 CORS 的源需由插件 Host 代理支持，不能仅靠填写 URL 绕过。

搜索结果仅用于发现与预览。商业使用、再分发和署名义务以每个资源原始页面及其许可证为准；不要把来源网站整体授权状态当作单条资源授权。

## 当前限制

本插件使用固定的中英关键词映射与本地相关度排序，不调用大模型。搜索质量受各资源站 API 的目录内容与关键词影响；模型可能出现近似词误匹配，预览页会展示原始来源与授权信息供复核。

Host 同源代理仅转发代码内白名单的 ambientCG、Sketchfab 与 NASA API，不接受任意目标 URL，避免成为开放代理。添加新源需审查其 API、授权、CORS/代理需求后再改代码。

## 开发与发布

```sh
node scripts/smoke.mjs      # 10 项冒烟测试，含真实 ambientCG 代理请求
npm pack --dry-run          # 预览发布文件（7 个）
```

分发走 GitHub（tag `v0.1.0` + Release 附件），社区目录条目不依赖 npm：`awesome-dsh-plugin` 的条目只记录仓库地址、分类与描述，dsh-m 用 `github:wanzaixiaoxin/dsh-art-resource-search` 按 tag 锁定 commit 安装。剩余步骤见 [PUBLISHING.md](PUBLISHING.md)。

## License

MIT
