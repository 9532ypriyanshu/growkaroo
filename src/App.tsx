import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Loader } from "./components/Loader";
import { QuoteProvider } from "./components/QuoteContext";
import { Layout } from "./components/Layout";
import { Seo } from "./components/Seo";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Work from "./pages/Work";
import WorkDetail from "./pages/WorkDetail";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Reviews from "./pages/Reviews";
import Tech from "./pages/Tech";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import CityMarketing from "./pages/CityMarketing";
import { MARKETING_AREAS } from "./data/marketingAreas";

export function Site({ loading = false }: { loading?: boolean }) {
  return (
    <QuoteProvider>
      <Seo />
      <Layout>
        <Routes>
          <Route path="/" element={<Home loading={loading} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          {MARKETING_AREAS.map((area) => (
            <Route key={area.path} path={area.path} element={<CityMarketing area={area} />} />
          ))}
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/tech" element={<Tech />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </QuoteProvider>
  );
}

export default function App() {
  const [loading, setLoading] = useState(
    () =>
      typeof window !== "undefined" &&
      !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!loading) return;
    const t = window.setTimeout(() => {
      setLoading(false);
    }, 350);
    return () => {
      window.clearTimeout(t);
    };
  }, [loading]);

  return (
    <BrowserRouter>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <Site loading={loading} />
    </BrowserRouter>
  );
}
