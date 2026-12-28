# 发布清单 / Publishing checklist

- 作者：`wanzaixiaoxin`
- 仓库：<https://github.com/wanzaixiaoxin/dsh-art-resource-search>
- 当前版本：`v0.3.0`（tag 已推送，Release：<https://github.com/wanzaixiaoxin/dsh-art-resource-search/releases/tag/v0.3.0>，附件 `dsh-art-resource-search-0.3.0.tgz`，35952 字节）
- 社区条目：`market-submission/wanzaixiaoxin__dsh-art-resource-search.yml`
- 社区目录首次收录 PR：#22134（已合并，2026-12-11）
- 本轮条目更新 PR：<https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27542>（CI `check` success，mergeable）
- 开放插件市场（dshopen.org）收录申请：<https://github.com/polang233/dsh-plugin-index/issues/1394>（OPEN，等待审核；按固定 GitHub commit 提交）

## v0.3.0 已完成

| 项 | 状态 |
| --- | --- |
| 最新提交推送 `main` | ✅ 见 v0.3.0 tag |
| tag `v0.3.0` + Release + tgz 附件 | ✅ 35952 字节，SHA-256 `B9D5F2D399B2B3BBAB905F41779885A0CE6F820500B3A90E055C294D9C285D49` |
| `npm pack` | ✅ 7 文件 / 36.0 kB |
| `node --use-system-ca scripts/smoke.mjs` | ✅ 36/36（16 个引擎实跑 + 相关度回归 + 筛选 + Host 代理） |
| 安装副本复测（解包 tgz 后 `SMOKE_ROOT` 跑 smoke） | ✅ 36/36 |
| 社区目录条目（已收录） | ✅ PR #22134 merged；本轮描述更新 PR #27542 已开，CI success |

## v0.3.0 发布记录

- Poly Haven HDRI：新增 `polyhaven-hdri` 源，1,088 条，`SOURCES_VERSION` 3 → 5，`resolvePolyHavenDownload` 增加 HDRI 分支
- 搜索结果新增 授权 / 来源 / 类型 三组筛选芯片（可叠加、可清除、显示筛选后条数）
- 新增 5 个源：Cleveland Museum of Art（CC0）、NASA 3D Resources（257 GLB）、Poly Pizza（CC0 / CC-BY）、OpenGameArt CC0、Sketchfab (CC-BY，默认停用)
- 16 个引擎 / 19 个默认源；smoke 36/36
- Release：<https://github.com/wanzaixiaoxin/dsh-art-resource-search/releases/tag/v0.3.0>

## 更早版本

- v0.2.0 — GResource 目录、12 引擎 / 13 默认源、直链下载、相关度修复
- v0.1.1 — 3DTextures.me、Met、Game-Icons.net
- v0.1.0 — 初版

## npm 不是必需的

`awesome-dsh-plugin` 的社区条目只记录 `url` / `name` / `category` / `description`，**没有 npm 字段**。dsh-m 对 GitHub 源条目用 `github:wanzaixiaoxin/dsh-art-resource-search` 按 tag 锁定 commit 安装，所以不发布 npm 也能进市场、也能被安装。

## 收录后验证

```sh
dsh plugin --profile <profile> add github:wanzaixiaoxin/dsh-art-resource-search
```

重启 DSH 后确认：侧栏出现入口、搜索有结果、Host 代理对白名单外来源仍返回 400。
