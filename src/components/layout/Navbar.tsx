"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Menu, X, LayoutDashboard } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Detect initial theme class on load
    const isLight = document.documentElement.classList.contains('light');
    setDarkMode(!isLight);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextVal = !darkMode;
    setDarkMode(nextVal);
    if (nextVal) {
      document.documentElement.classList.remove('light');
      document.documentElement.style.colorScheme = 'dark';
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.style.colorScheme = 'light';
      localStorage.setItem('theme', 'light');
    }
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`glass-nav fixed top-0 left-0 right-0 h-[70px] z-50 flex items-center justify-between px-6 border-b border-border-primary transition-all duration-300 ${
        scrolled ? 'py-2 shadow-lg border-border-strong' : ''
      }`}
    >
      {/* Brand Logo */}
      <Link
        href="/"
        className="flex items-center gap-2.5 font-display font-extrabold text-[1.4rem]"
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-r from-brand-accent to-brand-secondary text-white font-extrabold text-[1.2rem] shadow-lg shadow-brand-secondary/20">
          K
        </span>
        <span className="text-text-primary">
          KPR <span className="text-brand-accent">Apex</span>
        </span>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        <div className="flex gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[0.95rem] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-brand-accent font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme mode"
            className="w-[38px] h-[38px] rounded-full border border-border-primary flex items-center justify-center hover:bg-border-primary text-text-primary cursor-pointer transition-colors duration-200"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Client Workspace Route */}
          <Link
            href="/dashboard"
            aria-label="Client Workspace"
            className={`w-[38px] h-[38px] rounded-full border flex items-center justify-center cursor-pointer transition-all duration-200 ${
              pathname === '/dashboard'
                ? 'bg-gradient-to-r from-brand-accent to-brand-secondary border-transparent text-white shadow-lg shadow-brand-secondary/20'
                : 'border-border-primary text-text-primary hover:bg-border-primary'
            }`}
          >
            <LayoutDashboard size={18} />
          </Link>

          {/* Start Project CTA */}
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full text-[0.85rem] font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 hover:scale-[1.03] transition-all duration-200 text-center"
          >
            Start Project
          </Link>
        </div>
      </div>

      {/* Mobile hamburger icon */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle mobile sitemap menu"
        className="md:hidden text-text-primary cursor-pointer"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed top-[70px] left-0 right-0 bottom-0 bg-bg-primary/95 backdrop-blur-lg z-45 px-6 py-10 flex flex-col gap-6 border-t border-border-primary md:hidden">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[1.4rem] font-display font-semibold ${
                  isActive ? 'text-brand-accent' : 'text-text-primary'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          
          <div className="border-t border-border-primary pt-6 flex flex-col gap-4">
            {/* Dashboard shortcut */}
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-lg border border-border-primary bg-bg-secondary flex items-center justify-center gap-2 font-semibold text-text-primary hover:bg-border-primary"
            >
              <LayoutDashboard size={18} />
              Client Workspace
            </Link>

            {/* Start project CTA */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-lg text-center font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20"
            >
              Start Project
            </Link>

            {/* Mobile Theme Toggle */}
            <button
              onClick={() => {
                toggleTheme();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-lg border border-border-primary flex items-center justify-center gap-2 text-text-primary font-semibold hover:bg-border-primary"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              <span>Toggle Color Theme</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
