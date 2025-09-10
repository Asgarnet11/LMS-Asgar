"use client";

import { Plan } from "@/types/plan";
import CheckoutButton from "@/components/CheckoutButton";
import { useEffect, useState } from "react";
import {
  CheckIcon,
  StarIcon,
  LockClosedIcon,
  BoltIcon,
  ShieldCheckIcon,
  HeartIcon,
  SparklesIcon,
} from "@heroicons/react/24/solid";

// Loading skeleton component
function PricingLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Skeleton */}
        <div className="text-center mb-16">
          <div className="h-10 bg-gray-200 rounded-lg w-64 mx-auto mb-4 animate-pulse"></div>
          <div className="h-6 bg-gray-200 rounded-lg w-96 mx-auto animate-pulse"></div>
        </div>

        {/* Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
            >
              <div className="text-center mb-6">
                <div className="h-8 bg-gray-200 rounded mb-4 animate-pulse"></div>
                <div className="h-12 bg-gray-200 rounded mb-2 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-24 mx-auto animate-pulse"></div>
              </div>
              <div className="space-y-3 mb-8">
                {[...Array(5)].map((_, j) => (
                  <div
                    key={j}
                    className="h-4 bg-gray-200 rounded animate-pulse"
                  ></div>
                ))}
              </div>
              <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Error component
function PricingError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center py-12">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Gagal Memuat Data Paket
        </h3>
        <p className="text-gray-500 mb-6">
          Terjadi kesalahan saat mengambil informasi paket. Silakan coba lagi.
        </p>
        <button
          onClick={onRetry}
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Coba Lagi
        </button>
      </div>
    </div>
  );
}

// Plan card component
function PlanCard({
  plan,
  isPopular = false,
}: {
  plan: Plan;
  isPopular?: boolean;
}) {
  // Determine plan features based on plan code/name
  const getPlanFeatures = (planCode: string, planName: string) => {
    const baseFeatures = [
      { text: "Akses semua kursus dasar", icon: CheckIcon, available: true },
      {
        text: "Materi pembelajaran terstruktur",
        icon: CheckIcon,
        available: true,
      },
      { text: "Akses selamanya", icon: CheckIcon, available: true },
    ];

    if (
      planCode.includes("premium") ||
      planCode.includes("monthly") ||
      planCode.includes("yearly")
    ) {
      return [
        ...baseFeatures,
        { text: "Akses konten premium", icon: SparklesIcon, available: true },
        {
          text: "Dukungan prioritas 24/7",
          icon: ShieldCheckIcon,
          available: true,
        },
        { text: "Sertifikat resmi", icon: StarIcon, available: true },
        { text: "Akses komunitas eksklusif", icon: HeartIcon, available: true },
        { text: "Update konten terbaru", icon: BoltIcon, available: true },
      ];
    }

    return [
      ...baseFeatures,
      { text: "Konten premium", icon: LockClosedIcon, available: false },
      { text: "Dukungan prioritas", icon: ShieldCheckIcon, available: false },
    ];
  };

  const features = getPlanFeatures(plan.code, plan.name);
  const periodText =
    plan.code === "monthly"
      ? "bulan"
      : plan.code === "yearly"
      ? "tahun"
      : plan.code.includes("monthly")
      ? "bulan"
      : "tahun";

  // Calculate yearly savings if it's a yearly plan
  const isYearly = plan.code === "yearly" || plan.code.includes("yearly");
  const monthlyEquivalent = isYearly ? plan.price / 12 : plan.price;
  const savings = isYearly ? plan.price * 1.2 - plan.price : 0;

  return (
    <div
      className={`relative w-full max-w-sm mx-auto ${
        isPopular ? "transform scale-105" : ""
      }`}
    >
      {/* Popular badge */}
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-gradient-to-r from-amber-400 to-orange-400 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg">
            <StarIcon className="w-4 h-4 inline mr-1" />
            Paling Populer
          </div>
        </div>
      )}

      <div
        className={`bg-white rounded-2xl shadow-lg border-2 p-8 text-center flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
          isPopular
            ? "border-gradient-to-r border-amber-400 shadow-amber-100"
            : "border-gray-200 hover:border-blue-300"
        }`}
      >
        {/* Plan header */}
        <div className="mb-6">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
              isPopular
                ? "bg-gradient-to-r from-amber-400 to-orange-400"
                : "bg-gradient-to-r from-blue-500 to-purple-500"
            }`}
          >
            {isPopular ? (
              <SparklesIcon className="w-8 h-8 text-white" />
            ) : (
              <BoltIcon className="w-8 h-8 text-white" />
            )}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h2>

          {/* Price display */}
          <div className="mb-4">
            <div className="flex items-baseline justify-center">
              <span className="text-4xl font-bold text-gray-900">
                Rp{Math.floor(monthlyEquivalent).toLocaleString("id-ID")}
              </span>
              <span className="text-lg text-gray-500 ml-1">/bulan</span>
            </div>

            {isYearly && (
              <div className="mt-2">
                <div className="text-sm text-gray-500">
                  Dibayar Rp{plan.price.toLocaleString("id-ID")} per tahun
                </div>
                {savings > 0 && (
                  <div className="text-sm text-green-600 font-medium">
                    Hemat Rp{Math.floor(savings).toLocaleString("id-ID")} per
                    tahun
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Features list */}
        <ul className="text-left space-y-4 mb-8 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <div
                className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 ${
                  feature.available
                    ? "bg-green-100 text-green-600"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <feature.icon className="w-3 h-3" />
              </div>
              <span
                className={`text-sm ${
                  feature.available
                    ? "text-gray-700"
                    : "text-gray-400 line-through"
                }`}
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="mt-auto">
          <CheckoutButton planCode={plan.code} />
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchPlans = async () => {
    try {
      setIsLoading(true);
      setError(false);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("API URL tidak dikonfigurasi");
      }

      const res = await fetch(`${apiUrl}/v1/plans`, {
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const responseJson = await res.json();
      setPlans(responseJson.data || []);
    } catch (error) {
      console.error("Error fetching plans:", error);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  if (isLoading) {
    return <PricingLoading />;
  }

  if (error) {
    return <PricingError onRetry={fetchPlans} />;
  }

  // Determine which plan should be marked as popular
  const popularPlanIndex = plans.length > 1 ? 1 : 0; // Usually the second plan or first if only one

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Section */}
        <header className="text-center mb-16">
          <div className="relative overflow-hidden bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-12 mb-8">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 opacity-5"></div>
            <div className="absolute top-0 right-0 -translate-y-4 translate-x-4 w-72 h-72 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-3xl opacity-10"></div>

            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <SparklesIcon className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Pilih Paket Pembelajaran Anda
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Mulai perjalanan belajar Anda hari ini dan tingkatkan keahlian
                dengan konten berkualitas tinggi
              </p>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="w-5 h-5 text-green-500" />
              <span>Jaminan 30 hari</span>
            </div>
            <div className="flex items-center gap-2">
              <StarIcon className="w-5 h-5 text-yellow-500" />
              <span>Rating 4.9/5</span>
            </div>
            <div className="flex items-center gap-2">
              <HeartIcon className="w-5 h-5 text-red-500" />
              <span>10k+ siswa aktif</span>
            </div>
          </div>
        </header>

        {/* Pricing Cards */}
        <main>
          {plans.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <SparklesIcon className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Paket Belum Tersedia
              </h3>
              <p className="text-gray-500">
                Paket pembelajaran sedang dalam tahap persiapan. Silakan kembali
                lagi nanti.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {plans.map((plan, index) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  isPopular={index === popularPlanIndex}
                />
              ))}
            </div>
          )}
        </main>

        {/* FAQ or additional info section */}
        <footer className="mt-20 text-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Butuh bantuan memilih paket?
            </h3>
            <p className="text-gray-600 mb-6">
              Tim dukungan kami siap membantu Anda menemukan paket yang tepat
              sesuai kebutuhan pembelajaran Anda.
            </p>
            <button className="inline-flex items-center px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors duration-200">
              <HeartIcon className="w-4 h-4 mr-2" />
              Hubungi Tim Dukungan
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
