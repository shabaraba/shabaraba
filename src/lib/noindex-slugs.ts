// 他媒体へ移行済みで全文アーカイブが残っている記事。
// 重複コンテンツ評価を避けるため noindex にし、sitemap からも除外する。
export const NOINDEX_SLUGS = new Set([
  'claude-with-npm-run-dev',
  'library-icu4c-not-found',
  'create-association-analysis-api',
]);
