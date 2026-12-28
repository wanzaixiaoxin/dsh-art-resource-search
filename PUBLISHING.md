# 发布清单 / Publishing checklist

- 作者：`wanzaixiaoxin`
- 仓库：<https://github.com/wanzaixiaoxin/dsh-art-resource-search>
- 版本：`v0.2.0`（tag 已推送，Release 已建：<https://github.com/wanzaixiaoxin/dsh-art-resource-search/releases/tag/v0.2.0>，附件 `dsh-art-resource-search-0.2.0.tgz` 32667 字节）
- 社区条目：`market-submission/wanzaixiaoxin__dsh-art-resource-search.yml`
- 提交 PR：<https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/22134>

## 已完成

| 项 | 状态 |
| --- | --- |
| 公开 GitHub 仓库 + `dsh-plugin` topic | ✅ 已完成并核验 |
| 首次提交推送 `main` | ✅ `f8c5d95` |
| 最新提交推送 `main` | ✅ `c24df6b`（v0.2.0 资源链完善） |
| tag `v0.1.0` / `v0.1.1` / `v0.2.0` + Release + tgz 附件 | ✅ 均已核验可下载 |
| `npm pack` | ✅ 7 文件 / 32.7 KB |
| `node scripts/smoke.mjs` | ✅ 28/28（12 个引擎实跑 + 相关度回归 + Host 代理） |
| 安装副本复测（解包 tgz 后 `SMOKE_ROOT` 跑 smoke） | ✅ 28/28 |
| 社区目录 PR #22134 | ✅ 已开，`mergeable_state=clean`，CI `check` 结论 success（对应 v0.1.1 条目） |

## v0.2.0 发布记录

- 参考 [wanzaixiaoxin/gresource](https://github.com/wanzaixiaoxin/gresource) 新增 5 个可检索源：Kenney、Quaternius、Mint 3D、Horrd、Google Fonts（12 个引擎 / 13 个默认源）
- 新增「GResource 目录」标签页：90 条资源、13 个分类，内嵌 CC0 快照 + 上游刷新脚本
- 直链下载、复制署名/授权；统一相关度打分、同名去重、每源最多 12 条
- Release：<https://github.com/wanzaixiaoxin/dsh-art-resource-search/releases/tag/v0.2.0>

## npm 不是必需的

`awesome-dsh-plugin` 的社区条目只记录 `url` / `name` / `category` / `description`，**没有 npm 字段**。dsh-m 对 GitHub 源条目用 `github:wanzaixiaoxin/dsh-art-resource-search` 按 tag 锁定 commit 安装，所以不发布 npm 也能进市场、也能被安装。

npm 只影响一件事：市场卡片上不显示下载量。想补的话，等 2FA 方便时单独处理，与收录进度无关。

## 剩余步骤：社区目录 PR

前置条件：仓库创建满 **24 小时**（CI 自动检查这一点），即 **2026-12-11 09:10 (+08:00)** 之后。

1. Fork `https://github.com/awesome-dsh-plugin/awesome-dsh-plugin`
2. 把 `market-submission/wanzaixiaoxin__dsh-art-resource-search.yml` 放到 `data/plugins/wanzaixiaoxin__dsh-art-resource-search.yml`（文件名必须与 `url` 推导的 slug 一致，已核对）
3. 只提交这一个文件；该仓库两个 README 由脚本生成，不要手改
4. 开 PR，按 `awesome-dsh-plugin/pr-body.md` 的清单逐条勾选

条目字段约束（摘自 `contributing.md`）：

- `url` 必须是 `https://github.com/<owner>/<repo>` 形状
- `category` 必须是社区分类之一；本插件用 `tools`
- `description.en` 必填、单行、以句号结尾；`description.zh` 可选
- `icon` / `tarball` 若填，必须托管在 GitHub（位图 / `.tgz`）。本条目没填 `icon`，缺省会回退作者头像；仓库根有 `icon.svg`，但 SVG 不被接受，需要的话得另传 180×180 PNG
- 文件里不要写注释
- 描述只说功能，不带营销词，且会与代码核对

## 收录后验证

```sh
dsh plugin --profile <profile> add github:wanzaixiaoxin/dsh-art-resource-search
```

重启 DSH 后确认：侧栏出现入口、搜索有结果、Host 代理对白名单外来源仍返回 400。
