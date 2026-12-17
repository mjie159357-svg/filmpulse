import type { SourceConfig } from './types';

/**
 * 内置预置点播源。
 *
 * 说明：
 * - 本仓库不内置、不提供任何点播源地址，首次打开为空；
 * - 数据源由使用者自行在「设置 → 源管理」中添加，或导入自己有合法授权的订阅；
 * - 如部署者需要统一预置，请使用环境变量 DEFAULT_SOURCES（见 .env.example）。
 */
export const DEFAULT_SOURCES: SourceConfig[] = [];
