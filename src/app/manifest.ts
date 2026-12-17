import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '影脉 FilmPulse - 免费影视聚合搜索',
    short_name: '影脉',
    description: '免费影视聚合搜索与在线观看平台',
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0f13',
    theme_color: '#0d0f13',
    icons: [
      {
        src: '/icons/logo.svg',
        sizes: '192x192',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icons/logo.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
