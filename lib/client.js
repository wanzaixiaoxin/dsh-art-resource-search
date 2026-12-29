window.__ModuleLoader__.load({
	id: `dsh-art-resource-search`,
	factory: (require) => {
		var module = { exports: {} }
		var exports = module.exports
		var React = require('react')
		var h = React.createElement
		var useState = React.useState
		var useEffect = React.useEffect || function () {}

		//#region constants
		var PANEL_ID = 'art-resource-ledger'
		var NS = 'artResourceLedger'
		var SOURCES_KEY = '{{SECRET_h3m8d5pq}}'
		var PROXY = '/__art_assets_proxy__'
		var SOURCES_VER_KEY = 'dsh-art-resource-search.sources.version'
		var SOURCES_VERSION = '6'
		var GRESOURCE_URL = 'https://raw.githubusercontent.com/wanzaixiaoxin/gresource/main/data/assets.json'
		var CACHE = {}
		//#endregion

		//#region gresource snapshot
		var GRESOURCE_SNAPSHOT = {"version":1,"updated":"2026-12-24","curated_cc0":["kenney-nl","pixel-frog","quaternius","mint-free-3d-models","ambientcg","poly-haven","kenney-音频包","ui-pack"],"categories":[{"id":"index-repos","title_zh":"GitHub 索引仓库","title_en":"GitHub Index Repositories","group":"meta"},{"id":"ai-search","title_zh":"搜索 / 索引类","title_en":"Search / Index","group":"ai"},{"id":"ai-generate","title_zh":"AI 生成类","title_en":"AI Generation","group":"ai"},{"id":"all-in-one","title_zh":"综合素材站","title_en":"All-in-One Asset Sites","group":"asset"},{"id":"kenney-packs","title_zh":"Kenney 精选素材包（全部 CC0）","title_en":"Curated Kenney Packs (all CC0)","group":"asset"},{"id":"2d","title_zh":"2D 图片 / 精灵 / 像素画","title_en":"2D Art / Sprites / Pixel Art","group":"asset"},{"id":"3d","title_zh":"3D 模型","title_en":"3D Models","group":"asset"},{"id":"textures","title_zh":"贴图 / 材质","title_en":"Textures / Materials","group":"asset"},{"id":"sfx","title_zh":"音效","title_en":"Sound Effects","group":"asset"},{"id":"music","title_zh":"音乐","title_en":"Music","group":"asset"},{"id":"icons","title_zh":"图标 / UI","title_en":"Icons / UI","group":"asset"},{"id":"fonts","title_zh":"字体","title_en":"Fonts","group":"asset"},{"id":"tools","title_zh":"素材制作工具","title_en":"Asset Creation Tools","group":"meta"}],"resources":[{"id":"calinou-awesome-gamedev","category":"index-repos","name":"Calinou/awesome-gamedev","name_en":"Calinou/awesome-gamedev","url":"https://github.com/Calinou/awesome-gamedev","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"经典 awesome 列表，自由/开源游戏开发资源","desc_en":"Classic awesome list of free/libre game development resources"},{"id":"skywind3000-awesome-gamedev","category":"index-repos","name":"skywind3000/awesome-gamedev","name_en":"skywind3000/awesome-gamedev","url":"https://github.com/skywind3000/awesome-gamedev","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"游戏开发资源大全（素材、工具、引擎、教程）","desc_en":"Gamedev resources: assets, tools, engines, tutorials"},{"id":"madjin-awesome-cc0","category":"index-repos","name":"madjin/awesome-cc0","name_en":"madjin/awesome-cc0","url":"https://github.com/madjin/awesome-cc0","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"专门收集 CC0 免版权素材","desc_en":"Dedicated to CC0 (public domain) assets"},{"id":"hotpotdesign-game-assets-and-resources","category":"index-repos","name":"HotpotDesign/Game-Assets-And-Resources","name_en":"HotpotDesign/Game-Assets-And-Resources","url":"https://github.com/HotpotDesign/Game-Assets-And-Resources","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"150+ 素材站点整理（免费 + 付费）","desc_en":"150+ asset sites (free + paid)"},{"id":"teamgravitydev-gamedev-free-resources","category":"index-repos","name":"teamgravitydev/gamedev-free-resources","name_en":"teamgravitydev/gamedev-free-resources","url":"https://github.com/teamgravitydev/gamedev-free-resources","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"完全免费的 2D/3D/音频素材整理","desc_en":"Completely free 2D/3D/audio assets"},{"id":"ahnerd-creative-commons-game-assets-collection","category":"index-repos","name":"ahnerd/creative-commons-game-assets-collection","name_en":"ahnerd/creative-commons-game-assets-collection","url":"https://github.com/ahnerd/creative-commons-game-assets-collection","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"CC 协议素材站集合","desc_en":"Creative Commons asset site collection"},{"id":"butstill-unityresourcemegalist","category":"index-repos","name":"butStill/UnityResourceMegaList","name_en":"butStill/UnityResourceMegaList","url":"https://github.com/butStill/UnityResourceMegaList","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"偏 Unity 的免费资源大列表","desc_en":"Unity-focused free resource mega list"},{"id":"sudoriaa-game-asset-finder-mcp","category":"ai-search","name":"sudoriaa/game-asset-finder-mcp","name_en":"sudoriaa/game-asset-finder-mcp","url":"https://github.com/sudoriaa/game-asset-finder-mcp","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"「搜索优先」MCP，聚合多个公开素材源 + 本地素材库，支持中文关键词扩展、许可标注","desc_en":"Search-first MCP aggregating multiple public asset sources + local libraries, with keyword expansion and license labeling","featured":true,"type":{"zh":"MCP","en":"MCP"}},{"id":"zhsj0089944-roblox-free-assets-skill","category":"ai-search","name":"zhsj0089944/roblox-free-assets.skill","name_en":"zhsj0089944/roblox-free-assets.skill","url":"https://github.com/zhsj0089944/roblox-free-assets.skill","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"4176+ 免费商用图标本地索引，搜索→下载→转换全流程，支持中文关键词","desc_en":"Local index of 4,176+ free commercial-use icons; search → download → convert pipeline","type":{"zh":"Skill","en":"Skill"}},{"id":"lightblink-cocos-asset-forge-mcp","category":"ai-generate","name":"lightblink/cocos-asset-forge-mcp","name_en":"lightblink/cocos-asset-forge-mcp","url":"https://github.com/lightblink/cocos-asset-forge-mcp","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"🇨🇳 面向 Cocos Creator，生成精灵图/序列帧/瓦片图/UI/音效并自动适配导入","desc_en":"For Cocos Creator: generate sprites, sprite sheets, tilesets, UI, SFX with auto engine-ready processing","type":{"zh":"MCP","en":"MCP"}},{"id":"flux159-mcp-game-asset-gen","category":"ai-generate","name":"Flux159/mcp-game-asset-gen","name_en":"Flux159/mcp-game-asset-gen","url":"https://github.com/Flux159/mcp-game-asset-gen","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"生成角色设定图、像素画（支持透明背景）、贴图、图生 3D（GLB）","desc_en":"Character sheets, pixel art (transparent bg), textures, image-to-3D (GLB)","type":{"zh":"MCP","en":"MCP"}},{"id":"ludo-ai-ludo-mcp","category":"ai-generate","name":"Ludo-AI/ludo-mcp","name_en":"Ludo-AI/ludo-mcp","url":"https://github.com/Ludo-AI/ludo-mcp","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"商业 API：精灵、3D 模型、骨骼动画、音效、音乐、配音（需 API key）","desc_en":"Commercial API: sprites, 3D models, rigging/animation, SFX, music, voice (API key required)","type":{"zh":"MCP","en":"MCP"}},{"id":"ybuild-ai-ai-game-art-pipeline-skill","category":"ai-generate","name":"ybuild-ai/ai-game-art-pipeline-skill","name_en":"ybuild-ai/ai-game-art-pipeline-skill","url":"https://github.com/ybuild-ai/ai-game-art-pipeline-skill","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"教 Agent 把 AI 图/视频处理成可在游戏运行时使用的素材（去背、帧提取、QA）","desc_en":"Teaches agents to turn AI images/videos into runtime-ready assets (background removal, frame extraction, QA)","type":{"zh":"Skill","en":"Skill"}},{"id":"chongdashu-ai-game-spritesheets","category":"ai-generate","name":"chongdashu/ai-game-spritesheets","name_en":"chongdashu/ai-game-spritesheets","url":"https://github.com/chongdashu/ai-game-spritesheets","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"用 GPT Image + Seedance 生成一致性角色精灵表/行走循环的 prompt 管线","desc_en":"Prompt pipeline for consistent character spritesheets/walk cycles with GPT Image + Seedance","type":{"zh":"管线","en":"Pipeline"}},{"id":"kenney-nl","category":"all-in-one","name":"Kenney.nl","name_en":"Kenney.nl","url":"https://kenney.nl/assets","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"4万+ 素材（2D/3D/UI/音频），免费素材的金标准","desc_en":"40,000+ assets (2D/3D/UI/audio) — the gold standard of free game assets","featured":true},{"id":"opengameart-org","category":"all-in-one","name":"OpenGameArt.org","name_en":"OpenGameArt.org","url":"https://opengameart.org/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"社区驱动，可按 CC0/CC-BY/GPL 筛选","desc_en":"Community-driven; filter by CC0/CC-BY/GPL"},{"id":"itch-io-素材区","category":"all-in-one","name":"itch.io 素材区","name_en":"itch.io Assets","url":"https://itch.io/game-assets","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"大量免费/付费素材包，常有限免","desc_en":"Tons of free/paid asset packs, frequent limited-time freebies"},{"id":"craftpix","category":"all-in-one","name":"CraftPix","name_en":"CraftPix","url":"https://craftpix.net/freebies/","license":"Custom","license_label":{"zh":"免费区可商用","en":"Freebies OK for commercial"},"commercial":true,"desc_zh":"高质量 2D 素材，免费区持续更新","desc_en":"High-quality 2D assets, regularly updated free section"},{"id":"gameart2d","category":"all-in-one","name":"GameArt2D","name_en":"GameArt2D","url":"https://www.gameart2d.com/freebies.html","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"2D 游戏美术免费区","desc_en":"2D game art freebies"},{"id":"space-shooter-redux","category":"kenney-packs","name":"Space Shooter Redux","name_en":"Space Shooter Redux","url":"https://kenney.nl/assets/space-shooter-redux","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"太空射击素材（295 个文件：飞船/激光/特效）","desc_en":"Space shooter assets (295 files: ships/lasers/VFX)","type":{"zh":"2D","en":"2D"}},{"id":"ui-pack","category":"kenney-packs","name":"UI Pack","name_en":"UI Pack","url":"https://kenney.nl/assets/ui-pack","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"通用 UI（430 个文件：按钮/面板/滑条）","desc_en":"General UI (430 files: buttons/panels/sliders)","type":{"zh":"2D/UI","en":"2D/UI"}},{"id":"ui-pack-sci-fi","category":"kenney-packs","name":"UI Pack - Sci-Fi","name_en":"UI Pack - Sci-Fi","url":"https://kenney.nl/assets/ui-pack-sci-fi","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"科幻风 UI","desc_en":"Sci-fi style UI","type":{"zh":"2D/UI","en":"2D/UI"}},{"id":"game-icons","category":"kenney-packs","name":"Game Icons","name_en":"Game Icons","url":"https://kenney.nl/assets/game-icons","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"通用游戏图标","desc_en":"General game icons","type":{"zh":"2D/图标","en":"2D/Icons"}},{"id":"input-prompts","category":"kenney-packs","name":"Input Prompts","name_en":"Input Prompts","url":"https://kenney.nl/assets/input-prompts","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"手柄/键鼠按键提示图（Xbox/PS/Switch/Steam Deck 等）","desc_en":"Controller/keyboard button prompts (Xbox/PS/Switch/Steam Deck, etc.)","type":{"zh":"2D/UI","en":"2D/UI"}},{"id":"fantasy-ui-borders","category":"kenney-packs","name":"Fantasy UI Borders","name_en":"Fantasy UI Borders","url":"https://kenney.nl/assets/fantasy-ui-borders","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"奇幻风 UI 边框","desc_en":"Fantasy UI borders","type":{"zh":"2D/UI","en":"2D/UI"}},{"id":"impact-sounds","category":"kenney-packs","name":"Impact Sounds","name_en":"Impact Sounds","url":"https://kenney.nl/assets/impact-sounds","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"打击/碰撞音效（130 个文件）","desc_en":"Hit/impact SFX (130 files)","type":{"zh":"音频","en":"Audio"}},{"id":"interface-sounds","category":"kenney-packs","name":"Interface Sounds","name_en":"Interface Sounds","url":"https://kenney.nl/assets/interface-sounds","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"UI 交互音效","desc_en":"UI interaction SFX","type":{"zh":"音频","en":"Audio"}},{"id":"rpg-audio","category":"kenney-packs","name":"RPG Audio","name_en":"RPG Audio","url":"https://kenney.nl/assets/rpg-audio","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"RPG 音效包","desc_en":"RPG sound pack","type":{"zh":"音频","en":"Audio"}},{"id":"casino-audio","category":"kenney-packs","name":"Casino Audio","name_en":"Casino Audio","url":"https://kenney.nl/assets/casino-audio","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"棋牌/赌场音效","desc_en":"Card/casino SFX","type":{"zh":"音频","en":"Audio"}},{"id":"sci-fi-sounds","category":"kenney-packs","name":"Sci-fi Sounds","name_en":"Sci-fi Sounds","url":"https://kenney.nl/assets/sci-fi-sounds","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"科幻音效","desc_en":"Sci-fi SFX","type":{"zh":"音频","en":"Audio"}},{"id":"kenney-fonts","category":"kenney-packs","name":"Kenney Fonts","name_en":"Kenney Fonts","url":"https://kenney.nl/assets/kenney-fonts","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"游戏风格字体集","desc_en":"Game-style font collection","type":{"zh":"字体","en":"Fonts"}},{"id":"2d-kenney-nl","category":"2d","name":"Kenney.nl","name_en":"Kenney.nl","url":"https://kenney.nl/assets","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"精灵、瓦片集、UI 套件","desc_en":"Sprites, tilesets, UI kits"},{"id":"opengameart","category":"2d","name":"OpenGameArt","name_en":"OpenGameArt","url":"https://opengameart.org/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"像素画、精灵表、角色动画","desc_en":"Pixel art, spritesheets, character animations"},{"id":"pixel-frog","category":"2d","name":"Pixel Frog","name_en":"Pixel Frog","url":"https://pixelfrog-assets.itch.io/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"高质量像素风素材包","desc_en":"High-quality pixel art packs"},{"id":"0x72","category":"2d","name":"0x72","name_en":"0x72","url":"https://0x72.itch.io/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"像素风角色/环境素材","desc_en":"Pixel-style characters/environments"},{"id":"spritelib","category":"2d","name":"SpriteLib","name_en":"SpriteLib","url":"https://widgetworx.com/spritelib/","license":"Free","license_label":{"zh":"免费","en":"Free"},"desc_zh":"经典免费精灵库","desc_en":"Classic free sprite library"},{"id":"lpc-spritesheet-generator","category":"2d","name":"LPC Spritesheet Generator","name_en":"LPC Spritesheet Generator","url":"https://sanderfrenken.github.io/Universal-LPC-Spritesheet-Character-Generator/","license":"CC-BY-SA / GPL","license_label":{"zh":"CC-BY-SA / GPL","en":"CC-BY-SA / GPL"},"commercial":true,"attribution":true,"desc_zh":"万能 2D 角色生成器","desc_en":"Universal 2D character generator"},{"id":"pixabay","category":"2d","name":"Pixabay","name_en":"Pixabay","url":"https://pixabay.com/","license":"Pixabay","license_label":{"zh":"自有协议","en":"Pixabay license"},"commercial":true,"attribution":false,"desc_zh":"免费插画、矢量图，无需署名","desc_en":"Free illustrations & vectors, no attribution"},{"id":"stickpng","category":"2d","name":"StickPNG","name_en":"StickPNG","url":"https://www.stickpng.com/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"透明背景 PNG","desc_en":"Transparent-background PNGs"},{"id":"ambientcg","category":"textures","name":"ambientCG","name_en":"ambientCG","url":"https://ambientcg.com/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"1500+ PBR 材质，全贴图组","desc_en":"1,500+ PBR materials with full map sets","featured":true},{"id":"poly-haven","category":"textures","name":"Poly Haven","name_en":"Poly Haven","url":"https://polyhaven.com/textures","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"照片级 PBR 材质","desc_en":"Photorealistic PBR materials"},{"id":"3dtextures-me","category":"textures","name":"3DTextures.me","name_en":"3DTextures.me","url":"https://3dtextures.me/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"1000+ 无缝 PBR 材质","desc_en":"1,000+ seamless PBR materials"},{"id":"texture-ninja","category":"textures","name":"Texture Ninja","name_en":"Texture Ninja","url":"https://texture.ninja/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"5000+ 贴图","desc_en":"5,000+ textures"},{"id":"share-textures","category":"textures","name":"Share Textures","name_en":"Share Textures","url":"https://www.sharetextures.com/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"PBR 材质库","desc_en":"PBR material library"},{"id":"textures-com","category":"textures","name":"Textures.com","name_en":"Textures.com","url":"https://www.textures.com/","license":"Free quota","license_label":{"zh":"免费额度","en":"Free quota"},"desc_zh":"每日免费下载额度","desc_en":"Daily free download credits"},{"id":"opengameart-textures","category":"textures","name":"OpenGameArt - Textures","name_en":"OpenGameArt - Textures","url":"https://opengameart.org/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"游戏向贴图","desc_en":"Game-oriented textures"},{"id":"freesound","category":"sfx","name":"Freesound","name_en":"Freesound","url":"https://freesound.org/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"最大音效社区，注意筛选 CC0","desc_en":"Largest SFX community — filter for CC0","featured":true},{"id":"kenney-音频包","category":"sfx","name":"Kenney 音频包","name_en":"Kenney Audio","url":"https://kenney.nl/assets?q=audio","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"游戏音效/UI 音效","desc_en":"Game SFX / UI sounds"},{"id":"zapsplat","category":"sfx","name":"Zapsplat","name_en":"Zapsplat","url":"https://www.zapsplat.com/","license":"Custom","license_label":{"zh":"免费需署名","en":"Free w/ attribution"},"commercial":true,"attribution":true,"desc_zh":"10万+ 音效和音乐","desc_en":"100,000+ SFX & music"},{"id":"gamesounds-xyz","category":"sfx","name":"GameSounds.xyz","name_en":"GameSounds.xyz","url":"https://gamesounds.xyz/","license":"Free","license_label":{"zh":"免费","en":"Free"},"desc_zh":"专为游戏整理的音效","desc_en":"SFX curated for games"},{"id":"soundbible","category":"sfx","name":"SoundBible","name_en":"SoundBible","url":"https://soundbible.com/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"免版税音效存档","desc_en":"Royalty-free SFX archive"},{"id":"pixabay-音效","category":"sfx","name":"Pixabay 音效","name_en":"Pixabay SFX","url":"https://pixabay.com/sound-effects/","license":"Pixabay","license_label":{"zh":"自有协议","en":"Pixabay license"},"commercial":true,"attribution":false,"desc_zh":"免费音效，无需署名","desc_en":"Free SFX, no attribution"},{"id":"incompetech-kevin-macleod","category":"music","name":"Incompetech (Kevin MacLeod)","name_en":"Incompetech (Kevin MacLeod)","url":"https://incompetech.com/","license":"CC-BY","license_label":{"zh":"CC-BY","en":"CC-BY"},"commercial":true,"attribution":true,"desc_zh":"海量免版税 BGM，按风格/情绪分类","desc_en":"Massive royalty-free BGM catalog by genre/mood","featured":true},{"id":"free-music-archive","category":"music","name":"Free Music Archive","name_en":"Free Music Archive","url":"https://freemusicarchive.org/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"公共领域/CC 音乐","desc_en":"Public domain / CC music"},{"id":"musopen","category":"music","name":"Musopen","name_en":"Musopen","url":"https://musopen.org/music/","license":"Public domain","license_label":{"zh":"公共领域","en":"Public domain"},"commercial":true,"attribution":false,"desc_zh":"古典音乐","desc_en":"Classical music"},{"id":"opengameart-music","category":"music","name":"OpenGameArt - Music","name_en":"OpenGameArt - Music","url":"https://opengameart.org/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"游戏向 BGM","desc_en":"Game-oriented BGM"},{"id":"bensound","category":"music","name":"Bensound","name_en":"Bensound","url":"https://www.bensound.com/","license":"Custom","license_label":{"zh":"免费需署名","en":"Free w/ attribution"},"commercial":true,"attribution":true,"desc_zh":"背景音乐","desc_en":"Background music"},{"id":"silverman-sound","category":"music","name":"Silverman Sound","name_en":"Silverman Sound","url":"https://www.silvermansound.com/free-music","license":"CC-BY","license_label":{"zh":"CC-BY","en":"CC-BY"},"commercial":true,"attribution":true,"desc_zh":"免费游戏音乐","desc_en":"Free game music"},{"id":"game-icons-net","category":"icons","name":"Game-Icons.net","name_en":"Game-Icons.net","url":"https://game-icons.net/","license":"CC-BY 3.0","license_label":{"zh":"CC-BY 3.0","en":"CC-BY 3.0"},"commercial":true,"attribution":true,"desc_zh":"4000+ 游戏专用图标（SVG）","desc_en":"4,000+ game-specific icons (SVG)","featured":true},{"id":"kenney-ui-套件","category":"icons","name":"Kenney UI 套件","name_en":"Kenney UI Kits","url":"https://kenney.nl/assets?q=ui","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"完整游戏 UI 素材包","desc_en":"Complete game UI packs"},{"id":"world-pixel-ui-免费样品","category":"icons","name":"World Pixel UI 免费样品","name_en":"World Pixel UI free samples","url":"https://github.com/DLAte-1201/free-pixel-ui-godot-rpgmaker","license":"Custom","license_label":{"zh":"自有协议","en":"Custom"},"commercial":true,"attribution":false,"desc_zh":"Godot 4 / RPG Maker 像素 UI 样品与 100 个图标，可商用，禁止转售素材；AI 辅助（脚本绘制）","desc_en":"Pixel UI samples for Godot 4 / RPG Maker and 100 icons; commercial use OK, no asset resale; AI assisted (script-drawn)"},{"id":"ionicons","category":"icons","name":"Ionicons","name_en":"Ionicons","url":"https://ionicons.com/","license":"MIT","license_label":{"zh":"MIT","en":"MIT"},"commercial":true,"attribution":true,"desc_zh":"通用图标库","desc_en":"General-purpose icon set"},{"id":"svg-repo","category":"icons","name":"SVG Repo","name_en":"SVG Repo","url":"https://www.svgrepo.com/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"50万+ SVG 图标，可筛 CC0","desc_en":"500k+ SVG icons, CC0 filterable"},{"id":"google-fonts","category":"fonts","name":"Google Fonts","name_en":"Google Fonts","url":"https://fonts.google.com/","license":"Open source","license_label":{"zh":"开源字体，可商用","en":"Open-source fonts, commercial OK"},"commercial":true,"desc_zh":"开源字体，可商用","desc_en":"Open-source fonts, commercial OK"},{"id":"font-squirrel","category":"fonts","name":"Font Squirrel","name_en":"Font Squirrel","url":"https://www.fontsquirrel.com/","license":"Custom","license_label":{"zh":"免费商用字体筛选","en":"Filtered free-for-commercial fonts"},"commercial":true,"desc_zh":"免费商用字体筛选","desc_en":"Filtered free-for-commercial fonts"},{"id":"dafont","category":"fonts","name":"DaFont","name_en":"DaFont","url":"https://www.dafont.com/","license":"Mixed","license_label":{"zh":"注意区分个人/商用许可","en":"Check personal vs. commercial license per font"},"desc_zh":"注意区分个人/商用许可","desc_en":"Check personal vs. commercial license per font"},{"id":"font-library","category":"fonts","name":"Font Library","name_en":"Font Library","url":"https://fontlibrary.org/","license":"Free","license_label":{"zh":"自由字体","en":"Libre fonts"},"commercial":true,"desc_zh":"自由字体","desc_en":"Libre fonts"},{"id":"blender","category":"tools","name":"Blender","name_en":"Blender","url":"https://www.blender.org/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"免费开源 3D 建模/动画","desc_en":"Free & open-source 3D modeling/animation","featured":true,"type":{"zh":"3D","en":"3D"}},{"id":"aseprite","category":"tools","name":"Aseprite","name_en":"Aseprite","url":"https://www.aseprite.org/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"行业标准（付费$20，可自行编译免费）","desc_en":"Industry standard ($20, or free if self-compiled)","type":{"zh":"像素画","en":"Pixel art"}},{"id":"piskel","category":"tools","name":"Piskel","name_en":"Piskel","url":"https://www.piskelapp.com/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"免费在线像素画编辑器","desc_en":"Free online pixel art editor","type":{"zh":"像素画","en":"Pixel art"}},{"id":"gimp","category":"tools","name":"GIMP","name_en":"GIMP","url":"https://www.gimp.org/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"免费开源图像编辑","desc_en":"Free & open-source image editor","type":{"zh":"图像","en":"Image"}},{"id":"krita","category":"tools","name":"Krita","name_en":"Krita","url":"https://krita.org/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"免费开源数字绘画","desc_en":"Free & open-source digital painting","type":{"zh":"绘画","en":"Painting"}},{"id":"bfxr","category":"tools","name":"Bfxr","name_en":"Bfxr","url":"https://www.bfxr.net/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"经典 8-bit 音效生成器","desc_en":"Classic 8-bit SFX generator","type":{"zh":"音效","en":"SFX"}},{"id":"chiptone","category":"tools","name":"ChipTone","name_en":"ChipTone","url":"https://sfbgames.itch.io/chiptone","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"在线音效生成器","desc_en":"Online SFX generator","type":{"zh":"音效","en":"SFX"}},{"id":"lmms","category":"tools","name":"LMMS","name_en":"LMMS","url":"https://lmms.io/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"免费开源音乐制作","desc_en":"Free & open-source music production","type":{"zh":"音乐","en":"Music"}},{"id":"audacity","category":"tools","name":"Audacity","name_en":"Audacity","url":"https://www.audacityteam.org/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"免费开源音频编辑","desc_en":"Free & open-source audio editor","type":{"zh":"音频","en":"Audio"}},{"id":"tiled","category":"tools","name":"Tiled","name_en":"Tiled","url":"https://www.mapeditor.org/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"2D 瓦片地图编辑器","desc_en":"2D tilemap editor","type":{"zh":"地图","en":"Maps"}},{"id":"lospec","category":"tools","name":"Lospec","name_en":"Lospec","url":"https://lospec.com/","license":"N/A","license_label":{"zh":"N/A","en":"N/A"},"desc_zh":"像素画调色板/教程","desc_en":"Pixel art palettes & tutorials","type":{"zh":"调色板","en":"Palettes"}},{"id":"quaternius","category":"3d","name":"Quaternius","name_en":"Quaternius","url":"https://quaternius.com/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"大量低多边形 3D 素材包","desc_en":"Huge library of low-poly 3D packs","featured":true},{"id":"kaykit","category":"3d","name":"KayKit","name_en":"KayKit","url":"https://kaylousberg.itch.io/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"精致低模角色/环境包","desc_en":"Polished low-poly character/environment kits"},{"id":"horrd-packs","category":"3d","name":"Horrd","name_en":"Horrd","url":"https://horrd.com/packs/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"植物、椅子和炊具模型包，每包 20 个 GLB 模型，可对比三角面数和文件大小","desc_en":"Plant, chair and cookware packs with 20 GLB models each. Compare triangle counts and file sizes before downloading."},{"id":"3d-kenney-nl","category":"3d","name":"Kenney.nl","name_en":"Kenney.nl","url":"https://kenney.nl/assets","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"2D + 3D 素材","desc_en":"2D + 3D assets"},{"id":"3d-poly-haven","category":"3d","name":"Poly Haven","name_en":"Poly Haven","url":"https://polyhaven.com/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"专业级 3D 模型 / 贴图 / HDRI","desc_en":"Professional-grade models / textures / HDRIs"},{"id":"mint-free-3d-models","category":"3d","name":"Mint Free 3D Models","name_en":"Mint Free 3D Models","url":"https://mint.gg/free-3d-models","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"8,500+ 免费带贴图 GLB 3D 模型，免登录下载，附带 [AI 3D 生成](https://mint.gg/free-ai-3d-model-generator) 与 [3D MCP](https://mint.gg/3d-mcp-server)","desc_en":"8,500+ free textured GLB 3D models, no login required; includes [AI 3D generation](https://mint.gg/free-ai-3d-model-generator) and [3D MCP](https://mint.gg/3d-mcp-server)","featured":true},{"id":"sketchfab-cc-筛选","category":"3d","name":"Sketchfab (CC 筛选)","name_en":"Sketchfab (CC filter)","url":"https://sketchfab.com/search?licenses=322ec74963fa419b29cbee4cc6e15dc&type=models","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"可筛选 CC0/CC-BY 模型","desc_en":"Filterable by CC0/CC-BY"},{"id":"mixamo","category":"3d","name":"Mixamo","name_en":"Mixamo","url":"https://www.mixamo.com/","license":"Custom","license_label":{"zh":"免费可商用","en":"Free for commercial"},"commercial":true,"attribution":false,"desc_zh":"Adobe 角色模型 + 自动骨骼动画","desc_en":"Adobe character models + auto-rigging & animation","featured":true},{"id":"blendswap","category":"3d","name":"BlendSwap","name_en":"BlendSwap","url":"https://www.blendswap.com/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"Blender 模型社区，可筛 CC0","desc_en":"Blender model community, CC0 filterable"},{"id":"the-base-mesh","category":"3d","name":"The Base Mesh","name_en":"The Base Mesh","url":"https://thebasemesh.com/","license":"CC0","license_label":{"zh":"CC0","en":"CC0"},"commercial":true,"attribution":false,"desc_zh":"900+ 基础网格模型","desc_en":"900+ base meshes"},{"id":"free3d","category":"3d","name":"Free3D","name_en":"Free3D","url":"https://free3d.com/","license":"Mixed","license_label":{"zh":"混合","en":"Mixed"},"desc_zh":"免费 3D 模型集合","desc_en":"Free 3D model collection"},{"id":"nasa-3d","category":"3d","name":"NASA 3D","name_en":"NASA 3D","url":"https://nasa3d.arc.nasa.gov/","license":"Public domain","license_label":{"zh":"公共领域","en":"Public domain"},"commercial":true,"attribution":false,"desc_zh":"NASA 官方航天模型","desc_en":"Official NASA space models"}]};
		//#endregion

		//#region default sources (editable; only CORS-enabled ones truly work in-browser)
		function defaultSources() {
			return [
				{
					id: 'polyhaven', name: 'Poly Haven', enabled: true, engine: 'polyhaven',
					url: 'https://api.polyhaven.com/assets?t=models',
					note: '免费 CC0 · 3D模型/贴图/HDRI · 官方API · 已验证可用',
				},
				{
					id: 'polyhaven-tex', name: 'Poly Haven 贴图', enabled: true, engine: 'polyhaven',
					url: 'https://api.polyhaven.com/assets?t=textures',
					note: '免费 CC0 · PBR贴图 · 官方API · 已验证可用',
				},
				{
					id: 'polyhaven-hdri', name: 'Poly Haven HDRI', enabled: true, engine: 'polyhaven',
					url: 'https://api.polyhaven.com/assets?t=hdris',
					note: '免费 CC0 · 1000+ HDRI 环境贴图 · 官方API · 已验证可用',
				},
				{
					id: 'ambientcg', name: 'ambientCG', enabled: true, engine: 'ambientcg',
					url: PROXY + '/ambientcg?q={q}',
					note: '免费 CC0 · PBR材质/模型 · 经Host代理 · 已验证可用',
				},
				{
					id: 'sketchfab', name: 'Sketchfab (CC0)', enabled: true, engine: 'sketchfab',
					url: PROXY + '/sketchfab?q={q}',
					note: '免费 CC0 可下载模型 · 经Host代理 · 已验证可用',
				},
				{
					id: 'sketchfab-ccby', name: 'Sketchfab (CC-BY)', enabled: false, engine: 'sketchfab',
					url: PROXY + '/sketchfab-ccby?q={q}',
					note: 'CC-BY 可下载模型（需署名）· 经Host代理 · 默认停用，可在管理搜索源启用',
				},
				{
					id: 'nasa', name: 'NASA 图片库', enabled: true, engine: 'nasa',
					url: PROXY + '/nasa?q={q}',
					note: '公开政府影像与参考图 · 经Host代理 · 不是常规3D模型库',
				},
				{
					id: 'nasa3d', name: 'NASA 3D Resources', enabled: true, engine: 'nasa3d',
					url: 'https://api.github.com/repos/nasa/NASA-3D-Resources/git/trees/master?recursive=1',
					note: 'NASA 官方 3D 模型 · 公有领域 · GitHub 仓库树 · 257 个 GLB · 首次索引后本会话缓存',
				},
				{
					id: '3dtextures', name: '3DTextures.me', enabled: true, engine: '3dtextures',
					url: PROXY + '/3dtextures?q={q}',
					note: '免费 CC0 · 无缝 PBR 贴图 · 经Host代理',
				},
				{
					id: 'met', name: '大都会博物馆 Met', enabled: true, engine: 'met',
					url: 'https://collectionapi.metmuseum.org/public/collection/v1.1/search?q={q}&limit=12&hasImages=true',
					note: '艺术参考图 · 官方 API · 公有领域标记仅代表作品本身，商用前看原页',
				},
				{
					id: 'cleveland', name: 'Cleveland Museum of Art', enabled: true, engine: 'cleveland',
					url: PROXY + '/cleveland?q={q}',
					note: '艺术参考图 · Cleveland Open Access API · cc0=1 过滤 · 经Host代理',
				},
				{
					id: 'gameicons', name: 'Game-Icons.net', enabled: true, engine: 'gameicons',
					url: 'https://api.github.com/repos/game-icons/icons/git/trees/master?recursive=1',
					note: '免费 CC-BY 3.0（需署名）· 4200+ SVG 图标 · 首次索引约数秒，之后本会话缓存',
				},
				{
					id: 'kenney', name: 'Kenney.nl', enabled: true, engine: 'kenney',
					url: PROXY + '/kenney?q={q}',
					note: '免费 CC0 · 2D/3D/UI/音频素材包 · 经Host代理索引官网',
				},
				{
					id: 'opengameart', name: 'OpenGameArt (CC0)', enabled: true, engine: 'opengameart',
					url: PROXY + '/opengameart?q={q}',
					note: 'CC0 游戏素材 · 经Host代理，只返回 CC0 过滤后的搜索结果',
				},
				{
					id: 'quaternius', name: 'Quaternius', enabled: true, engine: 'quaternius',
					url: 'https://quaternius.com/',
					note: '免费 CC0 · 85 个低多边形 3D 素材包 · 浏览器直连',
				},
				{
					id: 'polypizza', name: 'Poly Pizza', enabled: true, engine: 'polypizza',
					url: PROXY + '/polypizza?q={q}',
					note: '低多边形 3D 模型 · CC0 / CC-BY（逐条 licence）· 经Host代理',
				},
				{
					id: 'iconify', name: 'Iconify', enabled: true, engine: 'iconify',
					url: 'https://api.iconify.design/search?query={q}&limit=32',
					note: '296 套 UI 图标 / 62 万+ · 逐集许可 · 官方 API 浏览器直连',
				},
				{
					id: 'mint3d', name: 'Mint Free 3D Models', enabled: true, engine: 'mint3d',
					url: 'https://mint.gg/free-3d-models/catalog.json',
					note: '免费 CC0 · 9600+ 带贴图 GLB 模型 · 首次索引约数秒，之后本会话缓存',
				},
				{
					id: 'horrd', name: 'Horrd', enabled: true, engine: 'horrd',
					url: 'https://horrd.com/assets/catalog.json',
					note: '免费 CC0 · 5700+ 模型与贴图 · 首次索引约数秒，之后本会话缓存',
				},
				{
					id: 'googlefonts', name: 'Google Fonts', enabled: false, engine: 'googlefonts',
					url: 'https://api.github.com/repos/google/fonts/git/trees/main?recursive=1',
					note: '开源字体 · 首次索引约数秒，默认停用，可在管理搜索源启用',
				},
			]
		}
		/** New default sources must reach installs that already persisted a list. */
		function migrateSources(list) {
			try {
				if (window.localStorage.getItem(SOURCES_VER_KEY) === SOURCES_VERSION) return list
				var have = {}
				for (var i = 0; i < list.length; i++) have[list[i].id] = true
				var defaults = defaultSources(), next = list.slice()
				for (var j = 0; j < defaults.length; j++) if (!have[defaults[j].id]) next.push(defaults[j])
				window.localStorage.setItem(SOURCES_VER_KEY, SOURCES_VERSION)
				saveSources(next)
				return next
			} catch (_) { return list }
		}
		function loadSources() {
			try {
				var raw = window.localStorage.getItem(SOURCES_KEY)
				if (raw !== null) {
					var parsed = JSON.parse(raw)
					if (Array.isArray(parsed)) return migrateSources(parsed)
				}
			} catch (_) {}
			return defaultSources()
		}
		function saveSources(list) {
			try { window.localStorage.setItem(SOURCES_KEY, JSON.stringify(list)) } catch (_) {}
		}
		//#endregion

		//#region Chinese -> English mapping
		var ZH_MAP = {
			'篮球场':'basketball court','网球场':'tennis court','足球场':'soccer field',
			'水果':'fruit','苹果':'apple','香蕉':'banana','橘子':'orange','橙子':'orange',
			'葡萄':'grape','西瓜':'watermelon','草莓':'strawberry','柠檬':'lemon','菠萝':'pineapple',
			'水壶':'kettle','水管':'pipe','水泥':'concrete',
			'汽车':'car','花草':'flower','树木':'tree','树叶':'leaf',
			'树皮':'bark','松树':'pine','杉树':'fir','棕榈':'palm','椰子树':'palm',
			'石头':'rock stone','岩石':'rock','沙石':'gravel','砖墙':'brick wall',
			'家具':'furniture','椅子':'chair','桌子':'table','沙发':'sofa couch',
			'书架':'bookshelf','柜子':'cabinet','灯':'lamp light',
			'建筑':'building','房子':'house','墙壁':'wall','地板':'floor',
			'布料':'fabric cloth','皮革':'leather','金属':'metal','木头':'wood',
			'草':'grass','花':'flower','森林':'forest','天空':'sky','云':'cloud','山':'mountain','沙漠':'desert',
			'水':'water','火':'fire','船':'boat','武器':'weapon','蘑菇':'mushroom','植物':'plant','蔬菜':'vegetable',
			'树':'tree','木':'wood','石':'stone','砖':'brick','沙':'sand','车':'car','果':'fruit',
			'界面':'ui','按钮':'button','菜单':'menu','面板':'panel','对话框':'dialogue box','血条':'health bar',
			'图标':'icon','特效':'effect','动效':'animation','粒子':'particle','爆炸':'explosion',
			'斩击':'slash','受击':'hit','光效':'glow','魔法阵':'magic circle','转场':'transition',
			'像素':'pixel','二次元':'anime','赛博朋克':'cyberpunk','奇幻':'fantasy','低多边形':'low poly',
			'战斗':'battle','音效':'sound','技能':'skill','角色':'character','场景':'scene',
		}
		var STOP_WORDS = ['模型','贴图','素材','资源','免费','下载','一个','想要','要','能','帮','找','的','了','我','他','她','3d','model','models','texture','textures','asset','assets','free','the','a','an','of','for','with','is','are']
		var ZH_KEYS = Object.keys(ZH_MAP).sort(function (a, b) { return b.length - a.length })
		/** Translate Chinese terms to English phrases; phrases stay atomic for word matching. */
		function translateQuerySlots(query) {
			var out = query.toLowerCase(), slots = []
			for (var i = 0; i < ZH_KEYS.length; i++) {
				var zh = ZH_KEYS[i]
				if (out.indexOf(zh) !== -1) {
					var token = ' \u0001' + slots.length + '\u0001 '
					out = out.split(zh).join(token)
					slots.push(ZH_MAP[zh])
				}
			}
			for (var j = 0; j < slots.length; j++) out = out.split('\u0001' + j + '\u0001').join('\u0002' + j + '\u0002')
			return { text: out, slots: slots }
		}
		function translateQuery(query) {
			var r = translateQuerySlots(query)
			for (var j = 0; j < r.slots.length; j++) r.text = r.text.split('\u0002' + j + '\u0002').join(r.slots[j])
			return r.text
		}
		function splitWords(q) {
			var r = translateQuerySlots(q)
			var raw = r.text.split(/[\s+,，、;；]+/), out = []
			for (var i = 0; i < raw.length; i++) {
				var w = raw[i]
				if (!w || STOP_WORDS.indexOf(w) !== -1) continue
				var m = /^\u0002(\d+)\u0002$/.exec(w)
				out.push(m ? r.slots[Number(m[1])] : w)
			}
			return out
		}
		function containsWord(hay, word) {
			if (!word) return false
			if (word.indexOf(' ') !== -1) return hay.indexOf(word) !== -1
			// Tolerate simple English plurals: query "tree" already matches "trees".
			var stem = word
			if (word.length > 3 && word.slice(-1) === 's') {
				stem = word.slice(-3) === 'ies' ? word.slice(0, -3) + 'y' : word.slice(0, -1)
			}
			var re = new RegExp('(^|[^a-z0-9])' + stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:s|es)?([^a-z0-9]|$)')
			return re.test(hay)
		}
		function scoreAsset(asset, words) {
			var name = (asset.name || '').toLowerCase()
			var tags = (asset.tags || []).join(' ').toLowerCase()
			var cats = (asset.categories || []).join(' ').toLowerCase()
			var desc = (asset.description || '').toLowerCase()
			var score = 0
			for (var i = 0; i < words.length; i++) {
				var w = words[i]
				if (!w) continue
				if (containsWord(name, w)) score += 10
				if (containsWord(tags, w)) score += 5
				if (containsWord(cats, w)) score += 3
				if (containsWord(desc, w)) score += 1
			}
			return score
		}
		var CATEGORIES = ['3D模型', '贴图材质', 'HDRI', '图标', 'UI', '特效动效', '字体', '参考图', '素材包', '音频']
		/** Normalize source-specific `kind` labels into a small set of user-facing categories. */
		function categorize(row) {
			var kind = String((row && row.kind) || '')
			var name = String((row && row.name) || '').toLowerCase()
			var desc = String((row && row.description) || '').toLowerCase()
			if (/hdr/i.test(kind)) return 'HDRI'
			if (/字体|font/i.test(kind)) return '字体'
			if (/图标|icon/i.test(kind)) return '图标'
			if (/音频|sound|音效/i.test(kind)) return '音频'
			if (/贴图|材质|texture|material/i.test(kind)) return '贴图材质'
			if (/参考图片|艺术参考/i.test(kind)) return '参考图'
			if (/3d模型|低模/i.test(kind)) return '3D模型'
			if (/\b(sound|sfx|audio|音乐|音效)\b/.test(name)) return '音频'
			if (/\b(ui|hud|dialogue|menu|button|panel|border|prompt|gui|frame|inventory)\b/.test(name)) return 'UI'
			if (/\b(effect|fx|slash|explosion|particle|animation|fire|hit|impact|glow|aura|spark|muzzle|smoke)\b/.test(name)) return '特效动效'
			if (/\b(sound|sfx|audio|音乐|音效)\b/.test(desc)) return '音频'
			return '素材包'
		}
		/** In strict mode every query word must appear somewhere in the row. */
		function matchAllWords(row, words) {
			if (!words || words.length < 2) return true
			var hay = [row.name, row.tags, row.description, row.kind, row.source, row.category].join(' ').toLowerCase()
			for (var i = 0; i < words.length; i++) {
				if (!containsWord(hay, words[i])) return false
			}
			return true
		}
		//#endregion

		//#region source fetching
		function getPath(obj, path) {
			if (!path) return undefined
			var parts = path.split('.'), cur = obj
			for (var i = 0; i < parts.length; i++) {
				if (cur == null) return undefined
				cur = cur[parts[i]]
			}
			return cur
		}
		function asArray(v) {
			if (Array.isArray(v)) return v
			if (v && typeof v === 'object') return Object.keys(v).map(function (k) { return v[k] })
			return []
		}

		/** Poly Haven specific: fetch full catalog once, filter client-side. */
		async function fetchPolyHaven(source, words) {
			var key = source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				CACHE[key] = await res.json()
			}
			var map = CACHE[key], rows = []
			for (var k in map) {
				if (!Object.prototype.hasOwnProperty.call(map, k)) continue
				var a = map[k], score = scoreAsset(a, words)
				if (score <= 0) continue
				var count = typeof a.download_count === 'number' ? a.download_count : 0
				rows.push({
					key: k, name: a.name || k, kind: source.name,
					source: 'Poly Haven', official: '官网直供', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（API 实时，下载 ' + count.toLocaleString() + ' 次）',
					link: 'https://polyhaven.com/a/' + k,
					download: '', downloadKind: 'polyhaven', downloadNote: '按 2K 常用格式从 Poly Haven 文件 API 解析直链',
					thumb: a.thumbnail_url || '', description: a.description || '',
					authors: a.authors ? Object.keys(a.authors).join('、') : '—',
					resolution: Array.isArray(a.max_resolution) ? a.max_resolution.join(' x ') : '',
					polycount: typeof a.polycount === 'number' ? a.polycount.toLocaleString() : '',
					dimensions: Array.isArray(a.dimensions) ? a.dimensions.map(function (n) { return Math.round(n) }).join(' x ') + ' cm' : '',
					tags: (a.tags || []).join('、'), score: score, downloads: count,
				})
			}
			return rows
		}

		/** ambientCG: proxy returns foundAssets[] with displayName/tags/previewImage. */
		async function fetchAmbientCG(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = data.foundAssets || []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var a = items[i]
				var name = a.displayName || a.assetId || ''
				var score = scoreAsset({
					name: name, tags: a.tags || [],
					categories: [a.displayCategory || '', a.dataTypeName || ''],
					description: a.description || '',
				}, words)
				if (score <= 0) continue
				var dl = typeof a.downloadCount === 'number' ? a.downloadCount : 0
				var preview = ''
				// previewImage is an object of {size-format: url}; pick a mid-size PNG/WEBP.
				if (a.previewImage && typeof a.previewImage === 'object') {
					preview = a.previewImage['512-PNG'] || a.previewImage['256-PNG'] || a.previewImage['512-WEBP'] || a.previewImage['256-WEBP'] || ''
				}
				if (!preview && a.previewLinks && Array.isArray(a.previewLinks)) {
					for (var p = 0; p < a.previewLinks.length; p++) {
						if (a.previewLinks[p] && typeof a.previewLinks[p].url === 'string') { preview = a.previewLinks[p].url; break }
					}
				}
				rows.push({
					key: a.assetId || name, name: name, kind: 'PBR材质',
					source: 'ambientCG', official: '官网直供', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（API 实时，下载 ' + dl.toLocaleString() + ' 次）',
					link: 'https://ambientcg.com/view?id=' + (a.assetId || ''),
					download: a.downloadUrl || ('https://ambientcg.com/get?file=' + (a.assetId || '') + '_2K-JPG.zip'),
					downloadNote: '2K-JPG 完整贴图包 zip 直链',
					thumb: typeof preview === 'string' ? preview : '',
					description: a.description || '', authors: 'ambientCG', resolution: '', polycount: '', dimensions: '',
					tags: (a.tags || []).join('、'), score: score, downloads: dl,
				})
			}
			return rows
		}

		/** Sketchfab: proxy returns results[] with name/thumbnails/ licences. */
		async function fetchSketchfab(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = data.results || []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var a = items[i]
				var name = a.name || ''
				// Score locally too: Sketchfab's own ranking returns near-misses
				// (e.g. "Tree Frog" for "tree") and must not outrank real matches.
				var tagNames = (a.tags || []).map(function (t) { return t && (t.name || t) })
				var catNames = (a.categories || []).map(function (c) { return c && (c.name || c) })
				var score = scoreAsset({ name: name, tags: tagNames, categories: catNames, description: a.description || '' }, words)
				if (score <= 0) continue
				var thumb = ''
				if (a.thumbnails && a.thumbnails.images && a.thumbnails.images.length) {
					var best = a.thumbnails.images[a.thumbnails.images.length - 1]
					thumb = best.url || ''
				}
				var lic = (a.license && a.license.label) || (a.licence && a.licence.label) || (source.id === 'sketchfab-ccby' ? 'CC-BY' : 'CC0')
				if (lic === 'CC Attribution') lic = 'CC-BY（需署名）'
				if (/^CC0/i.test(lic)) lic = 'CC0'
				rows.push({
					key: a.uid || name, name: name, kind: '3D模型',
					source: 'Sketchfab', official: '作者发布', pricing: '免费', price: '无', license: lic,
					verified: source.id === 'sketchfab-ccby' ? '已核（API 实时，CC-BY 可下载，需署名）' : '已核（API 实时，CC0 可下载）',
					link: a.viewerUrl || ('https://sketchfab.com/3d-models/' + (a.uid || '')),
					download: '', downloadNote: 'Sketchfab 下载需登录授权，请打开原页',
					thumb: thumb, description: (a.description || '').slice(0, 300),
					authors: (a.user && a.user.displayName) || '—', resolution: '', polycount: '', dimensions: '',
					tags: '', score: score, downloads: 0,
				})
			}
			return rows
		}

		/** NASA Image and Video Library: reference images, not 3D assets. */
		async function fetchNASA(source, words) {
			var url = 'https://images-api.nasa.gov/search?q=' + encodeURIComponent(words.join(' ')) + '&media_type=image&page_size=24'
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = (data.collection && data.collection.items) ? data.collection.items : []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var it = items[i]
				var meta = (it.data && it.data[0]) ? it.data[0] : {}
				var name = meta.title || 'NASA 影像'
				var score = scoreAsset({
					name: name, tags: meta.keywords || [], categories: [],
					description: meta.description || '',
				}, words)
				if (score <= 0) continue
				var thumb = ''
				if (it.links && it.links[0] && it.links[0].href) thumb = it.links[0].href
				var nasaLink = meta.nasa_id ? 'https://images.nasa.gov/details-' + meta.nasa_id : 'https://images.nasa.gov/'
				rows.push({
					key: meta.nasa_id || name, name: name, kind: '参考图片',
					source: 'NASA 图片库', official: 'NASA 官方', pricing: '免费', price: '无', license: '逐项核验公开授权',
					verified: '已核（NASA API 实时）', link: nasaLink, thumb: thumb,
					description: (meta.description || '').slice(0, 500), authors: meta.photographer || meta.center || 'NASA',
					resolution: '', polycount: '', dimensions: '', tags: (meta.keywords || []).join('、'), score: score, downloads: 0,
				})
			}
			return rows
		}

		/** WordPress titles arrive HTML-escaped; decode the handful that show up. */
		function decodeEntities(s) {
			return String(s == null ? '' : s)
				.replace(/&#x([0-9a-fA-F]+);/g, function (m, d) { return String.fromCharCode(parseInt(d, 16)) })
				.replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(Number(d)) })
				.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
				.replace(/&amp;/g, '&')
		}

		/** 3DTextures.me: WordPress REST search; CORS echoes the caller, so browser-direct. */
		async function fetch3DTextures(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var items = await res.json()
			if (!Array.isArray(items)) return []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var a = items[i]
				var name = decodeEntities(a.title && a.title.rendered ? a.title.rendered : '')
				if (!name) continue
				var score = scoreAsset({ name: name }, words)
				// WordPress search matches substrings ("street" hits "tree"), so
				// only keep rows that really contain the query word in the title.
				if (score <= 0) continue
				rows.push({
					key: String(a.id || name), name: name, kind: 'PBR贴图',
					source: '3DTextures.me', official: '官网直供', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（站点 API 实时）',
					link: a.link || 'https://3dtextures.me/', thumb: a.jetpack_featured_media_url || '',
					download: '', downloadNote: '在原页选择并下载对应分辨率贴图包',
					description: '无缝 PBR 贴图，站点声明 CC0，商用前建议复核原页。',
					authors: '3DTextures.me', resolution: '', polycount: '', dimensions: '',
					tags: '', score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Met Museum: id search + per-object detail. Only items with an image are kept. */
		async function fetchMet(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var ids = Array.isArray(data.objectIDs) ? data.objectIDs.slice(0, 12) : []
			if (!ids.length) return []
			var details = await Promise.all(ids.map(async function (id) {
				try {
					var r = await fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects/' + id)
					if (!r.ok) return null
					return await r.json()
				} catch (_) { return null }
			}))
			var rows = []
			for (var i = 0; i < details.length; i++) {
				var o = details[i]
				if (!o || !o.primaryImageSmall) continue
				var meta = [o.objectDate, o.medium, o.classification].filter(function (x) { return !!x }).join(' · ')
				var metTags = (o.tags || []).map(function (tag) { return tag.term || '' })
				var score = scoreAsset({
					name: o.title || ('Met 藏品 ' + (o.objectID || '')),
					tags: metTags, categories: [o.classification || '', o.culture || ''],
					description: meta,
				}, words)
				if (score <= 0) continue
				rows.push({
					key: String(o.objectID || i), name: o.title || ('Met 藏品 ' + (o.objectID || '')), kind: '参考图片',
					source: '大都会博物馆 Met', official: '博物馆官方', pricing: '免费查看', price: '无',
					license: o.isPublicDomain ? '公有领域' : '未标公有领域，需看原页',
					verified: '已核（Met API 实时）',
					link: o.objectURL || ('https://www.metmuseum.org/art/collection/search/' + (o.objectID || '')),
					thumb: o.primaryImageSmall, description: meta,
					authors: o.artistDisplayName || o.culture || '—', resolution: '', polycount: '', dimensions: '',
					tags: metTags.join('、'),
					score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Game-Icons.net: one GitHub tree listing gives the whole 4k icon index. */
		async function fetchGameIcons(source, words) {
			var key = 'gameicons:' + source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				var data = await res.json()
				var tree = (data && data.tree) || []
				var index = []
				for (var i = 0; i < tree.length; i++) {
					var n = tree[i]
					if (!n || n.type !== 'blob' || !/\.svg$/.test(n.path)) continue
					var parts = n.path.split('/')
					var base = parts[parts.length - 1].replace(/\.svg$/, '')
					index.push({ path: n.path, name: base.replace(/-/g, ' '), author: parts[0], slug: base })
				}
				CACHE[key] = index
			}
			var list = CACHE[key], rows = []
			for (var j = 0; j < list.length && rows.length < 24; j++) {
				var it = list[j], score = scoreAsset({ name: it.name }, words)
				if (score <= 0) continue
				rows.push({
					key: it.path, name: it.name, kind: '图标 (SVG)',
					source: 'Game-Icons.net', official: '作者发布', pricing: '免费', price: '无', license: 'CC-BY 3.0（需署名）',
					verified: '已核（上游图标库索引实时）',
					link: 'https://game-icons.net/1x1/' + it.author + '/' + it.slug + '.html',
					thumb: 'https://raw.githubusercontent.com/game-icons/icons/master/' + it.path,
					download: 'https://raw.githubusercontent.com/game-icons/icons/master/' + it.path,
					downloadNote: 'SVG 原文件直链；分发须署名作者 ' + it.author,
					description: 'Game-Icons.net 的 SVG 图标，作者 ' + it.author + '，使用时需保留作者署名。',
					authors: it.author, resolution: 'SVG 512×512', polycount: '', dimensions: '',
					tags: '', score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Kenney: Host-proxy parsed catalog of all CC0 asset packs. */
		async function fetchKenney(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = data.foundAssets || []
			var rows = []
			for (var i = 0; i < items.length && rows.length < 24; i++) {
				var a = items[i]
				var name = a.displayName || ''
				var score = scoreAsset({ name: name, tags: a.tags || [] }, words)
				if (score <= 0) continue
				var preview = ''
				if (a.previewImage && typeof a.previewImage === 'object') {
					preview = a.previewImage['400-PNG'] || a.previewImage['512-PNG'] || ''
				}
				rows.push({
					key: a.assetId || name, name: name, kind: '素材包',
					source: 'Kenney.nl', official: '官网直供', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（Kenney 官网索引经 Host 代理）',
					link: a.link || ('https://kenney.nl/assets/' + (a.assetId || '')),
					download: '', downloadNote: '在 Kenney 素材包页面点击 Download 获取 zip',
					thumb: typeof preview === 'string' ? preview : '',
					description: a.description || '', authors: 'Kenney',
					resolution: '', polycount: '', dimensions: '',
					tags: (a.tags || []).join('、'), score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Quaternius: CORS-enabled HTML catalog of 85 CC0 low-poly packs. */
		async function fetchQuaternius(source, words) {
			var key = 'quaternius:' + source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				var html = await res.text()
				var chunks = html.split('<div class="pack">').slice(1)
				var list = []
				for (var i = 0; i < chunks.length; i++) {
					var c = chunks[i]
					var href = (c.match(/<a href="(\/packs\/[^"]+\.html)"/) || [])[1] || ''
					var thumb = (c.match(/<img class="gallery-img"[^>]*src="([^"]+)"/) || [])[1] || ''
					var title = (c.match(/<div class="PackText">([^<]+)/) || [])[1] || ''
					var tags = []
					var re = /<div class="viewtag tags">([^<]+)<\/div>/g, m
					while ((m = re.exec(c)) !== null) tags.push(decodeEntities(m[1]).trim())
					var hidden = (c.match(/<noscript>([^<]+)<\/noscript>/) || [])[1] || ''
					if (href && title) {
						list.push({
							href: href, thumb: thumb, name: decodeEntities(title).trim(),
							tags: tags, description: hidden.trim(),
						})
					}
				}
				CACHE[key] = list
			}
			var rows = []
			var list2 = CACHE[key]
			for (var j = 0; j < list2.length; j++) {
				var a = list2[j]
				var score = scoreAsset(a, words)
				if (score <= 0) continue
				rows.push({
					key: a.href, name: a.name, kind: '低模素材包',
					source: 'Quaternius', official: '作者发布', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（Quaternius 官网目录实时）',
					link: 'https://quaternius.com' + a.href,
					download: '', downloadNote: '在 Quaternius 素材包页面下载 zip',
					thumb: a.thumb ? 'https://quaternius.com' + a.thumb : '',
					description: '低多边形 3D 素材包，CC0 可商用。标签：' + a.tags.join('、'),
					authors: 'Quaternius', resolution: '', polycount: '', dimensions: '',
					tags: a.tags.join('、'), score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Mint Free 3D Models: 9,600+ CC0 GLB models with direct download links. */
		async function fetchMint3D(source, words) {
			var key = 'mint3d:' + source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				var data = await res.json()
				CACHE[key] = data.models || []
			}
			var list = CACHE[key], scored = []
			for (var i = 0; i < list.length; i++) {
				var m = list[i]
				var score = scoreAsset({
					name: m.name || '', tags: [], categories: [m.category || '', m.style || ''],
					description: m.description || '',
				}, words)
				if (score > 0) scored.push({ m: m, score: score })
			}
			scored.sort(function (a, b) { return b.score - a.score })
			var rows = []
			for (var k = 0; k < scored.length && rows.length < 24; k++) {
				var a = scored[k].m
				var dims = Array.isArray(a.dimensionsMeters)
					? a.dimensionsMeters.map(function (n) { return Number(n).toFixed(2) }).join(' x ') + ' m' : ''
				rows.push({
					key: a.slug || a.name, name: a.name, kind: '3D模型 (GLB)',
					source: 'Mint Free 3D Models', official: '官网直供', pricing: '免费', price: '无', license: 'CC0',
					verified: '已核（Mint 目录实时，CC0 免登录下载）',
					link: a.url || ('https://mint.gg/free-3d-models/' + (a.slug || '')),
					download: a.downloadUrl || '', downloadNote: 'GLB 直链，免登录，CC0 可商用',
					thumb: a.image && a.image.url ? a.image.url : '',
					description: a.description || '', authors: 'Mint 3D / 原作者',
					resolution: '', polycount: a.triangles ? a.triangles.toLocaleString() + ' tris' : '',
					dimensions: dims, tags: [a.category, a.style].filter(Boolean).join('、'),
					score: scored[k].score, downloads: a.glbBytes || 0,
				})
			}
			return rows
		}

		/** Horrd: CC0 models and materials. Some records only provide a preview. */
		async function fetchHorrd(source, words) {
			var key = 'horrd:' + source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				var data = await res.json()
				CACHE[key] = data.items || []
			}
			var list = CACHE[key], scored = []
			for (var i = 0; i < list.length; i++) {
				var a = list[i]
				if (!/CC0/i.test(a.license || '')) continue
				var score = scoreAsset({
					name: a.title || '', tags: a.tags || [], description: a.description || '',
				}, words)
				if (score > 0) scored.push({ a: a, score: score })
			}
			scored.sort(function (x, y) { return y.score - x.score })
			function fileUrl(file) {
				var path = file && file.path
				if (!path) return ''
				if (/^https:\/\//i.test(path)) return path
				return /^files\//.test(path) ? 'https://horrd.com/assets/' + path : ''
			}
			var rows = []
			for (var j = 0; j < scored.length && rows.length < 24; j++) {
				var it = scored[j].a
				var files = it.files || {}
				var glb = fileUrl(files.GLB)
				var preview = fileUrl(files.Preview)
				rows.push({
					key: it.id || it.title, name: it.title,
					kind: glb ? '3D模型 (GLB)' : (it.kind || 'PBR贴图'),
					source: 'Horrd', official: '官网直供', pricing: '免费', price: '无', license: it.license || 'CC0',
					verified: '已核（Horrd 目录实时，逐条标注 CC0）',
					link: it.original || (it.id ? 'https://horrd.com/asset/' + encodeURIComponent(it.id) : 'https://horrd.com/assets/'),
					download: glb, downloadNote: glb ? 'Horrd 文件直链（GLB）' : '',
					thumb: preview, description: (it.description || '').slice(0, 300),
					authors: it.author || it.source || 'Horrd',
					resolution: '', polycount: '', dimensions: '',
					tags: (it.tags || []).join('、'), score: scored[j].score, downloads: 0,
				})
			}
			return rows
		}

		/** Cleveland Museum of Art Open Access: CC0-filtered art reference images. */
		async function fetchCleveland(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = data.data || []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var a = items[i]
				if (a.share_license_status && a.share_license_status !== 'CC0') continue
				if (!a.title || !a.images || !a.images.web || !a.images.web.url) continue
				var culture = Array.isArray(a.culture) ? a.culture.join('、') : (a.culture || '')
				var creators = (a.creators || []).map(function (c) { return c.description || c.name || '' }).filter(function (x) { return !!x }).join('；')
				var score = scoreAsset({
					name: a.title,
					tags: (a.creators || []).map(function (c) { return c.description || c.name || '' }),
					categories: [a.type || '', a.department || '', culture],
					description: a.tombstone || '',
				}, words)
				if (score <= 0) continue
				rows.push({
					key: 'cleveland:' + a.id, name: a.title, kind: '参考图片',
					source: 'Cleveland Museum of Art', official: '博物馆官方', pricing: '免费', price: '无',
					license: a.share_license_status || 'CC0',
					verified: '已核（Cleveland Open Access API，cc0=1）',
					link: a.url || ('https://clevelandart.org/art/' + (a.accession_number || '')),
					thumb: a.images.web.url, description: (a.tombstone || '').slice(0, 500),
					authors: creators || '—', resolution: '', polycount: '', dimensions: '',
					tags: [a.type, a.technique, culture].filter(function (x) { return !!x }).join('、'),
					score: score, downloads: 0,
				})
			}
			return rows
		}

		/** NASA 3D Resources: GitHub-hosted GLB models (public domain). */
		async function fetchNASA3D(source, words) {
			var key = 'nasa3d:' + source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				var data = await res.json()
				var tree = data.tree || []
				var present = {}
				for (var p = 0; p < tree.length; p++) {
					if (tree[p] && tree[p].type === 'blob') present[String(tree[p].path).toLowerCase()] = true
				}
				var seen = {}
				var index = []
				for (var i = 0; i < tree.length; i++) {
					var n = tree[i]
					if (!n || n.type !== 'blob' || !/\.glb$/i.test(n.path)) continue
					var name = n.path.split('/').pop().replace(/\.glb$/i, '')
					var k = name.toLowerCase()
					if (seen[k]) continue
					seen[k] = true
					index.push({
						path: n.path, name: name, size: n.size || 0,
						hasThumb: !!present[n.path.replace(/\.glb$/i, '.png').toLowerCase()],
					})
				}
				CACHE[key] = index
			}
			var list = CACHE[key], rows = []
			for (var j = 0; j < list.length; j++) {
				var it = list[j], score = scoreAsset({ name: it.name, tags: [it.path] }, words)
				if (score <= 0) continue
				var encoded = it.path.split('/').map(encodeURIComponent).join('/')
				var dl = 'https://raw.githubusercontent.com/nasa/NASA-3D-Resources/master/' + encoded
				rows.push({
					key: it.path, name: it.name, kind: '3D模型 (GLB)',
					source: 'NASA 3D Resources', official: 'NASA 官方', pricing: '免费', price: '无',
					license: '公有领域', verified: '已核（NASA GitHub 仓库实时）',
					link: 'https://github.com/nasa/NASA-3D-Resources/blob/master/' + encoded,
					download: dl, downloadNote: 'GLB 直链（NASA 3D Resources，公共领域）',
					thumb: it.hasThumb ? dl.replace(/\.glb$/i, '.png') : '',
					description: 'NASA 3D Resources · ' + it.path.replace(/^3D Models\//, ''),
					authors: 'NASA', resolution: '', polycount: '',
					dimensions: it.size ? Math.round(it.size / 1024) + ' KB' : '',
					tags: it.path.split('/').slice(0, -1).join('、'), score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Poly Pizza: search API of low-poly 3D models, CC0 and CC-BY. */
		async function fetchPolyPizza(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = data.results || []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var a = items[i]
				var name = a.title || ''
				var score = scoreAsset({ name: name, tags: a.tags || [], description: a.alt || '' }, words)
				if (score <= 0) continue
				rows.push({
					key: a.publicID || a.url || name, name: name, kind: '3D模型 (低模)',
					source: 'Poly Pizza', official: '官网直供', pricing: '免费', price: '无',
					license: a.licence || '需看原页',
					verified: '已核（Poly Pizza 搜索 API）',
					link: 'https://poly.pizza' + (a.url || ''),
					download: '', downloadNote: '在 Poly Pizza 原模型页下载（逐条核对 licence）',
					thumb: a.previewUrl || '',
					description: 'Poly Pizza 低多边形 3D 模型 · 许可：' + (a.licence || '需看原页'),
					authors: (a.creator && a.creator.username) || '—', resolution: '', polycount: '', dimensions: '',
					tags: '', score: score, downloads: 0,
				})
			}
			return rows
		}

		/** OpenGameArt: CC0-only search results parsed by the Host proxy. */
		async function fetchOpenGameArt(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var items = data.items || []
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var it = items[i]
				var name = it.name || ''
				var score = scoreAsset({ name: name }, words)
				if (score <= 0) continue
				rows.push({
					key: it.id || name, name: name, kind: 'CC0 素材',
					source: 'OpenGameArt', official: '社区投稿', pricing: '免费', price: '无', license: it.license || 'CC0',
					verified: '已核（OpenGameArt CC0 筛选，Host 代理）',
					link: it.link, download: '', downloadNote: '在 OpenGameArt 原页下载（已按 CC0 过滤）',
					thumb: it.thumb || '', description: 'OpenGameArt CC0 素材（仅 CC0 授权过滤）',
					authors: '—', resolution: '', polycount: '', dimensions: '',
					tags: '', score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Google Fonts: GitHub font tree gives family names plus raw TTF downloads. */
		async function fetchGoogleFonts(source, words) {
			var key = 'googlefonts:' + source.url
			if (!CACHE[key]) {
				var res = await fetch(source.url)
				if (!res.ok) throw new Error('HTTP ' + res.status)
				var data = await res.json()
				var families = {}
				var tree = data.tree || []
				for (var i = 0; i < tree.length; i++) {
					var n = tree[i]
					if (!n || n.type !== 'blob' || !/\.ttf$/i.test(n.path)) continue
					var parts = n.path.split('/')
					if (parts.length !== 3) continue
					var dir = parts[0], family = parts[1], file = parts[2]
					if (dir !== 'ofl' && dir !== 'apache' && dir !== 'ufl') continue
					var isRegular = /-Regular\.ttf$/i.test(file) || /\[wght\]\.ttf$/i.test(file)
					var prev = families[family]
					if (!prev || (isRegular && !prev.isRegular)) {
						families[family] = {
							family: family, dir: dir, isRegular: isRegular, path: n.path,
							name: family.replace(/-/g, ' '),
						}
					}
				}
				CACHE[key] = Object.keys(families).map(function (k2) { return families[k2] })
			}
			var list = CACHE[key], rows = []
			for (var j = 0; j < list.length && rows.length < 24; j++) {
				var f = list[j], score = scoreAsset({ name: f.name }, words)
				if (score <= 0) continue
				rows.push({
					key: f.family, name: f.name, kind: '字体 (TTF)',
					source: 'Google Fonts', official: '开源字体库', pricing: '免费', price: '无',
					license: f.dir === 'ofl' ? 'SIL OFL 1.1' : (f.dir === 'apache' ? 'Apache 2.0' : 'SIL UFL 1.1'),
					verified: '已核（Google Fonts 上游仓库实时）',
					link: 'https://fonts.google.com/specimen/' + encodeURIComponent(f.family),
					download: 'https://raw.githubusercontent.com/google/fonts/main/' + f.path,
					downloadNote: 'TTF 直链；具体授权按字体家族原页核对',
					thumb: '', description: '开源可商用字体，支持在线预览全部字重与字符集。',
					authors: 'Google Fonts 社区', resolution: '', polycount: '', dimensions: '',
					tags: f.dir, score: score, downloads: 0,
				})
			}
			return rows
		}

		/** Iconify: one search API over 296 icon sets (626k+ icons), per-set license. */
		async function fetchIconify(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var icons = data.icons || []
			if (!icons.length) return []
			if (!CACHE.iconifyCollections) {
				var cr = await fetch('https://api.iconify.design/collections')
				if (cr.ok) CACHE.iconifyCollections = await cr.json()
				else CACHE.iconifyCollections = {}
			}
			var col = CACHE.iconifyCollections
			var rows = []
			for (var i = 0; i < icons.length; i++) {
				var id = icons[i]
				var parts = String(id).split(':')
				if (parts.length !== 2) continue
				var prefix = parts[0], icon = parts[1]
				var name = icon.replace(/-/g, ' ')
				var score = scoreAsset({ name: name, tags: [prefix] }, words)
				if (score <= 0) continue
				var info = col[prefix] || {}
				var lic = (info.license && info.license.spdx) || '需看原页'
				var encoded = encodeURIComponent(prefix) + '/' + encodeURIComponent(icon)
				rows.push({
					key: id, name: name, kind: '图标 (SVG)',
					source: 'Iconify', official: '图标集作者发布', pricing: '免费', price: '无', license: lic,
					verified: '已核（Iconify 集合许可：' + (info.name || prefix) + '）',
					link: 'https://icon-sets.iconify.design/' + encoded,
					download: 'https://api.iconify.design/' + encoded + '.svg',
					downloadNote: 'SVG 直链；按集合许可使用，CC-BY 须署名',
					thumb: 'https://api.iconify.design/' + encoded + '.svg',
					description: (info.name || prefix) + ' 图标集 · ' + lic,
					authors: (info.author && info.author.name) || prefix,
					resolution: 'SVG', polycount: '', dimensions: '',
					tags: prefix, score: score + (containsWord(prefix, words[0]) ? 3 : 0), downloads: 0,
				})
			}
			return rows
		}

		/** Resolve a Poly Haven direct download link lazily from its public files API. */
		async function resolvePolyHavenDownload(key) {
			if (!key) return ''
			var res = await fetch('https://api.polyhaven.com/files/' + encodeURIComponent(key))
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var files = await res.json()
			var hdri = files.hdri && (files.hdri['2k'] || files.hdri['1k'] || files.hdri['4k'])
			var hdriFile = hdri && (hdri.hdr || hdri.exr)
			if (hdriFile && hdriFile.url) return hdriFile.url
			var candidates = ['gltf', 'blend', 'Diffuse']
			for (var i = 0; i < candidates.length; i++) {
				var entry = files[candidates[i]]
				if (!entry) continue
				var res2 = entry['2k'] || entry['1k'] || entry['4k']
				if (!res2) continue
				var fmt = res2.glb || res2.gltf || res2.png || res2.jpg
				if (fmt && fmt.url) return fmt.url
			}
			for (var map in files) {
				if (!Object.prototype.hasOwnProperty.call(files, map)) continue
				var r3 = files[map] && (files[map]['2k'] || files[map]['1k'])
				if (!r3) continue
				var f3 = r3.png || r3.jpg
				if (f3 && f3.url) return f3.url
			}
			return ''
		}

		/** gresource catalog: live CC0 index with bundled offline snapshot. */
		async function loadGResourceCatalog(force) {
			if (force || !CACHE.gresource) {
				try {
					var res = await fetch(GRESOURCE_URL)
					if (res.ok) {
						var data = await res.json()
						if (data && Array.isArray(data.resources)) CACHE.gresource = data
					}
				} catch (_) {}
				if (!CACHE.gresource) CACHE.gresource = GRESOURCE_SNAPSHOT
			}
			return CACHE.gresource
		}

		/** Generic JSON source: user-configurable URL template + field paths. */
		async function fetchGeneric(source, words) {
			var url = source.url.replace('{q}', encodeURIComponent(words.join(' ')))
			var res = await fetch(url)
			if (!res.ok) throw new Error('HTTP ' + res.status)
			var data = await res.json()
			var map = source.map || source
			var items = asArray(getPath(data, map.listPath || ''))
			var rows = []
			for (var i = 0; i < items.length; i++) {
				var it = items[i]
				var name = String(getPath(it, map.fieldName || 'name') || '')
				var hay = [name, getPath(it, map.fieldDesc || 'description') || '',
					asArray(getPath(it, map.fieldTags || 'tags')).join(' ')].join(' ').toLowerCase()
				var score = 0
				for (var j = 0; j < words.length; j++) if (containsWord(hay, words[j])) score += 1
				if (score <= 0) continue
				var thumb = String(getPath(it, map.fieldThumb || 'thumbnail') || '')
				var link = String(getPath(it, map.fieldLink || 'url') || '')
				rows.push({
					key: name, name: name, kind: source.name,
					source: source.name, official: source.official || '—', pricing: source.pricing || '—',
					price: source.price || '—', license: source.license || '—',
					verified: '来自自定义源', link: link, thumb: thumb,
					description: String(getPath(it, source.fieldDesc || 'description') || ''),
					authors: '—', resolution: '', polycount: '', dimensions: '', tags: '',
					score: score, downloads: 0,
				})
			}
			return rows
		}

		async function searchAll(sources, query) {
			var words = splitWords(query)
			if (!words.length) return []
			var strict = arguments[2] && arguments[2].strict !== false
			var enabled = sources.filter(function (s) { return s.enabled })
			var results = await Promise.all(enabled.map(async function (s) {
				try {
					if (s.engine === 'polyhaven') return await fetchPolyHaven(s, words)
					if (s.engine === 'ambientcg') return await fetchAmbientCG(s, words)
					if (s.engine === 'sketchfab') return await fetchSketchfab(s, words)
					if (s.engine === 'nasa') return await fetchNASA(s, words)
					if (s.engine === 'nasa3d') return await fetchNASA3D(s, words)
					if (s.engine === '3dtextures') return await fetch3DTextures(s, words)
					if (s.engine === 'met') return await fetchMet(s, words)
					if (s.engine === 'cleveland') return await fetchCleveland(s, words)
					if (s.engine === 'gameicons') return await fetchGameIcons(s, words)
					if (s.engine === 'kenney') return await fetchKenney(s, words)
					if (s.engine === 'opengameart') return await fetchOpenGameArt(s, words)
					if (s.engine === 'quaternius') return await fetchQuaternius(s, words)
					if (s.engine === 'polypizza') return await fetchPolyPizza(s, words)
					if (s.engine === 'iconify') return await fetchIconify(s, words)
					if (s.engine === 'mint3d') return await fetchMint3D(s, words)
					if (s.engine === 'horrd') return await fetchHorrd(s, words)
					if (s.engine === 'googlefonts') return await fetchGoogleFonts(s, words)
					return await fetchGeneric(s, words)
				} catch (err) {
					return [{ __error: true, source: s.name, message: String(err && err.message ? err.message : err) }]
				}
			}))
			var rows = [], errors = []
			for (var i = 0; i < results.length; i++) {
				for (var j = 0; j < results[i].length; j++) {
					var r = results[i][j]
					if (r.__error) errors.push(r.source + ': ' + r.message)
					else {
						r.category = categorize(r)
						rows.push(r)
					}
				}
			}
			if (strict && words.length > 1) rows = rows.filter(function (r) { return matchAllWords(r, words) })
			rows.sort(function (a, b) { return b.score - a.score || b.downloads - a.downloads })
			// Keep up to 120 diverse rows: drop duplicate names and cap every source
			// at 24 so one noisy feed cannot fill the page, while allowing category
			// filters to work from a real pool instead of a 60-row slice.
			var picked = [], seenNames = {}, perSource = {}
			for (var m = 0; m < rows.length && picked.length < 120; m++) {
				var row = rows[m]
				var nameKey = row.source + '|' + String(row.name || '').toLowerCase().replace(/\s+/g, ' ').trim()
				if (seenNames[nameKey]) continue
				if ((perSource[row.source] || 0) >= 24) continue
				seenNames[nameKey] = true
				perSource[row.source] = (perSource[row.source] || 0) + 1
				picked.push(row)
			}
			return { rows: picked, errors: errors, total: rows.length }
		}

		/** Apply the search result filter chips. An empty filter value means "all". */
		function matchSearchFilters(row, filters) {
			if (!row || !filters) return true
			if (filters.license && row.license !== filters.license) return false
			if (filters.source && row.source !== filters.source) return false
			if (filters.category && row.category !== filters.category) return false
			return true
		}

		/** Distinct non-empty values of a result field, in first-seen order. */
		function distinctValues(rows, field) {
			var out = []
			for (var i = 0; i < rows.length; i++) {
				var value = rows[i] && rows[i][field]
				if (value && out.indexOf(value) === -1) out.push(value)
			}
			return out
		}
		//#endregion

		//#region locale
		var zh = {
			title:'美术资源搜索器', placeholder:'描述你要找的资源，例如：像素 UI、斩击特效、low poly tree',
			searchTab:'资源搜索', catalogTab:'GResource 目录',
			send:'搜索', searching:'搜索中…', error:'错误', noMatch:'没有找到匹配结果',
			count:'候选 {n} 条', sources:'搜索源', manage:'管理搜索源', add:'新增', save:'保存', cancel:'取消',
			filterCategory:'资源大类', filterLicense:'授权', filterSource:'来源', filterKind:'类型', filterAll:'全部', filterClear:'清除筛选',
			filteredCount:'筛选后 {m} / {n} 条 · 当前显示 {v} 条', filterNone:'没有符合当前筛选的结果',
			strictOn:'严格匹配：开', strictOff:'严格匹配：关', strictHint:'多词时要求每个词都命中',
			relaxHint:'严格匹配无结果，切换为任一匹配',
			loadMore:'加载更多', pageInfo:'已显示 {v} / {m} 条',
			del:'删除', enabled:'启用', disabled:'停用', name:'名称', url:'API 地址', engine:'类型', note:'说明',
			enginePH:'polyhaven 或 generic', urlPH:'支持 {q} 占位符；polyhaven 类型填完整目录地址',
			fieldMap:'字段映射（generic 源）', listPath:'列表路径', fieldName:'名称字段', fieldThumb:'缩略图字段',
			fieldLink:'链接字段', fieldDesc:'描述字段', fieldTags:'标签字段',
			hint:'浏览器仅能直连允许跨域(CORS)的 API；不支持的源会报错，属正常现象。',
			preview:'资产预览', close:'关闭', openSite:'打开原链接', authors:'作者', verified:'验证状态',
			official:'官方直供', pricing:'免费/付费', price:'价格', license:'授权', kind:'类型', source:'来源',
			download:'下载资源', copyLink:'复制下载链接', copyAttribution:'复制署名/授权', copied:'已复制',
			noDownload:'该源需到原页下载', resolving:'解析下载链接…', downloadNote:'获取方式',
			catalogHint:'来自 wanzaixiaoxin/gresource 免费素材索引（CC0 1.0），点击卡片直达原站；商用前核对单条许可。',
			catalogSearch:'按名称、分类或说明筛选目录…', allCategories:'全部分类', allLicenses:'全部许可',
			cc0Only:'仅 CC0', commercialOnly:'可商用', attributionOnly:'需署名',
			catalogCount:'目录共 {n} 条，当前 {m} 条', featured:'精选', commercial:'可商用', attribution:'需署名',
			noSubscription:'未标商用', upstream:'上游数据', refreshCatalog:'刷新在线目录',
		}
		var en = {
			title:'Art Asset Search', placeholder:'Describe what you need, e.g. pixel ui, slash effect, low poly tree',
			searchTab:'Asset Search', catalogTab:'GResource Catalog',
			send:'Search', searching:'Searching…', error:'Error', noMatch:'No matches',
			count:'{n} candidates', sources:'Search sources', manage:'Manage sources', add:'Add', save:'Save', cancel:'Cancel',
			filterCategory:'Category', filterLicense:'License', filterSource:'Source', filterKind:'Type', filterAll:'All', filterClear:'Clear filters',
			filteredCount:'{m} of {n} after filtering · {v} shown', filterNone:'No results match the current filters',
			strictOn:'All words: on', strictOff:'All words: off', strictHint:'Require every word to match',
			relaxHint:'No strict matches — switch to any-word matching',
			loadMore:'Load more', pageInfo:'Showing {v} / {m}',
			del:'Delete', enabled:'On', disabled:'Off', name:'Name', url:'API URL', engine:'Engine', note:'Note',
			enginePH:'polyhaven or generic', urlPH:'Supports {q} placeholder; for polyhaven use full catalog URL',
			fieldMap:'Field mapping (generic)', listPath:'List path', fieldName:'Name field', fieldThumb:'Thumbnail field',
			fieldLink:'Link field', fieldDesc:'Description field', fieldTags:'Tags field',
			hint:'Browsers can only reach CORS-enabled APIs; unsupported sources will error — expected.',
			preview:'Preview', close:'Close', openSite:'Open link', authors:'Authors', verified:'Verification',
			official:'Official', pricing:'Free/Paid', price:'Price', license:'License', kind:'Type', source:'Source',
			download:'Download', copyLink:'Copy download link', copyAttribution:'Copy license / credit', copied:'Copied',
			noDownload:'Download on the source page', resolving:'Resolving download…', downloadNote:'How to get',
			catalogHint:'From wanzaixiaoxin/gresource (CC0 1.0 index). Open the original site and verify each item license before commercial use.',
			catalogSearch:'Filter catalog by name, category or description…', allCategories:'All categories', allLicenses:'All licenses',
			cc0Only:'CC0 only', commercialOnly:'Commercial OK', attributionOnly:'Attribution required',
			catalogCount:'{n} catalog entries, {m} shown', featured:'Featured', commercial:'Commercial OK', attribution:'Attribution',
			noSubscription:'Unspecified', upstream:'Upstream data', refreshCatalog:'Refresh online catalog',
		}
		//#endregion

		//#region style
		var styleEl = null
		var CSS = `
.arl-root{box-sizing:border-box;width:100%;height:100%;overflow-y:auto;padding:20px 24px 40px;color:var(--dsw-alias-label-primary);font-size:14px;line-height:1.6;display:flex;flex-direction:column;gap:14px}
.arl-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.arl-head b{font-size:20px}
.arl-link{border:none;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;cursor:pointer;text-decoration:underline}
.arl-chat{display:flex;gap:10px}
.arl-input{flex:1;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px 12px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;box-sizing:border-box}
.arl-input:focus{outline:none;border-color:var(--dsw-alias-label-secondary)}
.arl-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);border-radius:10px;padding:9px 20px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
.arl-btn:hover{background:var(--dsw-alias-bg-base)}
.arl-btn:disabled{opacity:.5;cursor:default}
.arl-msg{color:var(--dsw-alias-label-secondary);font-size:13px;padding:4px 0}
.arl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.arl-item{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:10px;background:var(--dsw-alias-bg-module-platform);cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px}
.arl-item:hover{border-color:var(--dsw-alias-label-secondary)}
.arl-thumb{width:100%;height:140px;object-fit:cover;border-radius:7px;background:var(--dsw-alias-bg-base)}
.arl-nm{font-weight:600;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.arl-badges{display:flex;gap:6px;flex-wrap:wrap}
.arl-badge{border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:1px 7px;font-size:11px;color:var(--dsw-alias-label-secondary)}
.arl-sub{color:var(--dsw-alias-label-secondary);font-size:11px}
.arl-mask{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:1000;padding:24px}
.arl-dlg{background:var(--dsw-alias-bg-module-platform);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;max-width:min(1100px,92vw);width:100%;max-height:86vh;overflow:auto;padding:18px}
.arl-dlg-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.arl-det{display:flex;gap:16px;flex-wrap:wrap}
.arl-big{width:300px;max-width:100%;border-radius:8px;border:1px solid var(--dsw-alias-border-l1)}
.arl-info{flex:1;min-width:220px}
.arl-desc{color:var(--dsw-alias-label-secondary);font-size:13px}
.arl-kv{display:grid;grid-template-columns:96px 1fr;gap:4px 10px;font-size:12px}
.arl-kv span:nth-child(odd){color:var(--dsw-alias-label-secondary)}
.arl-open{display:inline-block;margin-top:14px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:7px 14px;color:var(--dsw-alias-label-primary);text-decoration:none;font-size:13px}
.arl-table{width:100%;border-collapse:collapse;font-size:12px}
.arl-table th,.arl-table td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:top}
.arl-table th{color:var(--dsw-alias-label-secondary);font-weight:500}
.arl-editor{margin-top:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px}
.arl-f{display:flex;flex-direction:column;gap:3px}
.arl-f label{color:var(--dsw-alias-label-secondary);font-size:11px}
.arl-f input{width:100%;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;padding:6px 8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;box-sizing:border-box}
.arl-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.arl-small{font-size:11px;color:var(--dsw-alias-label-secondary)}
.arl-tabs{display:flex;gap:6px;border-bottom:1px solid var(--dsw-alias-border-l1);padding-bottom:6px}
.arl-tab{border:none;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;padding:5px 12px;border-radius:8px;cursor:pointer}
.arl-tab.active{background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);font-weight:600}
.arl-chips{display:flex;gap:6px;flex-wrap:wrap}
.arl-filters{display:flex;flex-direction:column;gap:6px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:8px 10px}
.arl-filterrow{align-items:center}
.arl-filterlabel{color:var(--dsw-alias-label-secondary);font-size:11px;min-width:30px}
.arl-chip{border:1px solid var(--dsw-alias-border-l1);background:none;color:var(--dsw-alias-label-secondary);border-radius:999px;padding:3px 10px;font:inherit;font-size:11px;cursor:pointer}
.arl-chip.active{background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-label-secondary)}
.arl-cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}
.arl-cat-card{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:12px;background:var(--dsw-alias-bg-module-platform);display:flex;flex-direction:column;gap:6px}
.arl-cat-card a{color:var(--dsw-alias-label-primary);font-weight:600;font-size:13px;text-decoration:none}
.arl-cat-card a:hover{text-decoration:underline}
.arl-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px}
.arl-badge.hi{border-color:var(--dsw-alias-label-secondary);color:var(--dsw-alias-label-primary)}
@media(max-width:760px){.arl-det{flex-direction:column}.arl-big{max-width:100%}}
`
		function injectStyle() { if (styleEl !== null) return; styleEl = document.createElement('style'); styleEl.textContent = CSS; document.head.appendChild(styleEl) }
		//#endregion

		function Icons(props) {
			var size = props.size || 16
			return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, [
				h('circle', { cx: 10, cy: 10, r: 6.5 }), h('line', { x1: 14.5, y1: 14.5, x2: 20, y2: 20 }),
				h('path', { d: 'M10 5.2 L13.4 9.4 H6.6 Z' }), h('path', { d: 'M9.3 9.4 V13.6 H10.7 V9.4' }),
			])
		}
		function ResultCard(props) {
			var r = props.row
			return h('button', { className:'arl-item', type:'button', onClick:function(){props.onOpen(r)} }, [
				r.thumb ? h('img', { className:'arl-thumb', src:r.thumb, alt:'', loading:'lazy' }) : null,
				h('div', { className:'arl-nm' }, r.name),
				h('div', { className:'arl-badges' }, [
					h('span',{className:'arl-badge hi'},r.category || r.kind),h('span',{className:'arl-badge'},r.pricing),
					h('span',{className:'arl-badge'},r.license),
					r.download || r.downloadKind === 'polyhaven' ? h('span',{className:'arl-badge hi'},'↓') : null,
				]),
				h('div', { className:'arl-sub' }, r.source + ' · ' + r.official),
			])
		}
		/** Copy with a fallback for non-secure contexts where clipboard API is absent. */
		function copyText(text) {
			try {
				if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(text)
					return true
				}
			} catch (_) {}
			return false
		}
		function attributionOf(r) {
			return [r.name, r.source, r.authors && r.authors !== '—' ? r.authors : '',
				r.license, r.link || ''].filter(Boolean).join(' · ')
		}
		function Detail(props) {
			var t=props.t, r=props.row
			var resolvedState=useState(''), resolved=resolvedState[0], setResolved=resolvedState[1]
			var noticeState=useState(''), notice=noticeState[0], setNotice=noticeState[1]
			var dl = resolved || r.download || ''
			function patch(res) { copyText(res); setNotice(t('copied')) }
			function requestDownload() {
				if (dl || r.downloadKind !== 'polyhaven') return
				setNotice(t('resolving'))
				resolvePolyHavenDownload(r.key).then(function (url) {
					if (url) { setResolved(url); setNotice('') }
					else setNotice(t('noDownload'))
				}).catch(function () { setNotice(t('noDownload')) })
			}
			return h('div', { className:'arl-mask', onClick:props.onClose }, [
				h('div', { className:'arl-dlg', onClick:function(e){e.stopPropagation()} }, [
					h('div', { className:'arl-dlg-h' }, [h('b',null,t('preview')),h('button',{className:'arl-btn',type:'button',onClick:props.onClose},t('close'))]),
					h('div', { className:'arl-det' }, [
						r.thumb ? h('img',{className:'arl-big',src:r.thumb.replace('width=256','width=800').replace('height=256','height=800'),alt:r.name}) : null,
						h('div', { className:'arl-info' }, [
							h('div',{style:{fontWeight:'600',fontSize:'16px',marginBottom:'8px'}},r.name),
							r.description ? h('p',{className:'arl-desc'},r.description) : null,
							h('div',{className:'arl-kv'},[
								h('span',null,t('kind')),h('span',null,r.kind),
								h('span',null,t('source')),h('span',null,r.source+' · '+r.official),
								h('span',null,t('pricing')),h('span',null,r.pricing),
								h('span',null,t('price')),h('span',null,r.price),
								h('span',null,t('license')),h('span',null,r.license),
								h('span',null,t('verified')),h('span',null,r.verified),
								h('span',null,t('authors')),h('span',null,r.authors),
								r.downloadNote ? [h('span',null,t('downloadNote')),h('span',null,r.downloadNote)] : null,
							]),
							h('div',{className:'arl-actions'},[
								r.link ? h('a',{className:'arl-open',style:{marginTop:0},href:r.link,target:'_blank',rel:'noreferrer'},t('openSite')+' ↗') : null,
								dl ? h('a',{className:'arl-btn',href:dl,target:'_blank',rel:'noreferrer'},t('download')+' ↓') : null,
								r.downloadKind === 'polyhaven' && !dl ? h('button',{className:'arl-btn',type:'button',onClick:requestDownload},t('download')+' ↓') : null,
								dl ? h('button',{className:'arl-btn',type:'button',onClick:function(){patch(dl)}},t('copyLink')) : null,
								h('button',{className:'arl-btn',type:'button',onClick:function(){patch(attributionOf(r))}},t('copyAttribution')),
							]),
							!dl && r.downloadKind !== 'polyhaven' ? h('div',{className:'arl-small',style:{marginTop:'6px'}},t('noDownload')) : null,
							notice ? h('div',{className:'arl-small',style:{marginTop:'6px'}},notice) : null,
						]),
					]),
				]),
			])
		}
		/** Full gresource index: 90 sites, 13 categories, license/commercial/attribution filters. */
		function Catalog(props) {
			var t = props.t
			var dataState = useState(GRESOURCE_SNAPSHOT), data = dataState[0], setData = dataState[1]
			var qState = useState(''), q = qState[0], setQ = qState[1]
			var catState = useState(''), cat = catState[0], setCat = catState[1]
			var licState = useState(''), lic = licState[0], setLic = licState[1]
			var noticeState = useState(''), notice = noticeState[0], setNotice = noticeState[1]
			useEffect(function () {
				loadGResourceCatalog(true).then(function (d) { if (d) setData(d) }).catch(function () {})
			}, [])
			var resources = (data && data.resources) || []
			var categories = (data && data.categories) || []
			var words = splitWords(q)
			var catNames = {}
			for (var c = 0; c < categories.length; c++) catNames[categories[c].id] = categories[c]
			var shown = []
			for (var i = 0; i < resources.length; i++) {
				var r = resources[i]
				if (cat && r.category !== cat) continue
				if (lic === 'cc0' && !/^CC0/i.test(r.license || '')) continue
				if (lic === 'commercial' && r.commercial !== true) continue
				if (lic === 'attribution' && r.attribution !== true) continue
				if (words.length) {
					var hay = [r.name, r.name_en, r.desc_zh, r.desc_en, r.license,
						catNames[r.category] ? catNames[r.category].title_zh : '',
						catNames[r.category] ? catNames[r.category].title_en : ''].join(' ').toLowerCase()
					var ok = true
					for (var j = 0; j < words.length; j++) if (hay.indexOf(words[j]) === -1) { ok = false; break }
					if (!ok) continue
				}
				shown.push(r)
			}
			function refresh() {
				loadGResourceCatalog(true).then(function (d) {
					if (d) { setData(d); setNotice(t('upstream') + ': ' + (d.updated || '')) }
				}).catch(function () {})
			}
			return h('div',{className:'arl-root'},[
				h('div',{className:'arl-head'},[h('b',null,t('catalogTab')),h('button',{className:'arl-link',type:'button',onClick:refresh},t('refreshCatalog'))]),
				h('div',{className:'arl-small'},t('catalogHint')),
				h('input',{className:'arl-input',value:q,placeholder:t('catalogSearch'),onChange:function(e){setQ(e.target.value)}}),
				h('div',{className:'arl-chips'},[h('button',{className:'arl-chip'+(cat===''?' active':''),type:'button',onClick:function(){setCat('')}},t('allCategories'))].concat(categories.map(function(c){
					return h('button',{className:'arl-chip'+(cat===c.id?' active':''),type:'button',onClick:function(){setCat(c.id)}},(c.title_zh || c.title_en || c.id) + ' (' + resources.filter(function(r){return r.category===c.id}).length + ')')
				}))),
				h('div',{className:'arl-chips'},[
					h('button',{className:'arl-chip'+(lic===''?' active':''),type:'button',onClick:function(){setLic('')}},t('allLicenses')),
					h('button',{className:'arl-chip'+(lic==='cc0'?' active':''),type:'button',onClick:function(){setLic('cc0')}},t('cc0Only')),
					h('button',{className:'arl-chip'+(lic==='commercial'?' active':''),type:'button',onClick:function(){setLic('commercial')}},t('commercialOnly')),
					h('button',{className:'arl-chip'+(lic==='attribution'?' active':''),type:'button',onClick:function(){setLic('attribution')}},t('attributionOnly')),
				]),
				h('div',{className:'arl-msg'},t('catalogCount').replace('{n}',String(resources.length)).replace('{m}',String(shown.length)) + (notice ? ' · ' + notice : '')),
				h('div',{className:'arl-cat-grid'},shown.map(function(r){
					var label = (r.license_label && (r.license_label.zh || r.license_label.en)) || r.license || '—'
					return h('div',{className:'arl-cat-card'},[
						h('a',{href:r.url,target:'_blank',rel:'noreferrer'},r.name + ' ↗'),
						h('div',{className:'arl-badges'},[
							h('span',{className:'arl-badge hi'},label),
							r.featured ? h('span',{className:'arl-badge hi'},t('featured')) : null,
							r.commercial === true ? h('span',{className:'arl-badge'},t('commercial')) : null,
							r.attribution === true ? h('span',{className:'arl-badge'},t('attribution')) : null,
							catNames[r.category] ? h('span',{className:'arl-badge'},catNames[r.category].title_zh || catNames[r.category].title_en) : null,
						]),
						h('div',{className:'arl-desc'},r.desc_zh || r.desc_en || ''),
						h('div',{className:'arl-row'},[
							h('button',{className:'arl-link',type:'button',onClick:function(){copyText(r.name + ' · ' + label + ' · ' + r.url); setNotice(t('copied'))}},t('copyLink')),
						]),
					])
				})),
			])
		}
		function SourceManager(props) {
			var t=props.t, list=props.list, setList=props.setList, onClose=props.onClose
			var editState=useState(null), edit=editState[0], setEdit=editState[1]
			function blank() { return { id:'custom-'+Date.now(), name:'', url:'', engine:'generic', enabled:true, note:'', listPath:'', fieldName:'name', fieldThumb:'thumbnail', fieldLink:'url', fieldDesc:'description', fieldTags:'tags' } }
			function field(section, key, label, ph) {
				return h('div',{className:'arl-f'},[h('label',null,label),h('input',{value:edit[section]&&edit[section][key]!==undefined?edit[section][key]:(edit[key]||''),placeholder:ph||'',onChange:function(e){
					if(section){var next={};for(var k in edit)next[k]=edit[k];next[section]=Object.assign({},edit[section]||{},{});next[section][key]=e.target.value;setEdit(next)}
					else {var n2={};for(var k2 in edit)n2[k2]=edit[k2];n2[key]=e.target.value;setEdit(n2)}
				}})])
			}
			function saveEdit() {
				if (!edit.name || !edit.url) return
				var exists=false
				var next=list.map(function(s){if(s.id===edit.id){exists=true;return edit}return s})
				if(!exists)next.push(edit)
				setList(next); saveSources(next); setEdit(null)
			}
			return h('div',{className:'arl-mask',onClick:onClose},[
				h('div',{className:'arl-dlg',onClick:function(e){e.stopPropagation()}},[
					h('div',{className:'arl-dlg-h'},[h('b',null,t('manage')),h('button',{className:'arl-btn',type:'button',onClick:onClose},t('close'))]),
					h('div',{className:'arl-small'},t('hint')),
					h('table',{className:'arl-table'},[
						h('thead',null,[h('tr',null,[h('th',null,t('name')),h('th',null,t('engine')),h('th',null,t('enabled')),h('th',null,'')])]),
						h('tbody',null,list.map(function(s){return h('tr',null,[
							h('td',null,s.name),h('td',null,s.engine),
							h('td',null,h('button',{className:'arl-btn',type:'button',onClick:function(){var n=list.map(function(x){if(x.id===s.id)x.enabled=!x.enabled;return x});setList(n);saveSources(n)}},s.enabled?t('enabled'):t('disabled'))),
							h('td',null,[h('button',{className:'arl-link',type:'button',onClick:function(){setEdit(Object.assign({},s))}},t('save')),' ',h('button',{className:'arl-link',type:'button',onClick:function(){var n=list.filter(function(x){return x.id!==s.id});setList(n);saveSources(n)}},t('del'))]),
						])})),
					]),
					h('div',null,[h('button',{className:'arl-btn',type:'button',onClick:function(){setEdit(blank())}},t('add'))]),
					edit ? h('div',{className:'arl-editor'},[
						field(null,'name',t('name')),field(null,'engine',t('engine'),t('enginePH')),
						field(null,'url',t('url'),t('urlPH')),field(null,'note',t('note')),
						h('div',{className:'arl-small'},t('fieldMap')),
						field('map','listPath',t('listPath')),field('map','fieldName',t('fieldName')),
						field('map','fieldThumb',t('fieldThumb')),field('map','fieldLink',t('fieldLink')),
						field('map','fieldDesc',t('fieldDesc')),field('map','fieldTags',t('fieldTags')),
						h('div',{className:'arl-row'},[h('button',{className:'arl-btn',type:'button',onClick:saveEdit},t('save')),h('button',{className:'arl-btn',type:'button',onClick:function(){setEdit(null)}},t('cancel'))]),
					]) : null,
				]),
			])
		}
		function Page(props) {
			var t=props.t
			var tabState=useState('search'),tab=tabState[0],setTab=tabState[1]
			var qState=useState(''),q=qState[0],setQ=qState[1]
			var busyState=useState(false),busy=busyState[0],setBusy=busyState[1]
			var msgState=useState(''),msg=msgState[0],setMsg=msgState[1]
			var rowsState=useState([]),rows=rowsState[0],setRows=rowsState[1]
			var detailState=useState(null),detail=detailState[0],setDetail=detailState[1]
			var sourcesState=useState(loadSources()),sources=sourcesState[0],setSources=sourcesState[1]
			var mgrState=useState(false),mgr=mgrState[0],setMgr=mgrState[1]
			var licState=useState(''),lic=licState[0],setLic=licState[1]
			var srcState=useState(''),srcFilter=srcState[0],setSrcFilter=srcState[1]
			var catState=useState(''),catFilter=catState[0],setCatFilter=catState[1]
			var strictState=useState(true),strict=strictState[0],setStrict=strictState[1]
			var relaxState=useState(false),relax=relaxState[0],setRelax=relaxState[1]
			var visibleState=useState(24),visible=visibleState[0],setVisible=visibleState[1]
			function run() {
				var text=q.trim()
				if(!text||busy)return
				setBusy(true);setMsg(t('searching'));setRows([]);setLic('');setSrcFilter('');setCatFilter('');setRelax(false);setVisible(24)
				searchAll(sources,text,{ strict: strict }).then(function(res){
					setBusy(false)
					setRows(res.rows||[])
					setRelax(strict&&splitWords(text).length>1&&(!res.rows||!res.rows.length))
					var m=res.rows&&res.rows.length?t('count').replace('{n}',String(res.rows.length)):t('noMatch')
					if(res.errors&&res.errors.length)m+=t('error')+': '+res.errors.join('; ')
					setMsg(m)
				}).catch(function(err){setBusy(false);setMsg(t('error')+': '+String(err&&err.message?err.message:err))})
			}
			function rerun(nextStrict) {
				var text=q.trim()
				if(!text||busy)return
				setStrict(nextStrict)
				setBusy(true);setMsg(t('searching'));setRows([]);setLic('');setSrcFilter('');setCatFilter('');setRelax(false);setVisible(24)
				searchAll(sources,text,{ strict: nextStrict }).then(function(res){
					setBusy(false)
					setRows(res.rows||[])
					setRelax(nextStrict&&splitWords(text).length>1&&(!res.rows||!res.rows.length))
					var m=res.rows&&res.rows.length?t('count').replace('{n}',String(res.rows.length)):t('noMatch')
					if(res.errors&&res.errors.length)m+=t('error')+': '+res.errors.join('; ')
					setMsg(m)
				}).catch(function(err){setBusy(false);setMsg(t('error')+': '+String(err&&err.message?err.message:err))})
			}
			var filteredRows=rows.filter(function(r){return matchSearchFilters(r,{license:lic,source:srcFilter,category:catFilter})})
			var hasFilter=!!(lic||srcFilter||catFilter)
			var shownRows=filteredRows.slice(0,visible)
			function filterRow(label,value,setValue,options){
				var btns=[h('span',{className:'arl-filterlabel'},label),h('button',{className:'arl-chip'+(value===''?' active':''),type:'button',onClick:function(){setValue('');setVisible(24)}},t('filterAll'))]
				for(var i=0;i<options.length;i++){
					btns.push(h('button',{className:'arl-chip'+(value===options[i]?' active':''),type:'button',onClick:(function(v){return function(){setValue(value===v?'':v);setVisible(24)}})(options[i])},(options[i]['label']||options[i]) + ' (' + (options[i]['count']||0) + ')'))
				}
				return h('div',{className:'arl-chips arl-filterrow'},btns)
			}
			var catOptions=CATEGORIES.map(function(c){
				return { label:c, count:rows.filter(function(r){return r.category===c}).length }
			}).filter(function(o){return o.count>0})
			function countedOptions(field, values) {
				return values.map(function(v){return { label:v, count:rows.filter(function(r){return r[field]===v}).length }})
			}
			var licOptions=countedOptions('license',distinctValues(rows,'license'))
			var srcOptions=countedOptions('source',distinctValues(rows,'source'))
			return h('div',{className:'arl-root'},[
				h('div',{className:'arl-head'},[h('b',null,t('title')),h('button',{className:'arl-link',type:'button',onClick:function(){setMgr(true)}},t('manage')+' · '+t('sources'))]),
				h('div',{className:'arl-tabs'},[
					h('button',{className:'arl-tab'+(tab==='search'?' active':''),type:'button',onClick:function(){setTab('search')}},t('searchTab')),
					h('button',{className:'arl-tab'+(tab==='catalog'?' active':''),type:'button',onClick:function(){setTab('catalog')}},t('catalogTab')),
				]),
				tab==='catalog'?h(Catalog,{t:t}):h('div',{style:{display:'flex',flexDirection:'column',gap:'14px'}},[
					h('div',{className:'arl-chat'},[
						h('input',{className:'arl-input',value:q,placeholder:t('placeholder'),onChange:function(e){setQ(e.target.value)},onKeyDown:function(e){if(e.key==='Enter'){e.preventDefault();run()}}}),
						h('button',{className:'arl-btn',type:'button',onClick:run,disabled:busy},busy?t('searching'):t('send')),
					]),
					h('div',{className:'arl-row'},[
						h('button',{className:'arl-chip'+(strict?' active':''),type:'button',title:t('strictHint'),onClick:function(){rerun(!strict)}},strict?t('strictOn'):t('strictOff')),
						h('span',{className:'arl-small'},t('strictHint')),
					]),
					h('div',{className:'arl-msg'},msg),
					relax?h('button',{className:'arl-link',type:'button',onClick:function(){rerun(false)}},t('relaxHint')):null,
					rows.length>0?h('div',{className:'arl-filters'},[
						filterRow(t('filterCategory'),catFilter,setCatFilter,catOptions),
						filterRow(t('filterLicense'),lic,setLic,licOptions),
						filterRow(t('filterSource'),srcFilter,setSrcFilter,srcOptions),
						hasFilter?h('button',{className:'arl-link',type:'button',onClick:function(){setLic('');setSrcFilter('');setCatFilter('');setVisible(24)}},t('filterClear')):null,
					]):null,
					hasFilter?h('div',{className:'arl-small'},t('filteredCount').replace('{m}',String(filteredRows.length)).replace('{n}',String(rows.length)).replace('{v}',String(shownRows.length))):null,
					shownRows.length>0?h('div',{className:'arl-grid'},shownRows.map(function(r){return h(ResultCard,{row:r,onOpen:setDetail})})):null,
					shownRows.length<filteredRows.length?h('button',{className:'arl-btn',type:'button',onClick:function(){setVisible(visible+24)}},t('loadMore')+' ('+t('pageInfo').replace('{v}',String(shownRows.length)).replace('{m}',String(filteredRows.length))+')'):null,
					hasFilter&&filteredRows.length===0?h('div',{className:'arl-msg'},t('filterNone')):null,
				]),
				detail?h(Detail,{t:t,row:detail,onClose:function(){setDetail(null)}}):null,
				mgr?h(SourceManager,{t:t,list:sources,setList:setSources,onClose:function(){setMgr(false)}}):null,
			])
		}
		function apply(ctx) {
			ctx.effect(function(){injectStyle()},'art-search: style')
			ctx.effect(function(){return ctx.locale.register(NS,{zh:zh,en:en})},'art-search: locale')
			var t=ctx.locale.bind(NS)
			ctx.slots.inject('sidebar.panellist',function(){return ctx.slots.register({name:'sidebar.panellist',id:PANEL_ID,order:60,locale:NS,label:function(){return t('title')}},Icons)})
			ctx.slots.inject('main',function(){return ctx.slots.register({name:'main',key:PANEL_ID,locale:NS,inject:function(){return {t:t}}},Page)})
		}
		exports.apply=apply
		exports.inject=['slots','locale']
		return exports
	},
})
