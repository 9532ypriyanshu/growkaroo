import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { CtaBand } from "../components/Bits";
import { POSTS, getPost } from "../data/posts";
import { BRAND } from "../data/site";
import { Seo } from "../components/Seo";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const p = getPost(slug);
  if (!p) return <NotFound />;

  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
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
        jsonLd={articleJsonLd}
      />
      <section className="relative overflow-hidden border-b border-white/10 pt-32 pb-14 sm:pt-40 sm:pb-20">
        <div className="grain absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-8">
          <nav className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-dust">
            <Link to="/" className="hover:text-bone">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-bone">Blog</Link>
            <span>/</span>
            <span className="text-bone">{p.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-300">{p.category}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-dust">{p.read}</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-dust">{p.date}</span>
          </div>

          <h1 className="hero-title mt-6 text-[clamp(2.1rem,5.6vw,4.4rem)]">{p.title}</h1>
          <p className="mt-6 text-base leading-8 text-ash sm:text-lg">{p.excerpt}</p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-dust">By {p.author}</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <div className="prose-gk" dangerouslySetInnerHTML={{ __html: p.content }} />
        </Reveal>
      </article>

      <section className="border-t border-white/10 bg-coal py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <h2 className="section-title text-3xl sm:text-4xl">More guides</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/blog/${o.slug}`} className="group card-xl flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-white/25">
                <span className="rounded-full border border-white/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-brand-300 w-fit">{o.category}</span>
                <h3 className="display mt-5 text-xl font-black leading-tight tracking-[-0.03em] text-bone">{o.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-ash">{o.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-300">
                  Read <Icon name="arrow-up-right" className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want this handled for you?" />
    </>
  );
}