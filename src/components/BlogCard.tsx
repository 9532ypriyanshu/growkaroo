import { useState } from "react";
import { Link } from "react-router-dom";
import { unsplashCover, type Post } from "../data/posts";
import { HeadingText } from "./Bits";
import { Icon } from "./Icon";
import "../pages/Blog.css";

export function BlogHeading({ preview = false }: { preview?: boolean }) {
  const Title = preview ? "h2" : "h1";
  return (
    <div className="blog-heading">
      <span className="blog-label">Blog</span>
      <Title>Tips, tricks &amp; <br /><span className="heading-accent">honest advice.</span></Title>
      <p>Practical guides for Indian businesses on building a website, getting found online and turning enquiries into sales.</p>
    </div>
  );
}

// Prefer the optimized local copy; fall back once to the same Unsplash photo.
export function BlogCover({ post, eager = false }: { post: Post; eager?: boolean }) {
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const useOriginal = failedPhoto === post.photo.id;
  return (
    <img
      src={useOriginal ? unsplashCover(post) : `${import.meta.env.BASE_URL}blog/${post.slug}.webp?v=${post.photo.id}`}
      alt={post.photo.alt}
      width="1280" height="635"
      loading={eager ? "eager" : "lazy"}
      onError={useOriginal ? undefined : () => setFailedPhoto(post.photo.id)}
    />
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
        <BlogCover post={post} eager={featured} />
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
