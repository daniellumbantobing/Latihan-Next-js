"use client";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../../firebaseConfig";
import { useState } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  async function handleLogin() {
    setLoading(true); setError(null);
    try {
      const result = await signInWithPopup(auth, provider);
      //setUser(result.user);
      router.push('/');
    } catch (err) {
      console.error(err);
      setError('Login gagal, coba lagi');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true); setError(null);
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error(err);
      setError('Logout gagal');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center container-page py-12">
      <div className="w-full max-w-md card-base">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="heading-md">{user ? 'Profil Pengguna' : 'Login'}</h1>
          <Link href="/" className="badge-soft">Home</Link>
        </div>
        {error && <div className="mb-4 rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">{error}</div>}
        {user ? (
          <div className="text-center">
            {user.photoURL && (
              <Image src={user.photoURL} alt={user.displayName || 'User'} width={72} height={72} className="rounded-full mx-auto mb-4 object-cover" />
            )}
            <h2 className="font-semibold text-sm md:text-base mb-1">{user.displayName}</h2>
            <p className="text-xs md:text-sm text-foreground/60 mb-4">{user.email}</p>
            <div className="flex flex-col gap-3">
              <button
                onClick={handleLogout}
                disabled={loading}
                className="btn-soft disabled:opacity-40 disabled:pointer-events-none"
              >
                {loading ? 'Memproses...' : 'Logout'}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs md:text-sm text-foreground/60 leading-relaxed">Masuk dengan akun Google untuk mengelola artikel. Kami hanya mengambil nama & email untuk identitas dasar.</p>
            <button
              onClick={handleLogin}
              disabled={loading}
              className="btn-gradient w-full disabled:opacity-40 disabled:pointer-events-none"
            >
              {loading ? 'Memproses...' : 'Login dengan Google'}
            </button>
          </div>
        )}
        <div className="mt-6 text-center text-[11px] text-foreground/40">
          <p>Protected via Firebase Auth • Pastikan popup tidak diblokir.</p>
        </div>
      </div>
    </main>
  );
}
