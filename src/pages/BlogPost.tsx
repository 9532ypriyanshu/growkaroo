import { Link, useParams } from "react-router-dom";
import { BlogCard } from "../components/BlogCard";
import { CtaBand, HeadingText } from "../components/Bits";
import { POSTS, getPost } from "../data/posts";
import { BRAND } from "../data/site";
import { Seo } from "../components/Seo";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const p = getPost(slug);
  if (!p) return <NotFound />;

  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  const cover = `/blog/${p.slug}.webp`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    image: `${BRAND.site}${cover}`,
    author: { "@type": "Organization", name: BRAND.name },
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      logo: { "@type": "ImageObject", url: `${BRAND.site}/grow.png` },
    },
    mainEntityOfPage: `${BRAND.site}/blog/${p.slug}`,
  };

  return (
    <>
      <Seo
        title={`${p.title} | ${BRAND.name} Blog`}
        description={p.excerpt}
        keywords={`${p.category}, ${p.title}, Grow Karoo blog, digital marketing UP, Lucknow, Raebareli, Kanpur, Prayagraj`}
        type="article"
        image={`${BRAND.site}${cover}`}
        jsonLd={articleJsonLd}
      />
      <section className="blog-post-head">
        <div className="blog-post-intro">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ash">
            <Link to="/" className="hover:text-bone">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-bone">Blog</Link>
            <span>/</span>
            <Link to={`/blog?topic=${p.category}`} className="text-brand-300 hover:text-bone">{p.category}</Link>
          </nav>
          <h1><HeadingText>{p.title}</HeadingText></h1>
          <p>{p.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-ash sm:text-sm">
            <span className="text-bone">By {p.author}</span>
            <span>{p.read}</span>
            <span>{p.date}</span>
          </div>
        </div>
        <img src={cover} width="1024" height="508" alt="" />
      </section>

      <article className="blog-reader">
        <nav aria-label="Questions in this guide" className="blog-questions">
          <p className="eyebrow text-brand-300">Questions in this guide</p>
          <ol>
            {p.sections.map(({ question }, i) => (
              <li key={question}>
                <a href={`#question-${i + 1}`}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{question}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="prose-gk">
          {p.sections.map(({ question, answer }, i) => (
            <section key={question} aria-labelledby={`question-${i + 1}`}>
              <h2 id={`question-${i + 1}`} tabIndex={-1}><HeadingText>{question}</HeadingText></h2>
              <div dangerouslySetInnerHTML={{ __html: answer }} />
            </section>
          ))}
        </div>
      </article>

      <section className="border-t border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <h2 className="section-title"><HeadingText>More guides</HeadingText></h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>

      <CtaBand title="Want this handled for you?" />
    </>
  );
}