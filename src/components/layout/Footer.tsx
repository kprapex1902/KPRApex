import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-bg-primary border-t border-border-primary py-12 px-6 text-text-muted text-[0.85rem]">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Col 1: Logo & Copy */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 text-text-primary font-bold text-[1.1rem] mb-4">
            <span className="flex items-center justify-center w-6 h-6 rounded-md bg-gradient-to-r from-brand-accent to-brand-secondary text-white font-extrabold text-[0.8rem]">K</span>
            <span>KPR Apex</span>
          </div>
          <p className="mb-2 max-w-sm">
            Building intelligent digital experiences that transform startups, creators, and modern enterprises.
          </p>
          <div className="text-[0.75rem]">&copy; {new Date().getFullYear()} KPR Apex. All rights reserved.</div>
        </div>

        {/* Col 2: Services sitemap */}
        <div>
          <h4 className="font-display font-semibold text-text-primary mb-3">Capabilities</h4>
          <ul className="space-y-2">
            <li><Link href="/services" className="hover:text-text-primary transition-colors">UI/UX Product Design</Link></li>
            <li><Link href="/services" className="hover:text-text-primary transition-colors">Full-Stack Web Dev</Link></li>
            <li><Link href="/services" className="hover:text-text-primary transition-colors">AI & LLM Integration</Link></li>
            <li><Link href="/services" className="hover:text-text-primary transition-colors">Digital Strategy</Link></li>
          </ul>
        </div>

        {/* Col 3: Company & Legal sitemap */}
        <div>
          <h4 className="font-display font-semibold text-text-primary mb-3">Resources</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-text-primary transition-colors">About Us</Link></li>
            <li><Link href="/portfolio" className="hover:text-text-primary transition-colors">Case Studies</Link></li>
            <li><Link href="/contact" className="hover:text-text-primary transition-colors">Estimator Wizard</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-text-primary transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

      </div>

      {/* Row 2: Social Icons and lower bar */}
      <div className="max-w-[1100px] mx-auto border-t border-border-primary pt-8 flex justify-between items-center flex-wrap gap-4">
        <div className="flex gap-4">
          <Link href="/terms-and-conditions" className="hover:text-text-primary transition-colors">Terms of Service</Link>
          <Link href="/refund-policy" className="hover:text-text-primary transition-colors">Refund Policy</Link>
        </div>

        {/* Inline SVGs for social accounts */}
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-text-secondary hover:text-text-primary transition-colors">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="text-text-secondary hover:text-text-primary transition-colors">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
              <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
            </svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-text-secondary hover:text-text-primary transition-colors">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};
