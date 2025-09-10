"use client";

import { Course } from "@/types/course";
import Link from "next/link";
import { Suspense } from "react";

interface CourseDetailPageProps {
  params: {
    slug: string;
  };
}

async function getCourseDetail(slug: string): Promise<Course> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error("API URL is not configured");
  }

  const res = await fetch(`${apiUrl}/v1/courses/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch course detail");
  }

  const responseJson = await res.json();
  return responseJson.data || {};
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const course = await getCourseDetail(params.slug);

  return (
    <Suspense
      fallback={
        <div className="text-center py-12 text-gray-600 text-lg">
          Loading course details...
        </div>
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <header className="mb-8 sm:mb-10 border-b border-gray-200 pb-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900">
            {course.title}
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-3xl">
            {course.description}
          </p>
        </header>

        {/* Lessons Section */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6">
            Lessons
          </h2>
          <div className="space-y-4">
            {course.lessons?.length ? (
              course.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="border border-gray-200 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <div>
                    <h3 className="text-lg sm:text-xl font-medium text-gray-900">
                      {lesson.title}
                    </h3>
                    {lesson.is_premium && !lesson.content ? (
                      <p className="mt-1 text-sm text-gray-500">
                        Premium content. Please log in and subscribe to access.
                      </p>
                    ) : (
                      <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                        {lesson.content || "No preview available."}
                      </p>
                    )}
                  </div>
                  {lesson.is_premium && (
                    <span className="mt-3 sm:mt-0 bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-1 rounded-full self-start sm:self-center">
                      Premium
                    </span>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-600 text-center">
                No lessons available for this course.
              </p>
            )}
          </div>
        </section>
      </div>
    </Suspense>
  );
}
