import { Course } from "@/types/course";
import Link from "next/link";
import { Suspense } from "react";
import {
  AcademicCapIcon,
  BookOpenIcon,
  ClockIcon,
  LockClosedIcon,
  PlayIcon,
  StarIcon,
} from "@heroicons/react/24/solid";

// Loading component untuk skeleton
function CoursesLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header Skeleton */}
        <div className="mb-12">
          <div className="h-8 bg-gray-200 rounded-lg w-64 mb-4 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded-lg w-96 animate-pulse"></div>
        </div>

        {/* Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="h-6 bg-gray-200 rounded mb-3 animate-pulse"></div>
              <div className="space-y-2 mb-4">
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
              </div>
              <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Fungsi untuk mengambil data courses
async function getCourses(): Promise<Course[]> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) {
      throw new Error("API URL is not configured");
    }

    const res = await fetch(`${apiUrl}/v1/courses`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error(
        `Failed to fetch courses: ${res.status} ${res.statusText}`
      );
    }

    const responseJson = await res.json();
    return responseJson.data || [];
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
}

// Component untuk empty state
function EmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-16">
      <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-6">
        <AcademicCapIcon className="w-12 h-12 text-blue-500" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        Belum Ada Kursus Tersedia
      </h3>
      <p className="text-gray-500 text-center max-w-sm">
        Kursus sedang dalam tahap persiapan. Silakan kembali lagi nanti untuk
        melihat konten pembelajaran terbaru.
      </p>
    </div>
  );
}

// Component untuk course card
function CourseCard({ course }: { course: Course }) {
  const totalLessons = course.lessons?.length || 0;
  const premiumLessons =
    course.lessons?.filter((lesson) => lesson.is_premium).length || 0;
  const freeLessons = totalLessons - premiumLessons;

  return (
    <div className="group bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-blue-100 transition-all duration-300 hover:-translate-y-2 overflow-hidden">
      {/* Header dengan gradient */}
      <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500"></div>

      <div className="p-6 sm:p-8">
        {/* Course Title */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2 flex-1 pr-2">
            {course.title}
          </h3>
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-200">
              <BookOpenIcon className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Course Description */}
        <p className="text-gray-600 text-sm sm:text-base mb-6 line-clamp-3 leading-relaxed">
          {course.description}
        </p>

        {/* Course Stats */}
        {totalLessons > 0 && (
          <div className="flex flex-wrap items-center gap-3 mb-6 text-sm">
            <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
              <BookOpenIcon className="w-4 h-4" />
              <span className="font-medium">{totalLessons} Pelajaran</span>
            </div>

            {freeLessons > 0 && (
              <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-full">
                <PlayIcon className="w-4 h-4" />
                <span className="font-medium">{freeLessons} Gratis</span>
              </div>
            )}

            {premiumLessons > 0 && (
              <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full">
                <LockClosedIcon className="w-4 h-4" />
                <span className="font-medium">{premiumLessons} Premium</span>
              </div>
            )}
          </div>
        )}

        {/* CTA Button */}
        <Link
          href={`/courses/${course.slug}`}
          className="group/btn inline-flex items-center justify-center w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform group-hover:scale-105"
          aria-label={`Lihat detail kursus ${course.title}`}
        >
          <span>Lihat Detail Kursus</span>
          <svg
            className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}

// Main component
export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <Suspense fallback={<CoursesLoading />}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Header Section */}
          <header className="mb-12">
            <div className="relative overflow-hidden bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-12">
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 opacity-5"></div>
              <div className="absolute top-0 right-0 -translate-y-4 translate-x-4 w-72 h-72 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-3xl opacity-10"></div>

              <div className="relative">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <AcademicCapIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                      Semua Kursus
                    </h1>
                    <p className="text-lg text-gray-600 mt-1">
                      Pilih kursus yang sesuai dengan minat dan kebutuhan Anda
                    </p>
                  </div>
                </div>

                {courses.length > 0 && (
                  <div className="flex items-center gap-6 mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <BookOpenIcon className="w-4 h-4 text-blue-500" />
                      <span>
                        <span className="font-semibold text-gray-900">
                          {courses.length}
                        </span>{" "}
                        Kursus Tersedia
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <StarIcon className="w-4 h-4 text-amber-500" />
                      <span>Konten Berkualitas Tinggi</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Courses Grid */}
          <main>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {courses.length === 0 ? (
                <EmptyState />
              ) : (
                courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))
              )}
            </div>
          </main>
        </div>
      </div>
    </Suspense>
  );
}
