"use client";

import Link from "next/link";
import { useState, useEffect, useMemo, useRef } from "react";
import axios from "axios";
import AuthGuard from "../../components/AuthGuard";
import { getAuth,onAuthStateChanged  } from "firebase/auth";
// Axios in CSR

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [q, setQ] = useState("");
  const [inputValue, setInputValue] = useState("");
  const debounceRef = useRef(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [user, setUser] = useState(null);
  const auth = getAuth();

  useEffect(() => {
    
    let active = true;
    setLoading(true);
    const cekAuth = onAuthStateChanged(auth,async (user)=>{
      if(user){
        setUser(user);
        try {
          const response = await axios.get("/blog/api/posts");
          if(active){
            let filterData= response.data.filter(post => post.createdby === user.email);
            response.data = filterData;
            setLoading(false);
            setPosts(response.data);
           
          }
        }catch(err){

          setError(err.message);
        }
        finally{}
      }else{
        setLoading(false);
        setError("User tidak terautentikasi. Silakan login kembali.");
      }

    });
  
      return () => {
      active = false;
      cekAuth();
    };

  }, [auth]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return posts;
    return posts.filter((p) => p.title.toLowerCase().includes(term) || p.body.toLowerCase().includes(term));
  }, [posts, q]);

  function openDelete(id){
    setPendingDeleteId(id);
  }

  function closeModal(){
    if(deleting) return; // prevent closing while request running
    setPendingDeleteId(null);
  }

  async function confirmDelete(){
    if(!pendingDeleteId) return;
    const id = pendingDeleteId;
    const prev = posts;
    setDeleting(true);
    try {
      await axios.delete(`/blog/api/posts`, { data: { id } });
      setPosts(p => p.filter(item => item.id !== id));
      setPendingDeleteId(null);
    } catch(err){
      console.error(err);
      alert('Gagal menghapus, rollback.');
      setPosts(prev);
    } finally {
      setDeleting(false);
    }
  }

  return (
  <AuthGuard>
    <main className="container-page py-6 md:py-10">
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-foreground/50">
          <Link href="/" className="hover:text-foreground transition">Home</Link>
          <span>/</span>
          <span>Blog</span>
        </div>
  <h1 className="heading-lg text-indigo-400">Blog Sederhana</h1>
  <p className="mt-2 text-sm text-foreground/60 max-w-prose">Contoh halaman blog menggunakan CSR (Client Side Rendering) dengan Axios + filter pencarian.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center mb-6">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Cari judul atau isi..."
            className="w-full rounded-md bg-foreground/5 border border-foreground/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/60 placeholder:text-foreground/40"
            value={inputValue}
            onChange={(e) => {
              const v = e.target.value;
              setInputValue(v);
              if (debounceRef.current) clearTimeout(debounceRef.current);
              debounceRef.current = setTimeout(() => {
                setQ(v);
              }, 250);
            }}
          />
          {inputValue && (
            <button
              onClick={() => {
                setInputValue("");
                setQ("");
                if (debounceRef.current) clearTimeout(debounceRef.current);
              }}
              className="absolute inset-y-0 right-2 my-auto h-6 w-6 rounded hover:bg-foreground/10 text-foreground/60 text-xs flex items-center justify-center"
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
        <Link
          href="/blog/add"
          className="inline-flex items-center gap-1 rounded-md bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white px-4 py-2 text-sm font-medium shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
        >
          <span className="text-base leading-none">＋</span>
          <span>Tambah Artikel</span>
        </Link>
      </div>

      {error && (
        <div className="mb-6 rounded-md border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error} — <button onClick={() => window.location.reload()} className="underline hover:text-danger/80">Muat ulang</button>
        </div>
      )}

      {loading ? (
        <ul className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <li key={i} className="card-base animate-pulse">
              <div className="h-4 w-1/2 bg-foreground/15 rounded mb-2" />
              <div className="h-3 w-3/4 bg-foreground/10 rounded" />
            </li>
          ))}
        </ul>
      ) : filtered.length === 0 ? (
        <div className="text-sm text-foreground/50 border border-foreground/10 rounded-md p-8 text-center">
          Tidak ada post yang cocok.
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((post) => (
            <li key={post.id} className="card-base">
              <Link href={`blog/post/${post.id}`} prefetch={false} className="block">
                <h2 className="mb-2 heading-md font-semibold leading-snug">
                  {post.title}
                </h2>
                <p className="text-xs md:text-sm text-foreground/70 leading-relaxed line-clamp-3">
                  {post.body}
                </p>
              </Link>
              <div className="mt-4 flex items-center justify-between text-[11px] text-foreground/40">
                <span>ID: {post.id}</span>
                <div className="flex items-center gap-2">
                  <span className="badge-soft text-foreground/60">{post.createdby}</span>
                  <Link href={`blog/edit/${post.id}`} className="badge-soft hover:text-foreground" title="Edit">Edit</Link>
                  <button onClick={() => openDelete(post.id)} className="badge-soft hover:text-danger focus:outline-none" title="Hapus">Hapus</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {/* Delete Confirmation Modal */}
      {pendingDeleteId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative w-full max-w-sm card-base shadow-lg">
            <h2 className="heading-md mb-3">Hapus Artikel?</h2>
            <p className="text-xs md:text-sm text-foreground/70 leading-relaxed mb-6">Tindakan ini tidak bisa dibatalkan setelah berhasil. Pastikan kamu benar-benar ingin menghapus artikel dengan ID <strong>{pendingDeleteId}</strong>.</p>
            <div className="flex items-center justify-end gap-3 text-xs">
              <button
                onClick={closeModal}
                disabled={deleting}
                className="badge-soft hover:text-foreground disabled:opacity-40 disabled:pointer-events-none"
              >
                Batal
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="badge-soft hover:text-danger focus:outline-none disabled:opacity-40 disabled:pointer-events-none"
              >
                {deleting ? 'Menghapus...' : 'Hapus' }
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  </AuthGuard>
  );
}