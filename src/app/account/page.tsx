"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Subscription } from "@/types/subscription";
import { Suspense } from "react";

export default function AccountPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login");
      return;
    }

    if (user) {
      const fetchSubscription = async () => {
        try {
          const apiUrl = process.env.NEXT_PUBLIC_API_URL;
          if (!apiUrl) {
            throw new Error("API URL is not configured");
          }

          const res = await fetch(`${apiUrl}/v1/subscriptions/me`, {
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (!res.ok) {
            throw new Error("Failed to fetch subscription");
          }

          const responseJson = await res.json();
          setSubscription(responseJson.data || null);
        } catch (err) {
          console.error("Failed to fetch subscription:", err);
          setError(
            "Unable to load subscription details. Please try again later."
          );
        } finally {
          setLoading(false);
        }
      };

      fetchSubscription();
    }
  }, [user, authLoading, router]);

  if (authLoading || loading) {
    return (
      <Suspense
        fallback={
          <div className="text-center py-12 text-gray-600 text-lg">
            Loading account details...
          </div>
        }
      >
        <div className="flex min-h-[calc(100vh-200px)] items-center justify-center">
          <div className="text-center text-gray-600 text-lg">
            Loading account details...
          </div>
        </div>
      </Suspense>
    );
  }

  if (!user) {
    return null; // Will be redirected by useEffect
  }

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-200px)] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-6 sm:mb-8">
          My Account
        </h1>
        {error && (
          <p className="text-center text-sm text-red-600 mb-6" role="alert">
            {error}
          </p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* User Profile Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4">
              User Profile
            </h2>
            <div className="space-y-2 text-sm sm:text-base">
              <p>
                <strong className="font-medium">Name:</strong> {user.name}
              </p>
              <p>
                <strong className="font-medium">Email:</strong> {user.email}
              </p>
              <p>
                <strong className="font-medium">Joined Since:</strong>{" "}
                {new Date(user.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          {/* Subscription Status Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4">
              Subscription Status
            </h2>
            {subscription ? (
              <div className="space-y-2 text-sm sm:text-base">
                <p>
                  <strong className="font-medium">Plan:</strong>{" "}
                  {subscription.plan.name}
                </p>
                <p>
                  <strong className="font-medium">Status:</strong>{" "}
                  <span
                    className={`font-semibold ${
                      subscription.status === "active"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {subscription.status.charAt(0).toUpperCase() +
                      subscription.status.slice(1)}
                  </span>
                </p>
                {subscription.status === "active" && (
                  <p>
                    <strong className="font-medium">Valid Until:</strong>{" "}
                    {new Date(subscription.expires_at).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-gray-600 text-sm sm:text-base">
                You don&apos;t have an active subscription.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
