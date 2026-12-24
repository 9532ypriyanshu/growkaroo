import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Seo } from "../components/Seo";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1400px] flex-col items-start justify-center px-4 py-32 sm:px-8">
      <Seo
        title="Page Not Found — Grow Karoo"
        description="The page you were looking for could not be found."
        robots="noindex, follow"
      />
      <p className="eyebrow text-brand-300">Error 404</p>
      <h1 className="hero-title mt-5">Page <span className="heading-accent">not found.</span></h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-ash">
        The page you were looking for has moved or does not exist. Try the services page or message us on WhatsApp.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link to="/" className="btn-pill h-14 bg-brand px-7 text-sm text-white hover:bg-brand-600">
          Back to home <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
        <Link to="/services" className="btn-pill h-14 border border-white/15 px-7 text-sm text-bone hover:bg-white/10">
          Explore services
        </Link>
      </div>
    </section>
  );
}