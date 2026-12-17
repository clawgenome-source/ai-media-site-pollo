import rss from '@astrojs/rss';
import { SITE_CONFIG, SITE_ARTICLES } from '../config/site.config';

export async function GET(context) {
  return rss({
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    site: context.site || SITE_CONFIG.url,
    items: SITE_ARTICLES.map((article) => ({
      title: article.title,
      link: article.href,
      pubDate: new Date(article.publishDate),
      description: article.excerpt,
      categories: [article.category, ...article.tags],
    })),
    customData: `<language>${SITE_CONFIG.lang}</language>`,
  });
}
