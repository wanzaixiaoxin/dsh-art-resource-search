# 发布清单 / Publishing checklist

- 作者：`wanzaixiaoxin`
- 仓库：<https://github.com/wanzaixiaoxin/dsh-art-resource-search>
- 当前版本：`v0.4.0`（tag 已推送，Release：<https://github.com/wanzaixiaoxin/dsh-art-resource-search/releases/tag/v0.4.0>，附件 `dsh-art-resource-search-0.4.0.tgz`，38986 字节）
- 社区条目：`market-submission/wanzaixiaoxin__dsh-art-resource-search.yml`
- 社区目录首次收录 PR：#22134（已合并，2026-12-11）
- 本轮条目更新 PR：<https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27912>（CI `check` success，mergeable）

## v0.4.0 已完成

| 项 | 状态 |
| --- | --- |
| 最新提交推送 `main` | ✅ 见 v0.4.0 tag |
| tag `v0.4.0` + Release + tgz 附件 | ✅ 38986 字节，SHA-256 `E91810084C144454EA578D27D93CD596B9C799C1077214390DC0CE3D1B50A768` |
| `npm pack` | ✅ 7 文件 / 38.9 kB |
| `node --use-system-ca scripts/smoke.mjs` | ✅ 39/39（17 个引擎实跑 + 资源大类 + 严格匹配 + 相关度回归 + Host 代理） |
| 安装副本复测（解包 tgz 后 `SMOKE_ROOT` 跑 smoke） | ✅ 39/39 |

## v0.4.0 发布记录

- 资源大类筛选（10 类）+ 严格匹配开关 + 候选池 60→120、每源 12→24 + 分页
- 中文 UI / 特效 / 动效 / 风格词表扩充，短语原子匹配
- 新增 `iconify` 引擎（296 套装 / 626,980 图标，逐集许可），17 引擎 / 20 默认源，`SOURCES_VERSION` 5→6
- 修复 Kenney 缩略图 URL 的 HTML 实体转义
- Release：<https://github.com/wanzaixiaoxin/dsh-art-resource-search/releases/tag/v0.4.0>

## 更早版本

- v0.3.0 — Poly Haven HDRI、搜索筛选、Cleveland / NASA 3D / Poly Pizza / OpenGameArt CC0 / Sketchfab CC-BY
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
