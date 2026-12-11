import { PageHero } from "@/components/HeroBackdrop";
import { Intro, TextLink, Trail } from "@/components/Marketing";
import { articleDate, articles, relatedArticles, type Article } from "@/content/articles";

function ArticleDetails({ article }: { article: Article }) {
  return <p className="article-byline"><a href={article.authorPath}>{article.author}</a><span aria-hidden="true"> · </span><time dateTime={article.published}>{articleDate(article.published)}</time></p>;
}

export function BlogPage() {
  return <>
    <Intro title="The Black Carapace blog" summary="Product updates and practical reading on personal safety, estate security and patrol verification in Nigeria." />
    <section className="site-light surface-light">
      <div className="site-wrap site-section blog-feed">
        <h2>Latest articles</h2>
        {articles.map((article) => <article key={article.slug} className="site-split blog-preview">
          <img src={article.cover} srcSet={article.coverSrcSet} sizes="(max-width: 620px) 90vw, 550px"
            alt={article.coverAlt} width={article.coverWidth} height={article.coverHeight} loading="lazy" decoding="async" />
          <div>
            <p className="site-label">{article.category}</p>
            <h3><a href={article.path}>{article.title}</a></h3>
            <ArticleDetails article={article} />
            <p>{article.description}</p>
            <TextLink href={article.path}>Read article</TextLink>
          </div>
        </article>)}
      </div>
    </section>
  </>;
}

export function ArticlePage({ article }: { article: Article }) {
  const related = relatedArticles(article);
  return <article>
    <PageHero><div className="site-wrap article-intro">
      <Trail parent={{ path: "/blog", label: "Blog" }} current={article.category} />
      <h1>{article.title}</h1>
      <p className="site-lead">{article.description}</p>
      <ArticleDetails article={article} />
      {article.modified && <p className="article-byline">Updated <time dateTime={article.modified}>{articleDate(article.modified)}</time></p>}
    </div></PageHero>
    <div className="site-light surface-light">
      <div className="site-wrap site-section site-prose article-prose">
        <img src={article.cover} srcSet={article.coverSrcSet} sizes="(max-width: 760px) 90vw, 720px"
          alt={article.coverAlt} width={article.coverWidth} height={article.coverHeight} loading="eager" fetchPriority="high" decoding="async" />
        <article.Content />
        {related.length > 0 && <aside aria-labelledby="related-title"><h2 id="related-title">Related articles</h2><ul>{related.map((item) => <li key={item.slug}><a href={item.path}>{item.title}</a></li>)}</ul></aside>}
        <TextLink href="/blog">All articles</TextLink>
      </div>
    </div>
  </article>;
}
