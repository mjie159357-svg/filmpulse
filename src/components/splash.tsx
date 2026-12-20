'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * 影脉开场页：
 * 使用可商用实拍海浪与鱼群视频，不使用静态鱼图平移或手绘卡通鱼。
 * 海面段缓慢进入，随后真实鱼群画面交叉淡入，约 7 秒后淡出到大厅。
 * 每个浏览器会话只播放一次。
 */

const SESSION_KEY = 'filmpulse-splash-shown-v5';

const SURFACE_TO = 2800;
const UNDERWATER_TEXT_TO = 3900;
const LEAVE_TO = 6300;
const DONE_TO = 7100;

type Phase = 'surface' | 'descend' | 'underwater' | 'leaving' | 'done';

export function SplashScreen() {
  const [phase, setPhase] = useState<Phase>('surface');
  const surfaceRef = useRef<HTMLVideoElement | null>(null);
  const fishRef = useRef<HTMLVideoElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const finishNow = useCallback(() => {
    clearTimers();
    setPhase('leaving');
    const doneTimer = window.setTimeout(() => setPhase('done'), 650);
    timersRef.current.push(doneTimer);
  }, [clearTimers]);

  useEffect(() => {
    const forceReplay =
      typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('intro');

    if (!forceReplay && typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SESSION_KEY)) {
      setPhase('done');
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* 隐私模式下忽略 */
    }

    timersRef.current = [
      window.setTimeout(() => setPhase('descend'), SURFACE_TO),
      window.setTimeout(() => setPhase('underwater'), UNDERWATER_TEXT_TO),
      window.setTimeout(() => setPhase('leaving'), LEAVE_TO),
      window.setTimeout(() => setPhase('done'), DONE_TO),
    ];

    return clearTimers;
  }, [clearTimers]);

  useEffect(() => {
    const surface = surfaceRef.current;
    const fish = fishRef.current;

    if (surface) {
      surface.playbackRate = 0.86;
      surface.currentTime = 0.8;
      void surface.play().catch(() => undefined);
    }

    if (fish) {
      fish.playbackRate = 0.92;
    }
  }, []);

  useEffect(() => {
    const fish = fishRef.current;
    const surface = surfaceRef.current;

    if (phase === 'descend' && fish) {
      fish.currentTime = 0;
      void fish.play().catch(() => undefined);
    }

    if ((phase === 'underwater' || phase === 'leaving' || phase === 'done') && surface) {
      surface.pause();
    }

    if (phase === 'leaving' && fish) {
      fish.pause();
    }
  }, [phase]);

  if (phase === 'done') return null;

  const showUnderwater = phase === 'descend' || phase === 'underwater' || phase === 'leaving';
  const showUnderwaterText = phase === 'underwater' || phase === 'leaving';
  const leaving = phase === 'leaving';

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden bg-[#031521] transition-opacity duration-700 ease-out ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-label="影脉开场动画"
    >
      {/* 第一段：真实海面波浪 */}
      <video
        ref={surfaceRef}
        className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1100ms] ease-in-out"
        style={{ opacity: showUnderwater ? 0 : 1 }}
        src="/splash/videos/open-ocean.mp4"
        muted
        playsInline
        autoPlay
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      />

      {/* 第二段：真实鱼群游动 */}
      <video
        ref={fishRef}
        className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1200ms] ease-in-out"
        style={{ opacity: showUnderwater ? 1 : 0 }}
        src="/splash/videos/fish-school.mp4"
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      />

      {/* 文字可读性遮罩：不承担动画主体，只压暗背景 */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: showUnderwater ? 1 : 0,
          background:
            'linear-gradient(180deg, rgba(3,21,33,0.10) 0%, rgba(3,21,33,0.16) 42%, rgba(3,21,33,0.72) 82%, rgba(3,21,33,0.86) 100%)',
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: showUnderwater ? 0 : 1,
          background:
            'linear-gradient(90deg, rgba(2,15,26,0.72) 0%, rgba(2,15,26,0.34) 42%, rgba(2,15,26,0.04) 72%), linear-gradient(180deg, rgba(2,15,26,0.12) 0%, transparent 42%, rgba(2,15,26,0.34) 100%)',
        }}
      />

      {/* 海面段文案：左对齐 */}
      <div
        className="relative z-10 flex h-full w-full max-w-4xl flex-col justify-center px-8 transition-all duration-700 ease-out sm:px-16"
        style={{
          opacity: showUnderwater ? 0 : 1,
          transform: showUnderwater ? 'translateY(-18px)' : 'translateY(0)',
        }}
      >
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.58em] text-white/85 sm:text-xs">
          Welcome to
        </p>
        <h1
          className="text-6xl font-bold tracking-tight text-white sm:text-8xl"
          style={{ textShadow: '0 8px 38px rgba(0,0,0,0.42)' }}
        >
          影脉
        </h1>
        <p
          className="mt-5 max-w-xl text-sm leading-7 text-white/88 sm:text-lg"
          style={{ textShadow: '0 2px 18px rgba(0,0,0,0.55)' }}
        >
          FilmPulse · 随浪而来，尽享视界
        </p>
      </div>

      {/* 海底段文案：居中，换一种排版 */}
      <div
        className="pointer-events-none absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-end px-6 pb-24 text-center transition-all duration-1000 ease-out sm:pb-28"
        style={{
          opacity: showUnderwaterText ? 1 : 0,
          transform: showUnderwaterText ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.985)',
          textShadow: '0 2px 18px rgba(0,15,28,0.82)',
        }}
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.52em] text-white/82 sm:text-sm">
          Welcome to FilmPulse
        </p>
        <h2
          className="mt-4 text-4xl font-semibold tracking-[0.08em] text-white sm:text-6xl"
          style={{ textShadow: '0 8px 36px rgba(0,20,35,0.72)' }}
        >
          影脉
        </h2>
        <div className="mt-5 h-px w-28 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <p className="mt-4 text-xs tracking-[0.28em] text-white/72 sm:text-sm">
          海量影视 · 多源聚合 · 即点即播
        </p>
      </div>

      <button
        type="button"
        onClick={finishNow}
        className="absolute bottom-6 right-6 z-20 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs text-white/75 backdrop-blur-md transition hover:border-white/40 hover:bg-black/35 hover:text-white"
      >
        跳过开场
      </button>
    </div>
  );
}
