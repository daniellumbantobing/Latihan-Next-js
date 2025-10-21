
import Link from 'next/link';
import AuthGuard from '../../components/AuthGuard';
import axios from 'axios';

export const revalidate = 10; // regenerate setiap 10 detik

async function getPosts() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts', { params: { _limit: 5 } });
  return data;
}

export default async function ISRPage() {
  const posts = await getPosts();
  return (
    <AuthGuard>
      <main className="container-page py-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="heading-lg mb-2">⚡ Incremental Static Regeneration (ISR)</h1>
          <p className="text-gray-500 mb-6">
            Halaman ini dibuat statis dan akan <b>diperbarui otomatis tiap 10 detik</b>.
          </p>
          <ul className="space-y-3">
            {posts.map(p => (
              <li key={p.id} className="card-base">
                <h2 className="font-semibold">{p.title}</h2>
                <p className="text-sm text-gray-500">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4"><span className="badge-soft">🕒 Data diregenerasi setiap 10 detik</span></p>
          <Link href="/" className="block mt-6 text-blue-600 hover:underline text-sm">
            ← Kembali ke Home
          </Link>
        </div>
      </main>
    </AuthGuard>
  );
}
