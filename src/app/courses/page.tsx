import { Course } from "@/types/course";
import Link from "next/link";
import { Suspense } from "react";

async function getCourses(): Promise<Course[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error("API URL is not configured");
  }

  const res = await fetch(`${apiUrl}/v1/courses`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch courses data");
  }

  const responseJson = await res.json();
  return responseJson.data || [];
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <Suspense
      fallback={
        <div className="text-center py-12 text-gray-600 text-lg">
          Loading courses...
        </div>
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-3">
          All Courses
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {courses.length === 0 ? (
            <p className="text-center text-gray-600 col-span-full">
              No courses available at the moment.
            </p>
          ) : (
            courses.map((course) => (
              <div
                key={course.id}
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
              >
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-3">
                  {course.description}
                </p>
                <Link
                  href={`/courses/${course.slug}`}
                  className="inline-block bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                  aria-label={`View details for ${course.title}`}
                >
                  View Details →
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </Suspense>
  );
}
