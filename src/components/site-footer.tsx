'use client';

import { useAuth } from '@/components/auth';

/** 全站统一页脚：产品名 + 版本号 + 开源协议 */
export function SiteFooter() {
  const { version } = useAuth();
  return (
    <footer className="border-t border-line py-5">
      <p className="text-center text-xs text-muted">
        影脉 FilmPulse{version ? ` v${version}` : ''}
      </p>
      <p className="mt-1.5 text-center text-[11px] text-faint">
        以 GNU AGPL-3.0-or-later 协议开源 · 协议文本见仓库 LICENSE · 版权与致谢见 NOTICE
      </p>
    </footer>
  );
}