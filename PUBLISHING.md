# 发布清单 / Publishing checklist

目标：把本目录发布为公开 npm 包 `dsh-art-resource-search`，并提交到 `awesome-dsh-plugin` 社区目录。

- 作者：`wanzaixiaoxin`
- 仓库：`https://github.com/wanzaixiaoxin/dsh-art-resource-search`
- 条目文件（已生成，复制即可）：`market-submission/wanzaixiaoxin__dsh-art-resource-search.yml`

本地已完成：包结构、元数据（含 repository/homepage/bugs）、README、LICENSE、图标、cordis 补丁、社区条目 YAML、git 仓库与首次提交，以及 `npm pack` 预检和 `node scripts/smoke.mjs` 冒烟测试（10 项，含真实 ambientCG 代理请求；另对 `npm install <tgz>` 后的安装副本重跑同一套测试通过）。

下面每一步都需要你的账号权限，无法由 agent 代为完成。

## 1. 创建并推送 GitHub 仓库

在 GitHub 上新建**公开**仓库 `wanzaixiaoxin/dsh-art-resource-search`，不要勾选初始化 README（本地已有提交）。然后在本目录执行：

```sh
git remote add origin https://github.com/wanzaixiaoxin/dsh-art-resource-search.git
git push -u origin main
```

推送成功后，到仓库 **About → Topics** 添加 `dsh-plugin`（社区 CI 会检查）。

## 2. 发布 npm

你的 npm 默认 registry 是 `registry.npmmirror.com`（镜像只读，不能发布）。本包 `publishConfig` 已锁定 `https://registry.npmjs.org/`，不必改全局配置。

```sh
npm login
npm publish
```

发布后用产物核对，不要只看命令输出：

```sh
npm view dsh-art-resource-search dist-tags.latest version
```

确认 `dist-tags.latest` 是 `0.1.0` 且 `dist.tarball` 能下载。国内镜像可能短时间仍显示旧占位，可请求刷新后等几分钟：

```sh
curl -X PUT https://registry.npmmirror.com/dsh-art-resource-search/sync
```

## 3. 提交社区目录条目

前置条件：仓库存在满 **1 天**（CI 自动检查）。

1. Fork `https://github.com/awesome-dsh-plugin/awesome-dsh-plugin`。
2. 把 `market-submission/wanzaixiaoxin__dsh-art-resource-search.yml` 复制为 `data/plugins/wanzaixiaoxin__dsh-art-resource-search.yml`（文件名必须与 `url` 推导的 slug 一致）。
3. 只提交这一个文件；该仓库两个 README 是脚本生成的，不要手改。
4. 开 PR，按 `awesome-dsh-plugin/pr-body.md` 的清单逐条勾选。

条目字段约束（摘自该仓库 `contributing.md`）：

- `url` 必须形如 `https://github.com/<owner>/<repo>`，无多余路径。
- `category` 必须是社区分类之一；本插件用 `tools`。
- `description.en` 必填、单行、以句号结尾；`description.zh` 可选。
- `icon`/`tarball` 若填，必须是 GitHub 托管的位图 / `.tgz`。因此本条目**不写 icon**（jsDelivr SVG 不合格，缺省会回退作者头像）。若要图标，先往仓库传 180×180 PNG 再补一行。
- 文件里不要写注释。

## 4. 发布后验证

```sh
dsh plugin --profile <profile> add dsh-art-resource-search
```

重启 DSH 后确认：侧栏出现入口、搜索能出结果、Host 代理对白名单外来源仍返回 400。
