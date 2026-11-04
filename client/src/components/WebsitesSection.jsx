import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Shirt, ArrowUpRight } from 'lucide-react';
import './WebsitesSection.css';

const websitesList = [
  {
    id: 'gramuse',
    title: 'Gramuse',
    subtitle: 'Organic Grocery E-Commerce',
    description: 'A vibrant organic grocery platform featuring live search, smart category filtering, cart management, and a realistic checkout pipeline.',
    icon: <ShoppingCart size={22} aria-hidden="true" />,
    tags: ['E-Commerce', 'Filters & Sorting', 'Modal Pipeline', 'Fresh Aesthetic'],
    color: '#34a853',
    accentRgb: '52, 168, 83',
    link: '/websites/gramuse'
  },
  {
    id: 'aurelune',
    title: 'Aurelune',
    subtitle: 'Luxury Editorial Fashion',
    description: 'A sophisticated fashion showcase featuring serif typography, lookbook slideshow transitions, category overlays, and bag quick-add details.',
    icon: <Shirt size={22} aria-hidden="true" />,
    tags: ['Luxury Retail', 'Lookbook Slider', 'Size Selection', 'Minimalist Theme'],
    color: '#e8a598',
    accentRgb: '232, 165, 152',
    link: '/websites/aurelune'
  }
];

function WebsitesSection() {
  return (
    <div className="websites-section-container">
      <div className="websites-header-block">
        <span className="websites-eyebrow">PORTFOLIO DEMOS</span>
        <h2 className="websites-title">Interactive Showcases</h2>
        <p className="websites-subtitle">
          State-of-the-art interactive web platforms demonstrating distinct design systems, custom interactions, and functional architectures.
        </p>
      </div>

      <div className="websites-grid">
        {websitesList.map((web) => (
          <Link 
            key={web.id} 
            to={web.link}
            className="showcase-card"
            style={{ 
              '--card-accent': web.color,
              '--card-accent-rgb': web.accentRgb 
            }}
            aria-label={`Explore ${web.title} case study: ${web.subtitle}`}
          >
            {/* Ambient Radial Glow on hover */}
            <div className="showcase-ambient-glow" aria-hidden="true"></div>
            
            {/* Top Accent Line */}
            <div className="showcase-accent-line" aria-hidden="true"></div>

            <div className="showcase-inner">
              {/* Header: Icon + Category Badge */}
              <div className="showcase-top">
                <div className="showcase-icon-box" style={{ color: web.color }} aria-hidden="true">
                  {web.icon}
                </div>
                <span className="showcase-badge">{web.subtitle}</span>
              </div>
              
              {/* Content Block */}
              <div className="showcase-body">
                <div className="showcase-title-wrap">
                  <h3 className="showcase-title">{web.title}</h3>
                  <span className="showcase-live-pill" aria-hidden="true">
                    <span className="showcase-pulse-dot"></span>
                    LIVE DEMO
                  </span>
                </div>
                <p className="showcase-desc">{web.description}</p>
              </div>

              {/* Feature Tags */}
              <div className="showcase-tags">
                {web.tags.map((tag, i) => (
                  <span key={i} className="showcase-tag">{tag}</span>
                ))}
              </div>

              {/* Action Footer */}
              <div className="showcase-footer">
                <span className="showcase-cta">
                  <span>Explore Showcase</span>
                  <div className="showcase-cta-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </div>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default WebsitesSection;
