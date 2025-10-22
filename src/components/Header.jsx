"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/ssg', label: 'SSG' },
  { href: '/isr', label: 'ISR' },
  { href: '/ssr', label: 'SSR' },
  { href: '/csr', label: 'CSR' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close on route change (active link click)
  const handleNavClick = useCallback(() => setOpen(false), []);

  // Escape key to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Prevent body scroll when menu open
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.classList.add('no-scroll'); else root.classList.remove('no-scroll');
  }, [open]);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[rgba(14,18,28,0.72)] border-b border-surface-border/40 shadow-[0_1px_0_0_rgba(255,255,255,0.05)]">
      <div className="mx-auto max-w-6xl px-4 md:px-6 h-14 flex items-center justify-between relative">
        <Link href="/" className="font-semibold tracking-tight text-sm flex items-center gap-2" onClick={handleNavClick}>
          <span className="inline-block h-7 w-7 rounded bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" />
          <span className="text-indigo-400">Belajar Next.js</span>
        </Link>
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-xs" aria-label="Main Navigation">
          {navItems.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`relative px-1 py-0.5 transition-colors ${active ? 'text-foreground' : 'text-foreground/60 hover:text-foreground'} nav-focus`}
              >
                {item.label}
                {active && <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />}
              </Link>
            );
          })}
        </nav>
        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(o => !o)}
          className="md:hidden inline-flex items-center justify-center rounded-md px-2 py-2 text-foreground/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 transition"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {open ? (
              <line x1="18" y1="6" x2="6" y2="18" />
            ) : null}
            {open ? (
              <line x1="6" y1="6" x2="18" y2="18" />
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="15" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>
      {/* Mobile Nav Panel */}
      {open && (
        <div id="mobile-nav" className="md:hidden mobile-nav-panel border-b border-surface-border/40 bg-[rgba(14,18,28,0.9)] backdrop-blur-xl">
          <nav aria-label="Mobile Navigation" className="px-4 py-4 flex flex-col gap-1 text-sm">
            {navItems.map(item => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`group relative rounded px-3 py-2 transition-colors ${active ? 'bg-indigo-500/15 text-foreground' : 'text-foreground/70 hover:text-foreground hover:bg-white/5'}`}
                >
                  {item.label}
                  {active && <span className="absolute inset-y-0 left-0 w-[3px] rounded bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500" />}
                </Link>
              );
            })}
            <div className="mt-2 pt-3 border-t border-surface-border/40 flex gap-3">
              <Link href="/blog/add" onClick={handleNavClick} className="text-xs font-medium px-3 py-2 rounded bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300">Tambah Post</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
