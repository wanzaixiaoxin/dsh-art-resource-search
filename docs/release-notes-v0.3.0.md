## DSH Art Resource Search 0.3.0

在 0.2.0 基础上继续补全：新增 5 个可检索源与 1,088 条 Poly Haven HDRI，并给搜索结果加入可叠加筛选。

### 新增搜索源（16 个引擎 / 19 个默认源，含 2 个默认停用）

| 源 | 内容 | 授权 | 接入 |
| --- | --- | --- | --- |
| Poly Haven HDRI | 1,088 条 HDRI 环境贴图（.hdr / .exr） | CC0 | Poly Haven 官方 API，浏览器直连 |
| Cleveland Museum of Art | 艺术参考图，`cc0=1` 过滤 | CC0 | Open Access API，经 Host 代理 |
| NASA 3D Resources | 257 个 GLB 航天模型 | 公有领域 | GitHub 仓库树，浏览器直连 |
| Poly Pizza | 低多边形 3D 模型，逐条 licence | CC0 / CC-BY 3.0 | 搜索 API，经 Host 代理 |
| OpenGameArt (CC0) | CC0 过滤后的游戏素材 | CC0 | Host 代理解析搜索页 |
| Sketchfab (CC-BY) | 仅 API 标记可下载且 CC-BY 的模型，默认停用 | CC-BY（需署名） | Host 同源代理 |

### 搜索筛选

- 搜索结果上方新增 授权 / 来源 / 类型 三组筛选芯片；可叠加，再点取消，带「清除筛选」与「筛选后 m / n 条」提示
- 重新搜索会清空已选筛选
- 中英文文案与样式同步

### 修复与改进

- Sketchfab 结果从 API 的 `license.label` 正确读取许可（不再一律显示 CC0）；新增的 CC-BY 源显示「CC-BY（需署名）」
- `SOURCES_VERSION` 3 → 5，已装用户升级后自动补齐新默认源
- Host 同源代理白名单新增 Cleveland、Poly Pizza、OpenGameArt、Sketchfab CC-BY 入口

### 验证

```
node --use-system-ca scripts/smoke.mjs   →  36/36
npm pack                                 →  7 files, 35,952 bytes (sha256 B9D5F2D3…5D49)
```

覆盖：结构、目录快照、16 个引擎实跑、相关度回归、下载解析、Host 代理真实转发、筛选逻辑。

### 安装 / 升级

```sh
dsh plugin --profile <profile> add github:wanzaixiaoxin/dsh-art-resource-search
```

或下载下方 `dsh-art-resource-search-0.3.0.tgz`。

上一版：v0.2.0（gresource 目录与 12 引擎资源链）。
