'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

export default function EditPostPage() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    axios.get('/blog/api/posts')
      .then(r => {
        if(!active) return;
        const list = Array.isArray(r.data) ? r.data : [];
        const found = list.find(p => p.id.toString() === id);
        if(!found){ setNotFound(true); } else {
          setTitle(found.title);
          setBody(found.body);
        }
      })
      .catch(err => { if(active){ console.error(err); setError('Gagal memuat data'); }})
      .finally(() => { if(active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  async function handleSubmit(e){
    e.preventDefault();
    setSaving(true); setError(null);
    try {
      await axios.put(`/blog/api/posts`, {id, title, body });
      router.push('/blog/post/' + id);
    } catch (err){
      console.error(err); setError('Gagal menyimpan perubahan');
    } finally { setSaving(false); }
  }

  return (
    <main className="container-page py-8 md:py-12">
      <div className="mb-6 flex items-center gap-2 text-xs text-foreground/50">
        <Link href="/blog" className="badge-soft">← Kembali</Link>
        <span className="badge-soft">Edit</span>
        <span className="badge-soft">ID {id}</span>
      </div>
      <h1 className="heading-lg text-indigo-400 mb-6">Edit Artikel</h1>

      {loading && <div className="card-base animate-pulse"><div className="h-6 w-1/3 bg-foreground/15 rounded mb-4" /><div className="h-3 w-5/6 bg-foreground/10 rounded" /></div>}
      {notFound && !loading && <div className="card-base text-sm text-danger">Artikel tidak ditemukan.</div>}
      {error && <div className="card-base text-sm text-danger border border-danger/40 bg-danger/10 mb-4">{error}</div>}

      {!loading && !notFound && (
        <div className="card-base max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <label className="block text-xs font-medium tracking-wide mb-2 text-foreground/70">Judul</label>
              <input
                type="text"
                className="w-full bg-foreground/5 border border-foreground/15 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/60 placeholder:text-foreground/40"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
                maxLength={140}
              />
            </div>
            <div>
              <label className="block text-xs font-medium tracking-wide mb-2 text-foreground/70">Isi Artikel</label>
              <textarea
                className="w-full bg-foreground/5 border border-foreground/15 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/60 placeholder:text-foreground/40 resize-y min-h-[160px]"
                value={body}
                onChange={e => setBody(e.target.value)}
                required
              />
            </div>
            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={saving || !title.trim() || !body.trim()}
                className="btn-gradient disabled:opacity-40 disabled:pointer-events-none"
              >
                {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
              </button>
              <Link href={'/blog/post/' + id} className="btn-soft">Batal</Link>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
