'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthGuard from '../../../components/AuthGuard';
import { getAuth,onAuthStateChanged  } from "firebase/auth";
import { useEffect } from 'react';

export default function AddPostPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const [user, setUser] = useState(null);
  const auth = getAuth();

  useEffect(() => {
    
    const cekAuth = onAuthStateChanged(auth,async (user)=>{
      if(user){
        setUser(user);
     
      }else{
        setLoading(false);
        setError("User tidak terautentikasi. Silakan login kembali.");
      }

    });
  
      return () => {
      cekAuth();
    };

  }, [auth]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const { data } = await axios.post('/blog/api/posts', { title, body, createdby: user.email });
      if(data.success)
        router.push('/blog');
    } catch (err) {
      console.error(err);
      setError('Gagal menyimpan artikel');
    } finally {
      setSubmitting(false);
    }
  }

  const disabled = submitting || !title.trim() || !body.trim();

  return (
    <AuthGuard>     
    <main className="container-page py-8 md:py-12">
      <div className="mb-8 flex items-center gap-2 text-xs text-foreground/50">
        <Link href="/blog" className="badge-soft">← Kembali</Link>
        <span className="badge-soft">Tambah</span>
      </div>
      <h1 className="heading-lg text-indigo-400 mb-6">Tambah Artikel Baru</h1>
      <div className="card-base max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div>
            <label className="block text-xs font-medium tracking-wide mb-2 text-foreground/70">Judul</label>
            <input
              type="text"
              className="w-full bg-foreground/5 border border-foreground/15 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/60 placeholder:text-foreground/40"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masukkan judul"
              maxLength={140}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium tracking-wide mb-2 text-foreground/70">Isi Artikel</label>
            <textarea
              className="w-full bg-foreground/5 border border-foreground/15 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/60 placeholder:text-foreground/40 resize-y min-h-[160px]"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Tulis isi artikel..."
              required
            />
            <div className="mt-2 text-[11px] text-foreground/40 flex justify-between">
              <span>{title.length}/140 judul</span>
              <span>{body.length} karakter isi</span>
            </div>
          </div>
          {error && (
            <div className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
              {error}
            </div>
          )}
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={disabled}
              className="btn-gradient disabled:opacity-40 disabled:pointer-events-none"
            >
              {submitting ? 'Menyimpan...' : 'Simpan'}
            </button>
            <button
              type="button"
              onClick={() => { setTitle(''); setBody(''); setError(null); }}
              className="btn-soft"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </main>
    </AuthGuard>
  );
}