export const contactFormUrl = 'https://forms.gle/5KLSAY1KkvAXQ5wi8';
export const contactEmail = 'work.shaba.dev@gmail.com';
export const mainAction = '開発を相談する';

export const products = [
  {
    name: 'BrainDump（ベータ版）',
    description: '思いついたまま書いた文章を、AIが整った文章に書き直すエディタです。結果はMarkdownでコピーできます。',
    url: 'https://braindump.shaba.dev',
    action: 'BrainDumpを試す',
    image: '/images/products/braindump.jpg',
    alt: '左の入力欄に書いた文章を、右の欄でAIが見出し付きの文章に書き直したBrainDumpの画面',
  },
  {
    name: 'ほんやさん',
    description: '本屋の棚の前を歩くように、背表紙を眺めて本を探せるWebサイトです。',
    url: 'https://honnyasan.shaba.dev',
    action: 'ほんやさんを見る',
    image: '/images/products/honnyasan.jpg',
    alt: '本の背表紙と表紙が木の棚に並ぶ、ほんやさんの画面',
  },
  {
    name: 'Grokの気持ち',
    description: 'Grokになりきって投稿の真偽を判定するクイズです。指定の口調で答えると、Geminiが採点します。',
    url: 'https://in-grok-mind.shaba.dev',
    action: 'Grokの気持ちを試す',
    image: '/images/products/in-grok-mind.jpg',
    alt: '投稿への返信欄にGrokとして回答を書き込む、Grokの気持ちの画面',
  },
];

export const plugins = [
  {
    name: 'vibing.nvim',
    description: 'NeovimのバッファでClaudeやCodexと会話し、編集まで任せるプラグインです。',
    url: 'https://github.com/shabaraba/vibing.nvim',
    image: null,
    alt: '',
  },
  {
    name: 'pile.nvim',
    description: '開いているバッファを縦に並べ、編集と同じキー操作で並べ替えます。',
    url: 'https://github.com/shabaraba/pile.nvim',
    image: '/images/products/pile-nvim.jpg',
    alt: '左のサイドバーにバッファの一覧を表示したpile.nvimの画面',
  },
  {
    name: 'yozakura.nvim',
    description: '夜桜をもとに、目の負担と読みやすさに配慮して作った配色テーマです。',
    url: 'https://github.com/shabaraba/yozakura.nvim',
    image: '/images/products/yozakura-nvim.jpg',
    alt: 'yozakura.nvimの配色でLuaのコードを表示した画面',
  },
];

export const services = [
  { name: 'Webアプリの開発', description: '画面からサーバー側まで作ります。' },
  { name: '開発ツールの作成', description: 'CLI、SDK、エディタの拡張、MCPサーバー。' },
  { name: '業務の自動化', description: '手作業の工程をスクリプトに置き換えます。' },
  { name: '設計とリファクタリングの相談', description: '大きくなったコードの整理を手伝います。' },
];

export const technologies = [
  { name: 'TypeScript', icon: 'typescript-icon' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextjs-icon' },
  { name: 'Java', icon: 'java' },
  { name: 'Spring', icon: 'spring-icon' },
  { name: 'PHP', icon: 'php' },
  { name: 'Lua', icon: 'lua' },
  { name: 'Neovim', icon: 'neovim' },
];

export const career = [
  { field: '工作機械', work: 'ソフトウェアの設計とテスト' },
  { field: '産業用ロボット', work: 'ソフトウェアの評価と、評価工程の自動化' },
  { field: 'POSシステム', work: '管理画面の開発とリファクタリング' },
  { field: '業務アプリの基盤', work: '機能の開発と、SDK・CLIツールの開発' },
];
