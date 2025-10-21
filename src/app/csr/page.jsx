"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import AuthGuard from '../../components/AuthGuard';
// Axios for client-side data fetching

export default function CSRPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let active = true;
    axios.get("https://jsonplaceholder.typicode.com/posts", { params: { _limit: 5 } })
      .then(r => { if(active) setPosts(r.data); })
      .catch(err => console.error(err));
    return () => { active = false; };
  }, []);

  return (
  <AuthGuard>
    <main className="container-page py-6">
      <div className="max-w-2xl mx-auto">
  <h1 className="heading-lg mb-2">💻 Client-Side Rendering (CSR)</h1>
        <p className="text-gray-500 mb-6">
          Halaman ini dirender di <b>browser (client)</b> setelah data diambil via API.
        </p>

        {posts.length === 0 ? (
          <p><span className="badge-soft">⌛ Mengambil data...</span></p>
        ) : (
          <ul className="space-y-3">
            {posts.map((p) => (
              <li key={p.id} className="card-base">
                <h2 className="font-semibold">{p.title}</h2>
                <p className="text-sm text-gray-500">{p.body}</p>
              </li>
            ))}
          </ul>
        )}

        <Link href="/" className="block mt-8 text-blue-600 hover:underline text-sm">
          ← Kembali ke Home
        </Link>
      </div>
    </main>
  </AuthGuard>
  );
}
