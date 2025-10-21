import Link from 'next/link';
import AuthGuard from '../../components/AuthGuard';
import axios from 'axios';

export const dynamic = 'force-dynamic'; // selalu SSR per request

async function getPosts() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts', { params: { _limit: 5 } });
  return data;
}

export default async function SSRPage() {
  const posts = await getPosts();
  return (
    <AuthGuard>
      <main className="container-page py-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="heading-lg mb-2">📡 Server-Side Rendering (SSR)</h1>
          <p className="text-gray-500 mb-6">
            Halaman ini dirender langsung di <b>server setiap kali diakses</b>.
          </p>
          <ul className="space-y-3">
            {posts.map(p => (
              <li key={p.id} className="card-base">
                <h2 className="font-semibold text-black">{p.title}</h2>
                <p className="text-sm text-gray-500">{p.body}</p>
              </li>
            ))}
          </ul>
          <Link href="/" className="block mt-8 text-blue-600 hover:underline text-sm">
            ← Kembali ke Home
          </Link>
        </div>
      </main>
    </AuthGuard>
  );
}
