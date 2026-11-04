import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_TITLE = "Aniket Mahajan | Full Stack NLP Developer & AI Researcher";
const DEFAULT_DESC = "Portfolio of Aniket Mahajan | Full-Stack Developer & AI Researcher specializing in Large Language Models (LLMs), NLP, distributed systems, and scalable architecture.";

const ROUTE_META = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC
  },
  '/websites/gramuse': {
    title: "Gramuse — Organic Grocery E-Commerce | Aniket Mahajan",
    description: "Interactive e-commerce showcase featuring dynamic filters, cart management, and seamless checkout pipelines built by Aniket Mahajan."
  },
  '/websites/aurelune': {
    title: "Aurelune — Luxury Editorial Fashion | Aniket Mahajan",
    description: "Curated luxury editorial fashion showcase featuring lookbook transitions, category overlays, and responsive design systems."
  }
};

export default function SEO({ title, description }) {
  const location = useLocation();

  useEffect(() => {
    const routeData = ROUTE_META[location.pathname] || {};
    const finalTitle = title || routeData.title || DEFAULT_TITLE;
    const finalDesc = description || routeData.description || DEFAULT_DESC;

    // 1. Update Title
    document.title = finalTitle;

    // 2. Ensure meta description exists
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', finalDesc);

    // 3. Ensure Open Graph Description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', finalDesc);

    // 4. Ensure Twitter Description
    let twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDesc) {
      twitterDesc = document.createElement('meta');
      twitterDesc.setAttribute('name', 'twitter:description');
      document.head.appendChild(twitterDesc);
    }
    twitterDesc.setAttribute('content', finalDesc);
  }, [location.pathname, title, description]);

  return null;
}

