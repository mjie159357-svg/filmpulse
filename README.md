# 影脉 FilmPulse

> **一个搜索框，看遍想看的电影、剧集、动漫与直播。**

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/unit_tests-679_passed-3fb950)
![License](https://img.shields.io/badge/license-AGPL--3.0-orange)

影脉 FilmPulse 是一个免费的在线影视聚合搜索与观看平台：输入片名，即可在多个公开点播源中同时搜索，同名影片自动合并对比，点开就能在线看。无需注册、无内嵌广告、不存储任何视频文件。

---

## ✨ 界面与体验

- **实拍海洋开场**：进入站点的第一眼是实拍海浪下潜到鱼群的动态开场（约 7 秒，每个会话只播一次，支持点击跳过，地址栏加 `?intro` 可重播）。
- **影院式大厅首页**：深色炭黑影院风配朱红主色；搜索框上方是热门影视大轮播；下方按「豆瓣推荐」等分区铺开竖版海报墙。
- **竖版海报卡片**：封面 + 清晰度角标 + 片名 / 年份 / 地区信息区，悬停抬升、封面缓放。
- **亮暗双主题**：深色 / 浅色 / 跟随系统三档，首屏前同步主题，切换不闪白。
- **全端适配**：手机、平板、桌面自适应；移动端支持长按 3 倍速、触控友好的抽屉与弹层。
- **PWA 可安装**：带独立 manifest 与矢量品牌图标，可"添加到主屏幕"当原生 App 用。
- **零门槛访问**：默认免密码、免登录，打开即用；也支持通过环境变量开启访问密码。

## 🔎 聚合搜索

- **多源并行 + 流式返回**：搜索请求打到多个采集源，哪个源先返回就先渲染哪个源的结果，边搜边出结果，不用等最慢的源。
- **同名影片跨源合并**：同一部片在多个源的结果自动合并成一张卡片，展开即可逐源比较、一键切换来源。
- **逐源健康度**：实时记录每个源的成功 / 失败 / 耗时，连续超时的源自动停用并在结果区顶部非阻塞提示，可在设置里随时恢复。
- **失败可感知**：失败源用友好名称展示，不会出现一串裸地址；源被停用会明确告知本次搜索实际参与了哪些源。
- **超大结果集优化**：结果分批渲染 + 虚拟滚动，上千张卡片也不掉帧。
- **搜索记忆**：搜索历史本机保存，最近搜索一键回填。

## ▶️ 播放体验

- **播放内核**：ArtPlayer + hls.js，支持 HLS (m3u8) 流播放与 MP4 直连。
- **换源保留进度**：跨源搜索同名资源并测速排序，一键切换来源后仍停留在当前集数与进度。
- **画质探测**：对播放地址做清晰度探测，在卡片与播放页显示画质角标，自动挑选更优线路。
- **播放恢复**：网络抖动、切源、切集后自动恢复播放位置，减少"从头再来"。
- **片头片尾跳过**：支持跳过片段标记，进入正片更快。
- **连播与倍速**：自动下一集、倍速播放、移动端长按 3 倍速、音量增强。
- **快捷键**：空格 播放/暂停、←/→ 快退快进 5 秒、↑/↓ 音量、F 全屏、Alt+←/→ 上一集/下一集。
- **观看进度**：播放进度与观看历史精确到秒存入本机 IndexedDB，下次打开直接续播；几分钟内从播放页返回大厅直接命中缓存，不再重复搜索。
- **在线下载**：内置 M3U8 分片下载与 MP4 转封装，带下载任务管理器，可把正在播放的剧集存到本地。

## 📡 直播 / IPTV

- 解析 M3U 直播订阅，`/live` 页面按分组浏览、搜索频道并站内播放（HLS + HTTP-FLV）。
- 支持 XMLTV 电子节目单（EPG），当前节目 / 下一节目一目了然。
- 频道收藏、直播源探测与健康检查、直播源管理面板。
- 预置直播源与订阅可通过环境变量注入。

## 🎬 首页推荐与发现

- **豆瓣电影 / 剧集**：分类榜单、周榜，服务端直连 + 缓存。
- **Bangumi 新番放送表**：当季新番一览。
- **百度热播榜**：多渠道热播榜单聚合。
- 推荐来源可在设置中切换；直连被拒时自动降级到备用通道。

## 🗂️ 数据源管理

- **开箱即用**：内置 6 个实测可用的公开点播采集源，首次打开自动就绪；另附可选扩展源清单 `public/default-sources.json`。
- **源管理抽屉**：勾选启用 / 停用 / 删除，逐源探活，显示友好名称与地址。
- **订阅导入导出**：支持订阅远程源列表（影脉源列表 JSON / TVBox 配置 / 接口目录），首次访问可自动导入预置订阅。
- **一键分享**：可把当前源列表发布成分享链接，也可导出为配置文件分发给别人。
- **环境变量预置**：通过 `DEFAULT_SOURCES` / `DEFAULT_LIVE_SOURCES` / `DEFAULT_SUBSCRIPTIONS` 在部署时注入团队或家庭专属源。

## 🛡️ 隐私、安全与稳定性

- **本机存储**：搜索历史、观看进度等只存在你自己的浏览器（IndexedDB / localStorage），不上传服务器。
- **服务端签名代理**：聚合搜索与播放地址由服务端转发，第三方数据源看不到你的真实 IP；代理请求带签名校验（`PROXY_SECRET`），防止被外部滥用。
- **SSRF 防护**：对代理、推荐直连、直播源等所有出网请求做协议与地址校验，拦截内网 / 保留地址（直播内网模式可显式开启）。
- **接口守卫**：API 路由统一守卫与请求限额，上游字段有上限截断规则，防止异常上游拖垮服务。
- **可观测**：内置 `/api/status` 状态接口与请求日志。

## 🧱 技术架构

| 层次 | 选型 |
| --- | --- |
| 框架 | Next.js 15（App Router、Route Handlers）+ React 19 |
| 语言 | TypeScript 5（严格类型） |
| 样式 | Tailwind CSS 3 + PostCSS |
| 数据层 | Zustand（客户端状态）+ TanStack Query（请求缓存）+ TanStack Virtual（虚拟列表） |
| 播放 | ArtPlayer 5 + hls.js + mpegts.js + mux.js |
| 存储 | Dexie / IndexedDB（观看进度与历史、本地配置） |
| 网络 | undici（服务端抓取与代理） |
| 测试 | Vitest（单元测试） |
| 部署 | Node.js 独立部署 或 Docker 多阶段构建（非 root 运行） |
| 质量 | ESLint 9 + TypeScript 类型检查 + GitHub Actions CI |

### 服务端接口（`/api/*`）

`search` 聚合搜索 · `detail` 影片详情与剧集解析 · `proxy` 带签名与 SSRF 防护的流代理 · `source` / `source-list` / `publish` 源管理与源列表发布 · `douban` / `bangumi` / `hot-list` 首页推荐 · `live` 直播源解析与代理 · `quality` 画质探测辅助 · `auth` 访问鉴权 · `status` 运行状态

### 目录结构

```
src/
├── app/                    # 路由页：首页 / 播放页 / 直播 / 关于，及 /api 服务端接口
├── components/             # 页面组件：海洋开场、热门轮播、海报卡片、播放器外壳、换源、下载管理、直播播放器、源管理抽屉、设置等
└── lib/                    # 核心逻辑：CMS 解析、聚合搜索与缓存、播放恢复、画质探测、跳过标记、M3U8 下载与转封装、M3U/XMLTV 解析、订阅同步、SSRF 防护与签名代理、鉴权、数据库等
public/
├── icons/                  # 矢量品牌图标（浏览器与 PWA 共用）
├── splash/                 # 开场品牌素材与授权说明
└── default-sources.json    # 可选扩展源清单
.github/workflows/ci.yml    # 持续集成：类型检查 / Lint / 单元测试
Dockerfile / docker-compose.yml
```

## 🚀 快速开始

环境要求：Node.js 18+（推荐 22.x）。

```bash
# 1. 安装依赖
npm install

# 2. 开发模式（默认 http://localhost:8080 ，默认免密码）
npm run dev

# 3. 生产构建与启动
npm run build
npm start
```

### Docker 一键部署

```bash
docker compose up -d --build
# 浏览器打开 http://localhost:8080
```

## ⚙️ 环境变量

全部为**可选**，不配也能跑。

| 变量 | 说明 |
| --- | --- |
| `PROXY_SECRET` | 代理签名密钥；不设置时内部随机生成（多实例部署建议显式设置） |
| `DEFAULT_SOURCES` | 环境变量预置采集站（JSON 数组），与内置预置源一并下发 |
| `DEFAULT_LIVE_SOURCES` | 预置直播源（M3U 订阅），JSON 数组 |
| `DEFAULT_SUBSCRIPTIONS` | 预置数据源订阅（JSON 数组），首次访问自动导入点播源与直播源 |
| `DEFAULT_RECOMMEND_SOURCE` | 首页推荐默认值（`douban` / `bangumi` / `hot-list`），仅对未主动选择过的用户生效 |
| `SEARCH_MAX_PAGES` | 每个搜索源最多抓取页数（1–50，默认 5） |
| `SEARCH_SOURCE_TIMEOUT_MS` | 单个搜索源总超时（毫秒，3s–60s，默认 10000） |
| `USER_AGENT` | 代理请求使用的 UA，默认 Chrome UA |
| `FALLBACK_CORS_PROXY` | 豆瓣推荐直连被拒时降级使用的 CORS 代理地址 |
| `COOKIE_SECURE` | 显式覆盖会话 cookie 的 `Secure` 标记（`true` / `false`） |
| `60S_API_BASE` | 影视榜单 60s API 实例地址，默认 `https://60s.crystelf.top` |
| `LIVE_ALLOW_PRIVATE` | 设为 `1` 时允许直播流代理访问内网 / 保留地址（自建 IPTV 场景），默认关闭 |
| `HTTPS_PROXY` / `HTTP_PROXY` | 出网代理地址；不设置则直连。走代理时连接层 SSRF 校验不再生效，请只配置可信代理 |
| `NO_PROXY` / `no_proxy` | 例外列表（逗号分隔），命中的目标直连不走代理 |

## 🧪 开发与质量保障

```bash
npm test          # 单元测试：49 个测试文件、679 条用例全部通过
npm run typecheck # TypeScript 类型检查
npm run lint      # ESLint
npm run build     # 生产构建
```

- 核心链路（CMS 字段解析、聚合搜索与缓存、代理与 SSRF 防护、M3U8 / MP4 解析与转封装、播放恢复、画质探测、订阅同步、XMLTV、TVBox 导入导出、持久化存储等）均有单元测试覆盖。
- 仓库带 GitHub Actions CI，提交即自动跑类型检查、Lint 与单元测试。

## ⌨️ 快捷键

| 按键 | 作用 |
| --- | --- |
| `空格` | 播放 / 暂停 |
| `←` / `→` | 快退 / 快进 5 秒 |
| `↑` / `↓` | 音量调节 |
| `F` | 切换全屏 |
| `Alt + ←/→` | 上一集 / 下一集 |
| 移动端长按视频 | 3 倍速播放 |

## ⚠️ 免责声明

本项目不存储、不制作、不上传任何视频内容，仅提供第三方公开接口的聚合、搜索与播放能力；所有播放内容均来自第三方公开数据源，内容的合法性由对应数据源负责。请尊重版权，用户应自行确保使用行为符合当地法律法规。

## 📄 开源协议

本项目采用 **GNU AGPL-3.0-or-later** 协议开源，协议全文见根目录 [LICENSE](./LICENSE)；版权与致谢信息见 [NOTICE](./NOTICE)。