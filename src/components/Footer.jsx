import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
  <footer className="mt-20 pt-10 border-t border-surface-border/40 bg-[rgba(255,255,255,0.02)] backdrop-blur-xl">
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-foreground/70 mb-2">Belajar Next.js</h2>
            <p className="text-xs text-muted leading-relaxed max-w-xs">Kumpulan contoh: SSG, ISR, SSR, CSR untuk memahami perbedaan teknik rendering di Next.js 15.</p>
          </div>
          <nav className="text-xs flex flex-wrap gap-x-6 gap-y-2 md:justify-center" aria-label="Footer Navigation">
            <Link href="/" className="hover:text-foreground transition">Home</Link>
            <Link href="/ssg" className="hover:text-foreground transition">SSG</Link>
            <Link href="/isr" className="hover:text-foreground transition">ISR</Link>
            <Link href="/ssr" className="hover:text-foreground transition">SSR</Link>
            <Link href="/csr" className="hover:text-foreground transition">CSR</Link>
            <Link href="/blog" className="hover:text-foreground transition">Blog</Link>
            <Link href="/about" className="hover:text-foreground transition">About</Link>
          </nav>
          <div className="space-y-2 md:text-right">
            <p className="text-xs text-muted">Dibangun dengan Next.js & Tailwind CSS.</p>
            <p className="text-xs text-muted">&copy; {year} Belajar Next.js.</p>
          </div>
        </div>
        <div className="mt-8 divider" />
        <div className="mt-4 text-[11px] text-foreground/40 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>SSG / ISR / SSR / CSR Demo</span>
          </span>
          <span className="hidden sm:inline">•</span>
          <span>Code contoh edukasi rendering strategi.</span>
        </div>
      </div>
    </footer>
  );
}
