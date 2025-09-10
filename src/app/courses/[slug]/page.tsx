import { Course } from "@/types/course";
import Link from "next/link";
import { LockClosedIcon, PlayIcon, ClockIcon } from "@heroicons/react/24/solid";
import { notFound } from "next/navigation";

// Props yang diterima oleh halaman dinamis
interface CourseDetailPageProps {
  params: {
    slug: string;
  };
}

// Fungsi untuk mengambil data detail satu kursus dari backend
async function getCourseDetail(slug: string): Promise<Course> {
  try {
    // Gunakan environment variable untuk URL API
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
    const res = await fetch(`${apiUrl}/v1/courses/${slug}`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      if (res.status === 404) {
        notFound();
      }
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const responseJson = await res.json();
    return responseJson.data;
  } catch (error) {
    console.error("Error fetching course detail:", error);
    throw error;
  }
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const course = await getCourseDetail(params.slug);

  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8 lg:px-8 lg:py-12 max-w-6xl">
        {/* Header Kursus */}
        <header className="mb-12">
          <div className="relative overflow-hidden bg-white rounded-2xl shadow-xl border border-gray-100">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 opacity-5"></div>
            <div className="absolute top-0 right-0 -translate-y-4 translate-x-4 w-72 h-72 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-3xl opacity-10"></div>

            <div className="relative p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight leading-tight">
                    {course.title}
                  </h1>
                  <p className="mt-4 text-lg text-gray-600 leading-relaxed max-w-4xl">
                    {course.description}
                  </p>
                </div>

                {/* Course Stats */}
                <div className="flex-shrink-0">
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
                    <div className="bg-blue-50 rounded-xl p-4 text-center min-w-[120px]">
                      <div className="text-2xl font-bold text-blue-600">
                        {course.lessons?.length || 0}
                      </div>
                      <div className="text-sm text-blue-600 font-medium">
                        Pelajaran
                      </div>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-4 text-center min-w-[120px]">
                      <div className="text-2xl font-bold text-purple-600">
                        {course.lessons?.filter((lesson) => lesson.is_premium)
                          .length || 0}
                      </div>
                      <div className="text-sm text-purple-600 font-medium">
                        Premium
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Daftar Pelajaran */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Daftar Pelajaran
            </h2>
            <div className="hidden sm:flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <PlayIcon className="w-4 h-4 text-green-500" />
                Gratis
              </div>
              <div className="flex items-center gap-2">
                <LockClosedIcon className="w-4 h-4 text-amber-500" />
                Premium
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {course.lessons && course.lessons.length > 0 ? (
              course.lessons.map((lesson, index) => (
                <Link
                  key={lesson.id}
                  href={`/courses/${course.slug}/${lesson.id}`}
                  className="group block bg-white border border-gray-200 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-100 hover:border-blue-300 hover:-translate-y-1"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        {/* Lesson Number */}
                        <div className="flex-shrink-0">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                              lesson.is_premium
                                ? "bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-lg"
                                : "bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-lg"
                            }`}
                          >
                            {lesson.sort_order}
                          </div>
                        </div>

                        {/* Lesson Content */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 truncate">
                            {lesson.title}
                          </h3>
                          <div className="flex items-center gap-3 mt-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                                lesson.is_premium
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-green-100 text-green-700"
                              }`}
                            >
                              {lesson.is_premium ? (
                                <>
                                  <LockClosedIcon className="w-3 h-3" />
                                  Premium
                                </>
                              ) : (
                                <>
                                  <PlayIcon className="w-3 h-3" />
                                  Gratis
                                </>
                              )}
                            </span>
                            {lesson.duration && (
                              <span className="flex items-center gap-1 text-xs text-gray-500">
                                <ClockIcon className="w-3 h-3" />
                                {lesson.duration} menit
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Arrow Icon */}
                      <div className="flex-shrink-0 ml-4">
                        <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-all duration-200 group-hover:scale-110">
                          <svg
                            className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors duration-200"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="bg-white border-2 border-dashed border-gray-200 rounded-xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Belum Ada Pelajaran
                </h3>
                <p className="text-gray-500 max-w-sm mx-auto">
                  Pelajaran untuk kursus ini sedang dalam tahap persiapan.
                  Silakan kembali lagi nanti.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
