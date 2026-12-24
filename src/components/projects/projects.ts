export type ProjectMedia =
  | { type: 'image'; src: string }
  | { type: 'video'; src: string; poster: string };

export interface FeaturedProjectData {
  title: string;
  kind: string;
  description: string;
  url: string;
  linkLabel: string;
  media: ProjectMedia;
}

export interface ArchivedProject {
  title: string;
  url: string;
}

export const featuredProjects: FeaturedProjectData[] = [
  {
    title: 'Oma',
    kind: 'macOS APP / RUST',
    description: 'Web とローカルのファイルを、同じ作業空間で扱うブラウザ。縦タブとスペースで整理します。',
    url: 'https://github.com/shabaraba/oma-releases/releases',
    linkLabel: 'ダウンロード',
    media: { type: 'image', src: '/images/projects/oma.jpg' },
  },
  {
    title: 'rixxio',
    kind: 'iPhone / iPad APP（開発中）',
    description: 'クロスステッチの図案 PDF を読み込み、刺した場所を記録するアプリ。',
    url: 'https://stitchmap-lp.work-shabaraba.workers.dev/ja/',
    linkLabel: '紹介ページを見る',
    media: { type: 'image', src: '/images/projects/rixxio.webp' },
  },
  {
    title: 'stitch-now',
    kind: 'WEB SERVICE',
    description: '写真を、DMC の糸番号つきクロスステッチ図案に変換します。',
    url: 'https://stitch-now.shaba.dev',
    linkLabel: '使ってみる',
    media: { type: 'image', src: '/images/projects/stitch-now.jpg' },
  },
  {
    title: 'vibing.nvim',
    kind: 'NEOVIM PLUGIN / LUA',
    description: 'Claude や Codex などの AI を、Neovim のバッファとして使うプラグイン。',
    url: 'https://github.com/shabaraba/vibing.nvim',
    linkLabel: 'GitHub',
    media: {
      type: 'video',
      src: '/images/projects/vibing.mp4',
      poster: '/images/projects/vibing-poster.jpg',
    },
  },
];

export const archivedProjects: ArchivedProject[] = [
  { title: 'BrainDump', url: 'https://braindump.shaba.dev' },
  { title: 'ほんやさん', url: 'https://honnyasan.shaba.dev' },
  { title: 'Grokの気持ち', url: 'https://in-grok-mind.shaba.dev' },
  { title: 'Realtime QR Generator', url: 'https://from-garage.github.io/realtime-qr-generator' },
  { title: 'DevTools MCP', url: 'https://github.com/shabaraba/devtools-mcp' },
  { title: 'yozakura.nvim', url: 'https://github.com/shabaraba/yozakura.nvim' },
  { title: 'pile.nvim', url: 'https://github.com/shabaraba/pile.nvim' },
];
