import React from 'react';
import type { Metadata, Viewport } from 'next';
import { GoogleAnalytics } from '../../components/GoogleAnalytics';
import { KitScripts } from '../../components/business/KitScripts';

const title = 'ShabaDev：自社アプリと開発ツールを作る個人事業';
const description = 'NeovimプラグインとWebアプリを自社で開発・公開している個人事業ShabaDevのサイトです。開発のご相談を受け付けています。';

export const metadata: Metadata = {
  metadataBase: new URL('https://shaba.dev'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'ja_JP', url: '/', siteName: 'ShabaDev', title, description, images: '/share.jpg' },
  twitter: { card: 'summary_large_image', site: '@shaba_dev', title, description },
  icons: { icon: '/favicon3.ico' },
  other: {
    'google-adsense-account': 'ca-pub-1981741527756003',
    'site-kind': 'software',
    'page-type': 'software',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#e2e2e2',
};

const stylesheets = [
  'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&family=Zen+Kaku+Gothic+New:wght@400;500&display=swap',
  '/assets/system.css',
  '/assets/ui/cards.css',
  '/assets/motion/motion.css',
  '/assets/layout/layout.css',
  '/assets/icons/icon.css',
  '/assets/ui/base.css',
  '/assets/site.css',
];

const beforePaint = `var h=document.documentElement;h.classList.add('m-enter','mo-js');setTimeout(function(){h.classList.add('m-enter-done')},700);setTimeout(function(){h.classList.add('mo-safe')},2500)`;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" data-type="software" data-radius="soft" data-buttons="arrow" data-ground="sand" data-motion="" suppressHydrationWarning>
      <head>
        {stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1981741527756003" crossOrigin="anonymous" />
      </head>
      <body>
        <GoogleAnalytics />
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
