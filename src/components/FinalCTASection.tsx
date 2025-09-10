"use client";

import Link from "next/link";

export default function FinalCTASection() {
  return (
    <section className="bg-blue-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-blue-100 text-base sm:text-lg max-w-xl mx-auto mb-6 sm:mb-8">
          Join thousands of learners and accelerate your career today.
        </p>
        <Link
          href="/auth/register"
          className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-full text-base sm:text-lg hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Create an account"
        >
          Create Account Now
        </Link>
      </div>
    </section>
  );
}
