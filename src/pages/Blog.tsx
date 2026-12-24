import { useSearchParams } from "react-router-dom";
import { BlogCard, BlogHeading } from "../components/BlogCard";
import { CtaBand } from "../components/Bits";
import { POSTS } from "../data/posts";

const topics = new Set(["All", ...POSTS.map((p) => p.category), ...POSTS.flatMap((p) => p.topics)]);
const filters = Array.from(topics, (name) => ({
  name,
  posts: POSTS.filter((p) => name === "All" || p.category === name || p.topics.includes(name)),
}));

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const current = filters.find((f) => f.name === params.get("topic")) ?? filters[0];
  const featured = current.posts.find((p) => current.name === "All"
    ? p.slug === "landing-page-vs-website"
    : p.category === current.name) ?? current.posts[0];
  const others = current.posts.filter((p) => p !== featured);

  return (
    <>
      <div className="blog-index">
        <BlogHeading />
        <div className="blog-filters" role="group" aria-label="Filter articles by topic">
          {filters.map(({ name, posts }) => (
            <button
              key={name}
              aria-pressed={current.name === name}
              aria-controls="blog-articles"
              onClick={() => setParams(name === "All" ? {} : { topic: name })}
            >
              {name} <span>{posts.length}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{current.name}: {current.posts.length} {current.posts.length === 1 ? "article" : "articles"}</p>
        <section key={current.name} className="blog-results" id="blog-articles" aria-label="Articles">
          <BlogCard post={featured} heading="h2" featured />
          {others.length > 0 && (
            <div className="blog-grid">
              {others.map((post) => <BlogCard key={post.slug} post={post} heading="h2" />)}
            </div>
          )}
        </section>
      </div>

      <CtaBand title="Have a question these guides do not answer?" sub="Message us on WhatsApp — we answer practical questions without pushing a package." />
    </>
  );
}
