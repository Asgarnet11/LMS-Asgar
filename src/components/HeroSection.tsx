"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Elevate Your Skills to the Next Level
        </h1>
        <p className="mt-4 text-base sm:text-lg lg:text-xl text-blue-100 max-w-2xl mx-auto">
          Access hundreds of high-quality courses taught by industry experts.
          Start your learning journey with us today.
        </p>
        <div className="mt-8">
          <Link
            href="/auth/register"
            className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-full text-base sm:text-lg hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Register for free"
          >
            Register Now, Free
          </Link>
        </div>
      </div>
    </section>
  );
}
