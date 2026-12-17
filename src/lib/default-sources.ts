import type { SourceConfig } from './types';

/**
 * 内置预置点播源（Apple CMS 公开采集接口）。
 *
 * 说明：
 * - 这些是第三方公开接口，本项目不存储、不制作任何视频内容，内容合法性由对应数据源负责；
 * - 预置源首次进入站点时自动出现在源列表并默认勾选，用户可在「设置 → 源管理」中取消勾选或删除；
 * - 接口可用性随第三方站点变化，若某源长期超时，可在源管理中关闭，或替换为其他公开采集站。
 *
 * 以下地址在本机实测可返回片单（列表接口 HTTP 200）。
 */
export const DEFAULT_SOURCES: SourceConfig[] = [
  {
    key: 'builtin_ffzy',
    name: '非凡资源',
    url: 'https://ffzy5.tv/api.php/provide/vod',
  },
  {
    key: 'builtin_hhzzy',
    name: '豪华资源',
    url: 'http://haohuazy.com/api.php/provide/vod',
  },
  {
    key: 'builtin_jszy',
    name: '极速资源',
    url: 'http://www.jisuzy.com/api.php/provide/vod',
  },
  {
    key: 'builtin_jyzy',
    name: '金鹰资源',
    url: 'http://jinyingzy.com/api.php/provide/vod',
  },
  {
    key: 'builtin_360zy',
    name: '360资源',
    url: 'http://360zy.com/api.php/provide/vod',
  },
  {
    key: 'builtin_jszyapi',
    name: '极速API',
    url: 'https://jszyapi.com/api.php/provide/vod',
  },
];
