import type { ComponentType } from "react";

interface ArticleMeta {
  title: string;
  seoTitle?: string;
  description: string;
  author: string;
  authorPath: string;
  published: string;
  modified?: string;
  category: string;
  cover: string;
  coverSrcSet?: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  socialImage: string;
  related?: string[];
}

interface ArticleModule {
  default: ComponentType;
  metadata: ArticleMeta;
}

const modules = import.meta.glob<ArticleModule>("./published/*.mdx", { eager: true });

export const articles = Object.entries(modules).map(([file, article]) => {
  const slug = file.slice("./published/".length, -".mdx".length);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Invalid article slug: ${slug}`);
  const { metadata } = article;
  const required = ["title", "description", "author", "authorPath", "published", "category", "cover", "coverAlt", "socialImage"] as const;
  if (!metadata || required.some((key) => !metadata[key]?.trim())) {
    throw new Error(`Missing article metadata: ${slug}`);
  }
  if (![metadata.coverWidth, metadata.coverHeight].every((value) => Number.isInteger(value) && value > 0)) {
    throw new Error(`Invalid article cover dimensions: ${slug}`);
  }
  if (!validDate(metadata.published) || (metadata.modified && (!validDate(metadata.modified) || metadata.modified < metadata.published))) {
    throw new Error(`Invalid publication or modification date: ${slug}`);
  }
  return { ...metadata, slug, path: `/blog/${slug}`, Content: article.default };
}).sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value);
}

export type Article = (typeof articles)[number];

const dateFormat = new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function articleDate(date: string) {
  return dateFormat.format(new Date(date));
}

export function relatedArticles(article: Article) {
  const related = article.related ?? articles.filter((item) => item.category === article.category).map((item) => item.slug);
  return articles.filter((item) => item.slug !== article.slug && related.includes(item.slug)).slice(0, 3);
}
