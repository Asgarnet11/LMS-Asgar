"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Jangan lakukan apa-apa selama masih loading
    if (loading) return;

    // Jika tidak ada user, redirect ke login
    if (!user) {
      router.push("/auth/login");
      return;
    }

    // Jika user bukan admin, redirect ke dashboard pengguna biasa
    if (user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  // Tampilkan loading state atau jangan tampilkan apa-apa selama verifikasi
  if (loading || !user || user.role !== "admin") {
    return <div className="text-center p-12">Verifying access...</div>;
  }

  // Jika user adalah admin, tampilkan konten halaman admin
  return (
    <div>
      {/* Anda bisa menambahkan sidebar navigasi admin di sini nanti */}
      {children}
    </div>
  );
}
