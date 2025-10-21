// Halaman SSG (Static Site Generation) – data diambil saat build (server component)
import Link from 'next/link';
import AuthGuard from '../../components/AuthGuard';
import axios from 'axios';

// Paksa halaman menjadi statis
export const dynamic = 'force-static';

// Timestamp build (dievaluasi di build-time)
const buildTimeISO = new Date().toISOString();

function truncate(text, max = 120) {
  if (!text) return '';
  return text.length > max ? text.slice(0, max).trimEnd() + '…' : text;
}

async function getPosts() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts', { params: { _limit: 5 } });
  return data;
}

export default async function SSGPage() {
  const posts = await getPosts();
  return (
    <AuthGuard>
      <main className="container-page py-6 md:py-10">
        <header className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <Link href="/" className="group badge-soft inline-flex items-center gap-2 text-foreground/80 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60">
              <span className="inline-block rotate-0 group-hover:-translate-x-0.5 transition">←</span>
              <span>Home</span>
            </Link>
            <span className="text-xs text-foreground/40">/ ssg</span>
          </div>
          <h1 className="heading-lg text-indigo-400">Static Site Generation (SSG)</h1>
          <p className="mt-3 text-sm md:text-base text-foreground/80 leading-relaxed">
            Halaman ini di-render saat proses <code className="px-1 py-0.5 rounded bg-foreground/10 text-[0.85em]">npm run build</code> kemudian disajikan sebagai HTML statis. <br className="hidden md:inline" />
            Setiap refresh di browser tidak melakukan fetch ulang ke origin karena sudah tercache pada build time.
          </p>
          <div className="mt-4 badge-base inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            <span>Dibangun pada: {new Date(buildTimeISO).toLocaleString('id-ID')}</span>
          </div>
        </header>
        <section>
          <h2 className="sr-only">Daftar Post</h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {posts.map(post => (
              <li key={post.id} className="card-base">
                <h3 className="relative z-10 mb-2 heading-md font-semibold leading-snug">
                  {post.title}
                </h3>
                <p className="relative z-10 text-xs md:text-sm text-foreground/70 leading-relaxed">
                  {truncate(post.body)}
                </p>
                <div className="relative z-10 mt-4 flex items-center justify-between text-[11px] text-foreground/50">
                  <span>ID: {post.id}</span>
                  <span className="badge-soft text-indigo-400">SSG</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <footer className="mt-10 text-xs text-foreground/50 leading-relaxed">
          <p>
            Ingin membuatnya dinamis? Ganti ke ISR dengan menambahkan <code className="px-1 py-0.5 rounded bg-foreground/10">export const revalidate = 60;</code> atau ke SSR dengan data fetching dinamis.
          </p>
        </footer>
      </main>
    </AuthGuard>
  );
}
