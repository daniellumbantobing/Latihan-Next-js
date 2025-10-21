'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
// Axios for client-side detail fetch + delete
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthGuard from '../../../../components/AuthGuard';

export default function PostDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    axios.get('/blog/api/posts')
      .then(r => {
        if(!active) return;
        const found = Array.isArray(r.data) ? r.data.find(a => a.id.toString() === id) : null;
        if (!found) setError('Post tidak ditemukan');
        setPost(found || null);
      })
      .catch(err => { if (active) { setError('Gagal memuat data'); console.error(err); } })
      .finally(() => { if(active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  function openDelete(){ setPendingDelete(true); }
  function closeDelete(){ if(!deleting) setPendingDelete(false); }
  async function confirmDelete(){
    setDeleting(true);
    try {
      await axios.delete('/blog/api/posts/', {data: {id}});
      // redirect setelah hapus
      router.push('/blog');
    } catch(err){
      console.error(err);
      alert('Gagal menghapus');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <AuthGuard>
    <main className="container-page py-6 md:py-10">
      <div className="flex flex-wrap items-center gap-2 mb-6 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground transition">Home</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-foreground transition">Blog</Link>
        <span>/</span>
        <span>Post {id}</span>
      </div>

      {loading ? (
  <div className="card-base animate-pulse">
          <div className="h-6 w-1/2 bg-foreground/15 rounded mb-4" />
          <div className="h-3 w-5/6 bg-foreground/10 rounded" />
        </div>
      ) : error ? (
        <div className="rounded-md border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error} — <button onClick={() => window.location.reload()} className="underline hover:text-danger/80">Muat ulang</button>
        </div>
      ) : post ? (
  <article className="card-base">
          <h1 className="relative z-10 mb-4 heading-lg text-indigo-400">{post.title}</h1>
          <p className="relative z-10 text-sm md:text-base leading-relaxed text-foreground/70 whitespace-pre-line">{post.body}</p>
          <div className="relative z-10 mt-6 flex items-center justify-between text-[11px] text-foreground/40">
            <span>ID: {post.id}</span>
            <div className="flex items-center gap-2">
              <span className="badge-soft text-foreground/60">CSR</span>
              <Link href={"/blog/edit/" + id} className="badge-soft hover:text-foreground" title="Edit">Edit</Link>
              <button onClick={openDelete} className="badge-soft hover:text-danger focus:outline-none" title="Hapus">Hapus</button>
            </div>
          </div>
        </article>
      ) : null}

      <div className="mt-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 rounded-md bg-foreground/10 hover:bg-foreground/15 text-foreground/80 hover:text-foreground px-4 py-2 text-xs font-medium border border-foreground/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
        >
          ← Kembali ke Blog
        </Link>
      </div>
    </main>
    {pendingDelete && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeDelete} />
        <div className="relative w-full max-w-sm card-base">
          <h2 className="heading-md mb-3">Hapus Artikel?</h2>
          <p className="text-xs md:text-sm text-foreground/70 leading-relaxed mb-6">Anda akan menghapus artikel dengan ID <strong>{id}</strong>. Tindakan tidak dapat dibatalkan.</p>
          <div className="flex items-center justify-end gap-3 text-xs">
            <button onClick={closeDelete} disabled={deleting} className="badge-soft hover:text-foreground disabled:opacity-40">Batal</button>
            <button onClick={confirmDelete} disabled={deleting} className="badge-soft hover:text-danger disabled:opacity-40">{deleting ? 'Menghapus...' : 'Hapus'}</button>
          </div>
        </div>
      </div>
    )}
    </AuthGuard>
  );
}
