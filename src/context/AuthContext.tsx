"use client";

import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from "react";
import { User } from "@/types/user";

// Mendefinisikan tipe untuk nilai yang akan disediakan oleh context
interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => void;
}

// Membuat context dengan nilai awal undefined
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Komponen Provider yang akan membungkus aplikasi
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // Mulai dengan loading true

  // Fungsi untuk mengambil data pengguna berdasarkan token di localStorage
  const fetchUser = async () => {
    const token = localStorage.getItem("token");

    // Jika tidak ada token, proses otentikasi selesai
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      // Kirim permintaan ke endpoint /me dengan token di header
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const responseJson = await res.json();
        setUser(responseJson.data);
      } else {
        // Jika token tidak valid (misalnya, kedaluwarsa), hapus dari storage
        setUser(null);
        localStorage.removeItem("token");
      }
    } catch (error) {
      // Jika terjadi error jaringan, anggap pengguna tidak login
      console.error("Failed to fetch user:", error);
      setUser(null);
    } finally {
      // Pastikan loading dihentikan setelah semua proses selesai
      setLoading(false);
    }
  };

  // Jalankan fetchUser sekali saat komponen pertama kali dimuat
  useEffect(() => {
    fetchUser();
  }, []);

  // Fungsi untuk logout
  const logout = () => {
    // Hapus token dari localStorage
    localStorage.removeItem("token");
    // Hapus state user
    setUser(null);
    // Redirect ke halaman login untuk pengalaman pengguna yang lebih baik
    window.location.href = "/auth/login";
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook untuk mempermudah penggunaan context di komponen lain
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
