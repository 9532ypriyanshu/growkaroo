import { Link } from "react-router-dom";
import type { Post } from "../data/posts";
import { HeadingText } from "./Bits";
import { Icon } from "./Icon";
import "../pages/Blog.css";

export function BlogHeading({ preview = false }: { preview?: boolean }) {
  const Title = preview ? "h2" : "h1";
  return (
    <div className="blog-heading">
      <span className="blog-label">Blog</span>
      <Title>Tips, tricks &amp;<br /><span className="heading-accent">honest advice.</span></Title>
      <p>Practical guides for Indian businesses on building a website, getting found online and turning enquiries into sales.</p>
    </div>
  );
}

export function BlogCard({ post, featured = false, heading: Heading = "h3" }: {
  post: Post;
  featured?: boolean;
  heading?: "h2" | "h3";
}) {
  const category = <span className="blog-category">{post.category}</span>;
  return (
    <Link className={`blog-card${featured ? " blog-feature" : ""}`} to={`/blog/${post.slug}`} aria-label={post.title}>
      <div className="blog-art" aria-hidden="true">
        <img src={`/blog/${post.slug}.webp`} alt="" width="1024" height="508" loading={featured ? "eager" : "lazy"} />
        {featured && category}
      </div>
      <div className="blog-card-text">
        <div className="blog-card-meta">
          {category}
          {featured ? <span className="eyebrow">Featured</span> : <span>{post.read}</span>}
        </div>
        <Heading className="blog-card-title"><HeadingText>{post.title}</HeadingText></Heading>
        <p>{post.excerpt}</p>
        <div className="blog-card-link">
          <span>Read article <Icon name="arrow-up-right" className="h-4 w-4" /></span>
          {featured && <span>{post.read}</span>}
        </div>
      </div>
    </Link>
  );
}
