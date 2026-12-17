// サイト全体の設定・ドメイン・法的表記の一元管理
export interface SiteArticle {
  title: string;
  excerpt: string;
  href: string;
  image: string;
  imageAlt: string;
  category: string;
  publishDate: string;
  updateDate: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export const SITE_CONFIG = {
  name: 'AI動画ラボ',
  url: 'https://ai-media-site-pollo.pages.dev',
  description:
    'Pollo AI・Kling AI・Vidu・Runway Gen-2など主要AI動画生成ツールの料金・画質・商用利用・使いやすさを比較・整理する情報メディアです。',
  defaultOgImage: '/og-image.svg',
  locale: 'ja_JP',
  lang: 'ja',
  author: 'AI動画ラボ編集部',
  // 公開前に実際のGoogleフォームURLへ差し替えてください
  contactFormUrl:
    'https://docs.google.com/forms/d/e/REPLACE_WITH_YOUR_GOOGLE_FORM_ID/viewform',
  prDisclosureShort: '【PR】当サイトはアフィリエイト広告を利用しています。',
  prDisclosureFull:
    '当サイトの記事・比較表にはアフィリエイト広告（PR）が含まれています。掲載リンク経由でサービスへお申し込みいただいた場合、運営者に紹介報酬が支払われることがあります。',
  pricingDisclaimer:
    '※ 記載している料金プラン・クレジット仕様・無料枠・商用利用条件・キャンペーン内容等は記事執筆・確認時点の情報であり、予告なく変更される場合があります。ご利用・ご契約の際は、最新情報を必ず各公式サイトおよび利用規約にてご確認ください。',
} as const;

export const SITE_STATIC_PATHS: ReadonlyArray<{ path: string; priority: string; changefreq: string }> = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/articles/', priority: '0.9', changefreq: 'weekly' },
  { path: '/articles/pollo-ai-review/', priority: '0.8', changefreq: 'monthly' },
  { path: '/articles/kling-ai-review/', priority: '0.8', changefreq: 'monthly' },
  { path: '/articles/vidu-ai-review/', priority: '0.8', changefreq: 'monthly' },
  { path: '/articles/runway-gen2-review/', priority: '0.8', changefreq: 'monthly' },
  { path: '/about/', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy/', priority: '0.4', changefreq: 'yearly' },
  { path: '/disclaimer/', priority: '0.4', changefreq: 'yearly' },
  { path: '/contact/', priority: '0.5', changefreq: 'yearly' },
];

export const SITE_ARTICLES: ReadonlyArray<SiteArticle> = [
  {
    title: 'Pollo AI徹底レビュー｜料金プラン・クレジット制・搭載モデルと使い方を解説',
    excerpt:
      '複数モデルを横断利用できるPollo AIを検証。料金体系、クレジット消費、搭載モデル（Kling、Runway、Luma等）、商用利用の可否まで網羅的に解説します。',
    href: '/articles/pollo-ai-review/',
    image: '/og-image.svg',
    imageAlt: 'Pollo AIの画面イメージ',
    category: '徹底レビュー',
    publishDate: '2024-12-10',
    updateDate: '2024-12-10',
    readTime: '12分',
    tags: ['Pollo AI', '料金', 'クレジット制', '商用利用', 'マルチモデル'],
    featured: true,
  },
  {
    title: 'Kling AI徹底レビュー｜高精細・長尺動画生成の実力と料金・商用利用ガイド',
    excerpt:
      '中国Kuaishouが開発したKling AIの実力を検証。1080p高精細、長尺生成、物理演算ベースの自然な動き、キャラクター一貫性の強みを詳しく解説します。',
    href: '/articles/kling-ai-review/',
    image: '/og-image.svg',
    imageAlt: 'Kling AIの生成例イメージ',
    category: '徹底レビュー',
    publishDate: '2024-12-08',
    updateDate: '2024-12-08',
    readTime: '10分',
    tags: ['Kling AI', '高画質', '長尺', '物理演算', 'キャラ一貫性'],
    featured: false,
  },
  {
    title: 'Vidu AI徹底レビュー｜生成スピード・キャラクター一貫性の強みと活用法',
    excerpt:
      '生成スピードの速さで注目されるViduを検証。短時間での動画生成、Reference-to-Videoによるキャラ一貫性、API提供、料金プランの特徴を実例付きで紹介します。',
    href: '/articles/vidu-ai-review/',
    image: '/og-image.svg',
    imageAlt: 'Vidu AIのインターフェースイメージ',
    category: '徹底レビュー',
    publishDate: '2024-12-05',
    updateDate: '2024-12-05',
    readTime: '9分',
    tags: ['Vidu AI', '高速生成', 'キャラ一貫性', 'API', '低価格'],
    featured: false,
  },
  {
    title: 'Runway Gen-2徹底レビュー｜映像クリエイター向け機能・料金と他ツール比較',
    excerpt:
      '映像制作者向け機能が充実したRunway Gen-2 / Gen-3 Alphaを検証。モーションブラシ、インペインティング、カメラコントロール、動画編集統合などを詳細解説します。',
    href: '/articles/runway-gen2-review/',
    image: '/og-image.svg',
    imageAlt: 'Runway Gen-2の編集画面イメージ',
    category: '徹底レビュー',
    publishDate: '2024-12-03',
    updateDate: '2024-12-03',
    readTime: '11分',
    tags: ['Runway Gen-2', 'プロ向け', 'モーションブラシ', '動画編集', 'インペインティング'],
    featured: false,
  },
];
