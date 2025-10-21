"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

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

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[rgba(14,18,28,0.72)] border-b border-surface-border/40 shadow-[0_1px_0_0_rgba(255,255,255,0.05)]">
      <div className="mx-auto max-w-6xl px-4 md:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-sm flex items-center gap-2">
          <span className="inline-block h-7 w-7 rounded bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" />
          <span className="text-indigo-400">Belajar Next.js</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-xs" aria-label="Main Navigation">
          {navItems.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-1 py-0.5 transition-colors ${active ? 'text-foreground' : 'text-foreground/60 hover:text-foreground'} nav-focus`}
              >
                {item.label}
                {active && <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex md:hidden">
          {/* Placeholder mobile menu button */}
          <button className="text-foreground/70 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 rounded px-2 py-1 text-xs">
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
