"use client";

import { Plan } from "@/types/plan";
import CheckoutButton from "@/components/CheckoutButton";
import { Suspense } from "react";

async function getPlans(): Promise<Plan[]> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error("API URL is not configured");
  }

  const res = await fetch(`${apiUrl}/v1/plans`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch plans");
  }

  const responseJson = await res.json();
  return responseJson.data || [];
}

export default async function PricingPage() {
  const plans = await getPlans();

  return (
    <Suspense
      fallback={
        <div className="text-center py-12 text-gray-600 text-lg">
          Loading plans...
        </div>
      }
    >
      <div className="bg-gray-50 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-base sm:text-lg text-center text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto">
            Start learning and enhance your skills today.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 sm:gap-8">
            {plans.length === 0 ? (
              <p className="text-center text-gray-600 col-span-full">
                No plans available at the moment.
              </p>
            ) : (
              plans.map((plan) => (
                <div
                  key={plan.id}
                  className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md p-6 sm:p-8 text-center flex flex-col transition-all duration-200"
                >
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">
                    {plan.name}
                  </h2>
                  <p className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                    ${plan.price.toLocaleString("en-US")}
                    <span className="text-base sm:text-lg font-normal text-gray-500">
                      /{plan.code === "monthly" ? "month" : "year"}
                    </span>
                  </p>
                  <ul className="text-left space-y-2 text-gray-600 text-sm sm:text-base mb-6 flex-grow">
                    <li className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-2 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Access to all courses
                    </li>
                    <li className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-2 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Premium content
                    </li>
                    <li className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-2 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Priority support
                    </li>
                  </ul>
                  <CheckoutButton planCode={plan.code} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Suspense>
  );
}
