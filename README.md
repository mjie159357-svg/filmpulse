# 影脉 FilmPulse

免费影视聚合搜索与在线观看平台。基于 Next.js 15（App Router）+ TypeScript + Tailwind CSS，播放内核 ArtPlayer + hls.js，支持亮暗双主题与 PWA 安装。

---

## 项目来源与开源署名

本项目是开源项目 [LibreSpark/LibreTV](https://github.com/LibreSpark/LibreTV) **v2.24.3** 的二次开发版本（fork），沿用其 **GNU AGPL-3.0-or-later** 协议发布。

- 原始代码的版权归原作者及 LibreSpark 所有；仓库内**完整保留**上游 `LICENSE` 文件与版权声明，未做删除或改写。
- 本版本在原项目基础上做了界面重构、品牌视觉替换与预置数据源整理（改动清单见下一节）。
- 按 AGPL-3.0 要求：任何基于本项目的再分发（包括通过网络提供服务）都必须同样以 AGPL-3.0 协议开源并公开完整源码。

## 本版本改动（相对上游 v2.24.3）

- **品牌视觉**：产品名、站点标识、浏览器标题、PWA 名称与描述全部替换为「影脉 FilmPulse」，新绘 SVG 品牌标识；
- **界面重构**：深色炭黑影院风 + 朱红主色；首页改为海报墙布局，结果卡片改为竖版海报（封面 + 角标 + 信息区）；新增区块标题样式、卡片悬停抬升与封面缩放效果；
- **预置数据源**：内置 6 个实测可达的公开 Apple CMS 采集站（`src/lib/default-sources.ts`）；另附可选扩展源清单 `public/default-sources.json`；
- **配置标识**：导出的源列表 / TVBox / 整机配置文件命名更新为 FilmPulse 格式，同时兼容导入旧版 LibreTV 导出的配置；
- 服务端聚合搜索、播放器、直播 IPTV、进度同步、订阅导入导出等核心能力沿用上游实现，未做改动。

## 功能特性

- **聚合搜索**：多个采集站服务端并行搜索，同名影片跨源合并为一张卡片，展开即可比较各来源并切换；
- **HLS 播放**：ArtPlayer + hls.js，支持广告分片过滤、片段跳过、自动连播、倍速、快捷键、移动端长按 3 倍速；
- **直播 / IPTV**：解析 M3U 订阅，`/live` 页面按分组浏览、搜索频道并站内播放（HLS + HTTP-FLV），支持 XMLTV 节目单（EPG）与频道收藏；
- **进度同步**：播放进度与观看历史存于本机 IndexedDB，精确到秒续播；
- **换源测速**：跨源搜索同名资源并测速排序，一键切换并保留集数位置；
- **源管理与订阅**：一键探活点播源与直播源；订阅远程源列表（影脉源列表 JSON / TVBOX 配置 / 接口目录），可导出分享；
- **首页推荐**：豆瓣电影 / 剧集、Bangumi 新番放送表、影视榜单（豆瓣周榜 + 百度热播），服务端直连 + 缓存；
- **PWA**：可安装到桌面 / 主屏幕，亮暗双主题无首屏闪烁。

## 快速开始

环境要求：Node.js 18+（推荐 22.x）。

```bash
# 安装依赖
npm install

# 开发模式（默认 8080 端口）
PASSWORD=dev-password npm run dev

# 生产构建与启动
npm run build
PASSWORD=your-password npm start
```

Windows PowerShell 下设置环境变量：

```powershell
$env:PASSWORD = "dev-password"
npm run dev
```

## 环境变量

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `PASSWORD` | 是 | 访问密码；未设置时站点会提示管理员配置 |
| `PROXY_SECRET` | 否 | 会话 / 代理签名密钥；不设置时从 PASSWORD 派生（多实例部署建议显式设置） |
| `DEFAULT_SOURCES` | 否 | 环境变量预置采集站（JSON 数组），与内置预置源一并下发 |
| `DEFAULT_LIVE_SOURCES` | 否 | 预置直播源（M3U 订阅），JSON 数组 |
| `DEFAULT_SUBSCRIPTIONS` | 否 | 预置数据源订阅（JSON 数组），首次访问自动导入点播源与直播源 |
| `DEFAULT_RECOMMEND_SOURCE` | 否 | 首页推荐默认值（`douban` / `bangumi` / `hot-list`），仅对未主动选择过的用户生效 |
| `SEARCH_MAX_PAGES` | 否 | 每个搜索源最多抓取页数（1-50，默认 5） |
| `SEARCH_SOURCE_TIMEOUT_MS` | 否 | 单个搜索源总死线（毫秒，3s-60s，默认 10000） |
| `USER_AGENT` | 否 | 代理请求使用的 UA，默认 Chrome UA |
| `FALLBACK_CORS_PROXY` | 否 | 豆瓣推荐直连被拒时降级使用的 CORS 代理地址 |
| `COOKIE_SECURE` | 否 | 显式覆盖会话 cookie 的 `Secure` 标记（`true` / `false`） |
| `60S_API_BASE` | 否 | 影视榜单 60s API 实例地址，默认 `https://60s.crystelf.top` |
| `LIVE_ALLOW_PRIVATE` | 否 | 设为 `1` 时允许直播流代理访问内网 / 保留地址（自建 IPTV 场景），默认关闭 |
| `HTTPS_PROXY` / `HTTP_PROXY` | 否 | 出网代理地址；不设置则直连。走代理时连接层 SSRF 校验不再生效，请只配置可信代理 |
| `NO_PROXY` / `no_proxy` | 否 | 例外列表（逗号分隔），命中的目标直连不走代理 |

## 开发与校验

```bash
npm test          # 单元测试（Vitest）
npm run typecheck # TypeScript 类型检查
npm run lint      # ESLint
npm run build     # 生产构建
```

## 目录结构（主要部分）

```
src/
├── app/                 # 路由页：首页 / 直播 / 播放页 / 关于，及 /api 服务端接口
├── components/          # 页面组件：头部、卡片、播放器、源管理、设置抽屉等
├── lib/                 # 核心逻辑：解析、搜索聚合、缓存、鉴权、数据库、工具函数
└── public/              # 静态资源、品牌标识、可选扩展源清单
```

## 免责声明

本项目不存储、不制作任何视频内容，仅提供第三方公开接口的聚合与播放能力；所有播放内容均来自第三方公开数据源，内容的合法性由对应数据源负责。用户应自行确保使用行为符合当地法律法规。
