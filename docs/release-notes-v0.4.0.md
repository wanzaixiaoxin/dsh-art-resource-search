## DSH Art Resource Search 0.4.0

针对「资源量少」与「指定类型搜索难」两条反馈，重构检索体验并接入 Iconify UI 图标库。

### 检索体验

- **规范资源大类**：每条结果新增 `category`（`3D模型` / `贴图材质` / `HDRI` / `图标` / `UI` / `特效动效` / `字体` / `参考图` / `素材包` / `音频`），结果卡片与筛选芯片统一展示，带计数。
- **严格匹配开关**：默认开启，多词查询要求每个词都命中（不再出现 `anime ui` 被 Anime 人物模型刷屏）；无结果时提供一键切换「任一匹配」。
- **候选池扩容 + 分页**：每源上限 12 → 24，总上限 60 → 120，前端按 24 条「加载更多」；筛选在大类维度上从完整候选池生效，不再出现「筛选后 0 条」。
- **中文词表扩充**：新增 `界面→ui`、`按钮→button`、`对话框→dialogue box`、`特效→effect`、`动效→animation`、`粒子→particle`、`斩击→slash`、`受击→hit`、`魔法阵→magic circle`、`像素→pixel`、`二次元→anime`、`战斗→battle` 等；多词短语（如 `篮球场→basketball court`）保持原子匹配。

### 新增源：Iconify UI 图标

- 1 个新引擎 `iconify`，官方搜索 API，浏览器直连；296 套图标集 / 626,980 个图标，逐条标注 `license.spdx`（Apache-2.0 / MIT / CC0 / CC-BY…）。
- 现共 17 类引擎 / 20 个默认源，`SOURCES_VERSION` 5 → 6。

### 顺手修复

- Kenney 官网把缩略图 URL 改成 HTML 实体转义（`&#x3A;&#x2F;&#x2F;`），Host 代理现统一解码，缩略图恢复。

### 验证

```
node --use-system-ca scripts/smoke.mjs   →  39/39
npm pack                                 →  7 files, 38986 bytes
```

实测查询：`像素 UI` → 5 条全为 UI；`slash effect` → 4 条全为特效动效；`ui` → 33 条（含 24 个 Iconify 图标）；`武器` → 120 条候选 / 154 总候选。

### 安装 / 升级

```sh
dsh plugin --profile <profile> add github:wanzaixiaoxin/dsh-art-resource-search
```

或下载下方 `dsh-art-resource-search-0.4.0.tgz`。

上一版：v0.3.0（Poly Haven HDRI、搜索筛选、5 个新源）。
