// src/app/courses/[slug]/[lessonId]/page.tsx
"use client";

import { Lesson } from "@/types/course";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { lessonId } = params;

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);

  useEffect(() => {
    const fetchLesson = async () => {
      if (!lessonId) return;
      setIsLoading(true);

      const token = localStorage.getItem("token");
      const headers: HeadersInit = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/v1/lessons/${lessonId}`,
        { headers }
      );

      if (res.ok) {
        const responseJson = await res.json();
        const fetchedLesson: Lesson = responseJson.data;
        setLesson(fetchedLesson);
        // Cek apakah konten premium kosong setelah fetch, menandakan akses ditolak
        if (fetchedLesson.is_premium && !fetchedLesson.content) {
          setAccessDenied(true);
        }
      } else {
        // Handle jika pelajaran tidak ditemukan
        setLesson(null);
      }
      setIsLoading(false);
    };

    fetchLesson();
  }, [lessonId]);

  if (isLoading || authLoading) {
    return <div className="p-8 text-center">Loading lesson...</div>;
  }

  if (!lesson) {
    return (
      <div className="p-8 text-center text-red-500">
        Pelajaran tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <article className="prose lg:prose-xl max-w-none">
        <h1>{lesson.title}</h1>
        <hr />
        {accessDenied ? (
          <div
            className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4"
            role="alert"
          >
            <p className="font-bold">Konten Premium</p>
            <p>
              Anda harus berlangganan untuk mengakses pelajaran ini. Silakan
              kunjungi halaman harga untuk berlangganan.
            </p>
          </div>
        ) : (
          // Tampilkan konten pelajaran (menggunakan dangerouslySetInnerHTML jika kontennya HTML)
          <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
        )}
      </article>
    </div>
  );
}
