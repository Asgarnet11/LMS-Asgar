"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[calc(100vh-200px)] items-center justify-center">
        <div className="text-center text-gray-600 text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
        Welcome Back, {user.name}!
      </h1>
      <p className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-10">
        Here is a summary of your learning activities.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Subscription Card */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            Your Subscription
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            View details and manage your subscription.
          </p>
          <Link
            href="/account"
            className="mt-4 inline-block text-blue-600 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Go to account page"
          >
            Go to Account →
          </Link>
        </div>

        {/* Courses Card */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            Explore Courses
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Discover new courses to learn.
          </p>
          <Link
            href="/courses"
            className="mt-4 inline-block text-blue-600 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="View all courses"
          >
            View All Courses →
          </Link>
        </div>

        {/* Active Courses Card */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            Active Courses
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            You haven&apos;t started any courses yet.
          </p>
          <span className="mt-4 inline-block text-sm text-gray-400">
            Coming Soon
          </span>
        </div>
      </div>
    </div>
  );
}
