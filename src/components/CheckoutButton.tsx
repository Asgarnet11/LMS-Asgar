"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface CheckoutButtonProps {
  planCode: string;
}

export default function CheckoutButton({ planCode }: CheckoutButtonProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    if (!user) {
      router.push("/auth/login");
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Your session is invalid. Please log in again.");
        router.push("/auth/login");
        return;
      }

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        alert("Server configuration error. Please try again later.");
        return;
      }

      const response = await fetch(`${apiUrl}/v1/subscriptions/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ plan_code: planCode }),
      });

      if (response.ok) {
        const responseJson = await response.json();
        window.location.href = responseJson.data.redirect_url;
      } else {
        const errorData = await response.json();
        alert(`Checkout failed: ${errorData.error || "Please try again."}`);
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("An error occurred. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={isLoading}
      className="w-full mt-auto bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-75"
      aria-label={isLoading ? "Processing checkout" : "Select plan"}
    >
      {isLoading ? "Processing..." : "Select Plan"}
    </button>
  );
}
