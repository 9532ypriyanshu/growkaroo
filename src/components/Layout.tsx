import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Floating } from "./Floating";
import { GrowAI } from "./GrowAI";
import { SearchPalette } from "./SearchPalette";
import { Seo } from "./Seo";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const section = hash ? document.getElementById(hash.slice(1)) : null;
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
};

export const Layout = ({ children }: { children: ReactNode }) => {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-ink text-bone">
      <Seo />
      <ScrollToTop />
      <Navbar onSearch={() => setSearchOpen(true)} />
      <main className="pb-16 lg:pb-0">{children}</main>
      <Footer />
      <Floating />
      <GrowAI />
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};