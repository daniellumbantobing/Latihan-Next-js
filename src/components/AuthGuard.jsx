'use client';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { useRouter } from 'next/navigation';

export default function AuthGuard({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setChecking(false);
      if (!u) router.replace('/login');
    });
    return () => unsub();
  }, [router]);

  async function handleLogout() {
    await signOut(auth);
    router.replace('/login');
  }

  if (checking) {
    return (
      <div className="container-page py-24">
        <div className="max-w-sm card-base animate-pulse">
          <div className="h-6 w-2/3 bg-foreground/15 rounded mb-4" />
          <div className="h-3 w-5/6 bg-foreground/10 rounded" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="relative">
      <div className="absolute top-2 right-4 z-50 flex items-center gap-3 text-[11px]">
        <span className="badge-soft">{user.email}</span>
        <button onClick={handleLogout} className="badge-soft hover:text-danger focus:outline-none" title="Logout">Logout</button>
      </div>
      {children}
    </div>
  );
}