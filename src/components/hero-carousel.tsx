'use client';

import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/client-api';
import { useAppStore } from '@/lib/store';
import type { DoubanItem } from '@/lib/types';
import type { HotListId } from '@/lib/douban-weekly';
import { SmartImage } from './smart-image';
import { Icon } from './icon';
import { cn } from '@/lib/utils';

/**
 * 首页搜索框上方的热榜大轮播。
 * 数据来自豆瓣电影/华语剧周榜和百度热播剧；接口只提供竖版海报，
 * 因此用同一张海报做虚化宽幅背景，右侧保留清晰海报，形成长视频站点的 Hero 区。
 */

interface HeroItem extends DoubanItem {
  sourceLabel: string;
  rank: number;
}

const ROTATE_MS = 6500;

const SOURCE_GROUPS: Array<{ id: HotListId; label: string; limit: number }> = [
  { id: 'douban_movie_weekly', label: '豆瓣电影周榜', limit: 4 },
  { id: 'douban_tv_chinese', label: '华语热播剧集', limit: 3 },
  { id: 'baidu_teleplay', label: '百度热播剧榜', limit: 3 },
];

export function HeroCarousel({ onPick }: { onPick: (title: string) => void }) {
  const imageProxyMode = useAppStore((s) => s.imageProxyMode);
  const customImageProxy = useAppStore((s) => s.customImageProxy);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const heroQuery = useQuery({
    queryKey: ['home-hero-hot'],
    queryFn: async ({ signal }) => {
      const results = await Promise.allSettled(
        SOURCE_GROUPS.map((group) => api.hotList(group.id, signal))
      );

      const seen = new Set<string>();
      const merged: HeroItem[] = [];

      results.forEach((result, groupIndex) => {
        if (result.status !== 'fulfilled') return;
        const group = SOURCE_GROUPS[groupIndex];

        result.value.items.slice(0, group.limit).forEach((item, index) => {
          const title = item.title.trim();
          if (!title || seen.has(title)) return;
          seen.add(title);
          merged.push({
            ...item,
            title,
            sourceLabel: group.label,
            rank: index + 1,
          });
        });
      });

      return merged.slice(0, 8);
    },
    staleTime: 60 * 60 * 1000,
    retry: false,
  });

  const items = useMemo(() => heroQuery.data ?? [], [heroQuery.data]);
  const current = items[active];

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!media) return;
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (active >= items.length && items.length > 0) setActive(0);
  }, [active, items.length]);

  useEffect(() => {
    if (paused || reducedMotion || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % items.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [active, items.length, paused, reducedMotion]);

  if (heroQuery.isLoading) {
    return (
      <section
        aria-label="热门推荐加载中"
        className="mt-6 mb-7 h-[440px] animate-pulse overflow-hidden rounded-[28px] border border-line bg-chip sm:h-[430px]"
      />
    );
  }

  if (!current || items.length === 0) {
    return <HeroFallback />;
  }

  const goPrev = () => setActive((index) => (index - 1 + items.length) % items.length);
  const goNext = () => setActive((index) => (index + 1) % items.length);

  return (
    <section
      aria-label="热门影视推荐"
      className="relative mt-6 mb-7 h-[470px] overflow-hidden rounded-[28px] border border-white/10 bg-[#061724] shadow-[0_24px_70px_-38px_rgba(0,0,0,0.85)] sm:h-[430px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* 背景层：同海报放大虚化，避免竖版海报两侧出现死黑 */}
      {items.map((item, index) => {
        const isActive = index === active;
        return (
          <div
            key={`bg-${item.id}`}
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-1000 ease-out"
            style={{ opacity: isActive ? 1 : 0 }}
          >
            <SmartImage
              url={item.cover}
              mode={imageProxyMode}
              customProxy={customImageProxy}
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
              className={cn(
                'h-full w-full scale-105 object-cover brightness-[0.52] saturate-[1.15] blur-xl',
                isActive && !reducedMotion && 'animate-kenburns'
              )}
            />
          </div>
        );
      })}

      {/* 电影感压暗和色彩统一 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,14,24,0.88)_0%,rgba(3,14,24,0.58)_42%,rgba(3,14,24,0.16)_72%,rgba(3,14,24,0.34)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,14,24,0.18)_0%,transparent_38%,rgba(3,14,24,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#23ade5]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-[28rem] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative z-10 grid h-full grid-cols-1 items-center gap-6 px-7 pb-16 pt-9 sm:px-12 md:grid-cols-[minmax(0,1fr)_210px] md:pb-12 md:pt-10 lg:grid-cols-[minmax(0,1fr)_236px]">
        <div key={`copy-${current.id}`} className="min-w-0 animate-slide-up">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-white shadow-lg shadow-accent/25">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              热榜精选
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] text-white/80 backdrop-blur-md">
              {current.sourceLabel} · TOP {current.rank}
            </span>
          </div>

          <h2
            className="max-w-2xl truncate text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ textShadow: '0 8px 34px rgba(0,0,0,0.55)' }}
            title={current.title}
          >
            {current.title}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/80">
            {current.rating && (
              <span className="inline-flex items-center gap-1 font-semibold text-[#ffc857]">
                <span aria-hidden="true">★</span>
                {current.rating} 分
              </span>
            )}
            <span>{current.isTv ? '热门剧集' : '热门电影'}</span>
            <span className="hidden h-1 w-1 rounded-full bg-white/35 sm:inline-block" />
            <span className="hidden sm:inline">多源聚合 · 搜索后可选播放源</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-white/70">
            <span className="rounded-md border border-white/15 bg-white/10 px-2 py-1">近期热播</span>
            <span className="rounded-md border border-white/15 bg-white/10 px-2 py-1">海报来自公开榜单</span>
            <span className="rounded-md border border-white/15 bg-white/10 px-2 py-1">点击直接查找片源</span>
          </div>

          <button
            type="button"
            onClick={() => onPick(current.title)}
            className="group mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-white shadow-xl shadow-accent/25 transition hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 active:brightness-90"
            aria-label={`搜索并播放《${current.title}》`}
          >
            <Icon name="search" className="h-4 w-4" />
            立即搜索播放
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
        </div>

        {/* 右侧清晰海报：移动端隐藏，避免挤压标题 */}
        <div className="hidden items-center justify-end md:flex">
          <div
            key={`poster-${current.id}`}
            className="relative aspect-[2/3] w-44 animate-slide-up overflow-hidden rounded-2xl shadow-[0_28px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/20 lg:w-52"
          >
            <SmartImage
              url={current.cover}
              mode={imageProxyMode}
              customProxy={customImageProxy}
              alt={`《${current.title}》海报`}
              loading="eager"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/10" />
            {current.rating && (
              <span className="absolute right-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-1 text-xs font-bold text-[#ffc857] backdrop-blur-md">
                ★ {current.rating}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 分页点 */}
      {items.length > 1 && (
        <div className="absolute bottom-5 left-7 z-20 flex items-center gap-2 sm:left-12">
          {items.map((item, index) => (
            <button
              key={`dot-${item.id}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`切换到第 ${index + 1} 部：${item.title}`}
              aria-current={index === active}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70',
                index === active ? 'w-7 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
              )}
            />
          ))}
        </div>
      )}

      {/* 左右切换 */}
      {items.length > 1 && (
        <div className="absolute bottom-4 right-7 z-20 hidden gap-2 sm:flex lg:right-12">
          <button
            type="button"
            onClick={goPrev}
            aria-label="上一部"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/30 text-white/80 backdrop-blur-md transition hover:bg-black/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="下一部"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/30 text-white/80 backdrop-blur-md transition hover:bg-black/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}

function HeroFallback() {
  return (
    <section className="relative mt-6 mb-7 overflow-hidden rounded-[28px] border border-line bg-surface/60 px-5 py-12 text-center sm:px-12 sm:py-14">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-56 w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(35,173,229,0.18),transparent)]" />
        <div className="absolute bottom-0 right-0 h-32 w-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(201,43,37,0.10),transparent)]" />
      </div>
      <div className="relative flex flex-col items-center">
        <span className="chip mb-4 bg-accent/10 text-accent">多源聚合 · 免费观看 · 无需注册</span>
        <h1 className="brand-gradient text-4xl font-bold tracking-tight sm:text-5xl">影脉 FilmPulse</h1>
        <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
          海量影视一站聚合，多源对比，任选清晰源播放
        </p>
      </div>
    </section>
  );
}
