"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Menu, X, LayoutDashboard } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);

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
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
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
      className={`glass-nav fixed top-0 left-0 right-0 h-[70px] z-50 flex items-center justify-between px-6 border-b border-border-primary/60 transition-all duration-300 ${
        scrolled ? 'py-2 shadow-md border-border-strong/50' : ''
      }`}
    >
      {/* Brand Logo */}
      <Link
        href="/"
        className="flex items-center gap-3"
      >
        <img
          src="/logo.jpg"
          alt="KPR Apex"
          className="w-10 h-10 object-contain rounded-lg border border-border-primary/30"
        />
        <span className="text-text-primary font-display font-bold text-[1.25rem] tracking-tight">
          KPR Apex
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
                className={`text-[0.95rem] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-brand-primary'
                    : 'text-text-secondary hover:text-brand-primary'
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
                ? 'bg-brand-primary border-transparent text-white shadow-sm'
                : 'border-border-primary text-text-primary hover:bg-border-primary'
            }`}
          >
            <LayoutDashboard size={18} />
          </Link>

          {/* Start Project CTA */}
          <Link
            href="/contact"
            className="px-6 py-2.5 rounded-lg text-[0.85rem] font-display font-bold text-white bg-brand-secondary hover:bg-brand-primary shadow-sm hover:shadow transition-all duration-200 text-center"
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
                  isActive ? 'text-brand-primary' : 'text-text-primary'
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
              className="w-full py-3 rounded-lg text-center font-display font-semibold text-white bg-brand-secondary hover:bg-brand-primary shadow-sm"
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
