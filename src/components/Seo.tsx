import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageMetadata } from "../lib/seo";

// Direct loads already have the correct head. Replace just the route-specific tags on SPA navigation.
export function Seo() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const { title, meta, links, json } = pageMetadata(pathname);
    const current = document.getElementById("gk-page-jsonld");
    if (document.title === title && current?.textContent === json) return;

    document.title = title;
    document.head.querySelectorAll("[data-page-meta]").forEach((tag) => tag.remove());
    const fragment = document.createDocumentFragment();
    for (const attrs of [...meta, ...links]) {
      const tag = document.createElement("rel" in attrs ? "link" : "meta");
      tag.setAttribute("data-page-meta", "");
      for (const [name, value] of Object.entries(attrs)) tag.setAttribute(name, value);
      fragment.append(tag);
    }
    current?.remove();
    if (json) {
      const script = document.createElement("script");
      script.id = "gk-page-jsonld";
      script.type = "application/ld+json";
      script.textContent = json;
      fragment.append(script);
    }
    document.head.append(fragment);
  }, [pathname]);
  return null;
}
