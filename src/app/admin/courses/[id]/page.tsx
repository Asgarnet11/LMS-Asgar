"use client";

import { Course, Lesson } from "@/types/course"; // Import Lesson
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ManageLessonsPage() {
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // State untuk form. Bisa untuk 'create' atau 'edit'
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPremium, setIsPremium] = useState(false);

  const fetchCourseDetails = async () => {
    /* ... (fungsi ini tetap sama) ... */
  };
  useEffect(() => {
    if (courseId) {
      fetchCourseDetails();
    }
  }, [courseId]);

  // Fungsi untuk memulai mode edit
  const handleEditClick = (lesson: Lesson) => {
    setEditingLesson(lesson);
    setTitle(lesson.title);
    setContent(lesson.content);
    setIsPremium(lesson.is_premium);
  };

  // Fungsi untuk membatalkan mode edit
  const handleCancelEdit = () => {
    setEditingLesson(null);
    setTitle("");
    setContent("");
    setIsPremium(false);
  };

  // Fungsi untuk menghapus pelajaran
  const handleDeleteLesson = async (lessonId: number) => {
    if (!window.confirm("Anda yakin ingin menghapus pelajaran ini?")) return;

    const token = localStorage.getItem("token");
    await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/v1/admin/lessons/${lessonId}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    fetchCourseDetails(); // Muat ulang data
  };

  // Fungsi utama untuk form: bisa create atau update
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    let url: string;
    let method: string;
    let body: any;

    if (editingLesson) {
      // Mode Update
      url = `${process.env.NEXT_PUBLIC_API_URL}/v1/admin/lessons/${editingLesson.id}`;
      method = "PUT";
      body = JSON.stringify({
        title,
        content,
        is_premium: isPremium,
        sort_order: editingLesson.sort_order,
      });
    } else {
      // Mode Create
      url = `${process.env.NEXT_PUBLIC_API_URL}/v1/admin/courses/${courseId}/lessons`;
      method = "POST";
      body = JSON.stringify({
        title,
        content,
        is_premium: isPremium,
        sort_order: course?.lessons?.length ? course.lessons.length + 1 : 1,
      });
    }

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body,
    });

    if (res.ok) {
      handleCancelEdit(); // Reset form dan state
      fetchCourseDetails(); // Muat ulang data
    } else {
      alert(`Gagal ${editingLesson ? "memperbarui" : "menambah"} pelajaran.`);
    }
  };

  if (isLoading) return <div className="p-8">Loading course details...</div>;
  if (!course) return <div className="p-8">Course not found.</div>;

  return (
    <div className="container mx-auto p-8">
      {/* ... (Judul halaman tetap sama) ... */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kolom Kiri: Daftar Pelajaran */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">
            Daftar Pelajaran Saat Ini
          </h2>
          <div className="space-y-3">
            {course.lessons?.map((lesson) => (
              <div
                key={lesson.id}
                className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center"
              >
                <span>
                  {lesson.title}{" "}
                  {lesson.is_premium && (
                    <span className="text-xs bg-yellow-200 text-yellow-800 p-1 rounded-md ml-2">
                      Premium
                    </span>
                  )}
                </span>
                <div className="space-x-3">
                  <button
                    onClick={() => handleEditClick(lesson)}
                    className="text-sm text-blue-600 font-semibold hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteLesson(lesson.id)}
                    className="text-sm text-red-600 font-semibold hover:underline"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
            {(!course.lessons || course.lessons.length === 0) && (
              <p className="text-gray-500">Belum ada pelajaran.</p>
            )}
          </div>
        </div>

        {/* Kolom Kanan: Form Dinamis */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            {editingLesson ? "Edit Pelajaran" : "Tambah Pelajaran Baru"}
          </h2>
          <form
            onSubmit={handleFormSubmit}
            className="bg-white p-6 rounded-lg shadow-md space-y-4"
          >
            {/* ... (input fields tetap sama) ... */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            >
              {editingLesson ? "Simpan Perubahan" : "Tambah Pelajaran"}
            </button>
            {editingLesson && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="w-full bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300"
              >
                Batal Edit
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
