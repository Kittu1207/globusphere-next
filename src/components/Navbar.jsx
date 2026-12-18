'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToContact = (event) => {
    if (window.location.pathname === '/') {
      event.preventDefault();
      setMobileOpen(false);
      document.getElementById('contact')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      window.history.replaceState(null, '', '#contact');
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'FinOps Platform', href: '/#finops' },
    { name: 'Industries', href: '/industries' },
    { name: 'Partners', href: '/#partners' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060913]/90 backdrop-blur-md">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 justify-self-start font-bold text-2xl tracking-tight"
        >
          <Image
            src="/assets/gpheader.webp"
            alt="GlobusPhere"
            width={224}
            height={50}
            loading="eager"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm text-slate-300 lg:flex xl:gap-7"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="whitespace-nowrap transition hover:text-cyan-400"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/#contact"
          onClick={scrollToContact}
          className="hidden justify-self-end rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 lg:block"
        >
          Free Consultation
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="justify-self-end rounded-lg border border-white/10 p-2 text-slate-200 hover:bg-white/5 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className="space-y-4 border-t border-white/10 bg-[#0B1020] px-6 py-6 lg:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col space-y-3 text-base text-slate-200"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 transition hover:text-cyan-400"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contact"
          onClick={scrollToContact}
          className="block w-full rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 py-3 text-center text-sm font-semibold text-white"
        >
          Schedule Free Consultation
        </Link>
      </div>
    </header>
  );
}
