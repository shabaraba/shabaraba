import { Metadata } from 'next';
import { ArticleServiceFactory } from '../../../../../core/factories/ArticleServiceFactory';
import { CommonDataService } from '../../../../../services/CommonDataService';
import ArticlePageClient from '../../../../../components/ArticlePageClient';
import { extractBookmarkUrls } from '../../../../../lib/markdown/extract-urls';
import { getOGPBatch } from '../../../../../lib/markdown/ogp-cache';
import { NOINDEX_SLUGS } from '../../../../../lib/noindex-slugs';

// 静的パスを生成（App Routerでは generateStaticParams）
export async function generateStaticParams() {
  try {
    console.log('[generateStaticParams] ARTICLE_SOURCE:', process.env.ARTICLE_SOURCE);
    const postHeadService = ArticleServiceFactory.createArticleHeadService();
    const pathParams = await postHeadService.getPathParams();
    console.log('[generateStaticParams] Generated paths:', JSON.stringify(pathParams, null, 2));

    // App Routerの形式に変換: [{params: {id: "slug"}}] -> [{id: "slug"}]
    return pathParams.map((item: any) => ({
      id: item.params.id,
    }));
  } catch (error) {
    console.error('Error generating static paths:', error);
    return [];
  }
}

// メタデータ生成
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const articleService = ArticleServiceFactory.createArticleService();
    const article = await articleService.getArticleBySlug(id);

    // OG画像のURLを生成（絶対URLが必要）
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shaba.dev';
    const ogImageUrl = `${siteUrl}/og-images/${id}.png`;
    const description = article.excerpt || (article as any).summary || 'Blog article';

    return {
      title: article.title || 'Article',
      description,
      alternates: {
        canonical: `/blog/posts/${id}`,
      },
      robots: NOINDEX_SLUGS.has(id) ? { index: false, follow: true } : undefined,
      openGraph: {
        title: article.title,
        description,
        type: 'article',
        images: [
          {
            url: ogImageUrl,
            width: 1200,
            height: 630,
            alt: article.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
        description,
        images: [ogImageUrl],
      },
    };
  } catch (error) {
    return {
      title: 'Article Not Found',
    };
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  try {
    const articleService = ArticleServiceFactory.createArticleService();
    const article = await articleService.getArticleBySlug(id);

    // サイドバーデータを取得
    const sidebarData = await CommonDataService.getSidebarData();

    // Markdown記事の場合、OGPデータを取得
    let ogpData: Map<string, any> | undefined;
    if (typeof article.content === 'string') {
      const urls = extractBookmarkUrls(article.content);
      if (urls.length > 0) {
        ogpData = await getOGPBatch(urls);
      }
    }

    return <ArticlePageClient article={article} sidebarData={sidebarData} ogpData={ogpData} />;
  } catch (error) {
    console.error(`Error fetching article with slug "${id}":`, error);
    // notFound()を呼び出してNext.jsの404ページを表示
    throw new Error('Article not found');
  }
}
