"use client";

import { useEffect, useState } from "react";
import { Course } from "@/types/course";
import Link from "next/link";
import {
  PencilIcon,
  TrashIcon,
  PlusCircleIcon,
  BookOpenIcon,
} from "@heroicons/react/24/outline";
import EditCourseModal from "@/components/EditCourseModal";

export default function ManageCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  // State untuk modal edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  // Fungsi untuk mengambil daftar kursus
  const fetchCourses = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/courses`);
      if (res.ok) {
        const responseJson = await res.json();
        setCourses(responseJson.data);
      } else {
        console.error("Failed to fetch courses");
      }
    } catch (err) {
      console.error("Error fetching courses:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Fungsi untuk handle submit form tambah kursus
  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/v1/admin/courses`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      }
    );

    if (res.ok) {
      setTitle("");
      setDescription("");
      fetchCourses();
    } else {
      const errorData = await res.json();
      setError(errorData.error || "Gagal membuat kursus.");
    }
  };

  // Fungsi untuk membuka modal edit
  const openEditModal = (course: Course) => {
    setEditingCourse(course);
    setIsModalOpen(true);
  };

  // Fungsi untuk menghapus kursus
  const handleDeleteCourse = async (id: number) => {
    if (
      !window.confirm(
        "Apakah Anda yakin ingin menghapus kursus ini secara permanen?"
      )
    )
      return;

    const token = localStorage.getItem("token");
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/v1/admin/courses/${id}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (res.ok) {
      fetchCourses();
    } else {
      alert("Gagal menghapus kursus.");
    }
  };

  return (
    <>
      <EditCourseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        course={editingCourse}
        onSuccess={fetchCourses}
      />
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto p-6 md:p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800">
              Manajemen Kursus
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Kolom Kiri: Daftar Kursus */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-semibold mb-5 text-gray-700">
                Daftar Kursus
              </h2>
              {isLoading ? (
                <p className="text-gray-500">Memuat data kursus...</p>
              ) : (
                <div className="space-y-4">
                  {courses.map((course) => (
                    <div
                      key={course.id}
                      className="border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:bg-gray-50 transition-colors"
                    >
                      <div className="mb-3 sm:mb-0">
                        <h3 className="font-bold text-lg text-gray-900">
                          {course.title}
                        </h3>
                        <p className="text-sm text-gray-500 font-mono">
                          {course.slug}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3 flex-shrink-0">
                        <Link
                          href={`/admin/courses/${course.id}`}
                          className="flex items-center text-sm text-green-600 hover:text-green-800 font-medium"
                        >
                          <BookOpenIcon className="h-4 w-4 mr-1" />
                          Kelola
                        </Link>
                        <button
                          onClick={() => openEditModal(course)}
                          className="flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium"
                        >
                          <PencilIcon className="h-4 w-4 mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="flex items-center text-sm text-red-600 hover:text-red-800 font-medium"
                        >
                          <TrashIcon className="h-4 w-4 mr-1" />
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Kolom Kanan: Form Tambah Kursus */}
            <div className="bg-white p-6 rounded-xl shadow-lg h-fit">
              <h2 className="text-2xl font-semibold mb-5 text-gray-700 flex items-center">
                <PlusCircleIcon className="h-6 w-6 mr-2 text-blue-500" />
                Tambah Kursus Baru
              </h2>
              <form onSubmit={handleCreateCourse} className="space-y-4">
                <div>
                  <label
                    htmlFor="title"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Judul Kursus
                  </label>
                  <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Deskripsi
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    rows={4}
                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  ></textarea>
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <button
                  type="submit"
                  className="w-full flex justify-center items-center bg-blue-600 text-white py-2.5 px-4 rounded-md hover:bg-blue-700 transition-colors font-semibold"
                >
                  Simpan Kursus
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
