'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/client-api';
import { useAppStore } from '@/lib/store';
import { SmartImage } from './smart-image';
import { cn } from '@/lib/utils';

/**
 * 首页「热门速览」横向海报条：
 * 拉取豆瓣电影周榜 + 百度热播剧，合并去重后横向滚动；封面带缓慢缩放的动态感，
 * 左侧序号、右上评分，点击直接发起搜索。接口失败或为空时整块不渲染。
 */
const MOVIE_LIST = 'douban_movie_weekly';
const TV_LIST = 'baidu_teleplay';
const MAX_ITEMS = 14;

export function FeaturedStrip({ onPick }: { onPick: (title: string) => void }) {
  const imageProxyMode = useAppStore((s) => s.imageProxyMode);
  const customImageProxy = useAppStore((s) => s.customImageProxy);

  const movies = useQuery({
    queryKey: ['featured-hot', MOVIE_LIST],
    queryFn: ({ signal }) => api.hotList(MOVIE_LIST, signal),
    retry: false,
  });
  const tvs = useQuery({
    queryKey: ['featured-hot', TV_LIST],
    queryFn: ({ signal }) => api.hotList(TV_LIST, signal),
    retry: false,
  });

  const items = (() => {
    const seen = new Set<string>();
    const merged = [...(movies.data?.items ?? []), ...(tvs.data?.items ?? [])];
    return merged
      .filter((it) => {
        const key = it.title.trim();
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, MAX_ITEMS);
  })();

  if (items.length === 0) return null;

  return (
    <section aria-label="热门速览" className="mt-8">
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <h2 className="section-title">热门速览</h2>
          <p className="mt-0.5 text-xs text-faint">当下热播高分影片与剧集，点击封面即可搜索播放</p>
        </div>
      </div>

      <div className="relative">
        {/* 两侧渐隐，提示可横向滑动 */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-page to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-page to-transparent" />

        <div className="scrollbar-thin -mx-4 px-4 overflow-x-auto pb-2">
          <div className="flex gap-3.5 w-max">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onPick(item.title)}
                className="group w-28 sm:w-32 shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-xl"
                aria-label={`搜索《${item.title}》`}
              >
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-chip border border-line transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:border-accent/40">
                  {item.cover ? (
                    <SmartImage
                      url={item.cover}
                      mode={imageProxyMode}
                      customProxy={customImageProxy}
                      alt={item.title}
                      className="animate-kenburns absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-faint">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M7 4v16m10-16v16M3 6a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6zm4 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6zm8 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6zm4 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6z"
                        />
                      </svg>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

                  {/* 序号 */}
                  <span className="absolute left-1.5 top-1.5 text-sm font-bold text-white/90 drop-shadow">
                    {idx + 1}
                  </span>
                  {item.rating && (
                    <span className={cn('absolute top-1.5 right-1.5 tag bg-black/70 text-rating font-medium')}>
                      ★ {item.rating}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 text-xs font-medium text-content truncate" title={item.title}>
                  {item.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
