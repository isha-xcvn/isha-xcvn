"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function Contact() {
  const router = useRouter();

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-amber-700 py-8 px-6 rounded-lg shadow-lg flex flex-col items-center gap-4 text-center">
        <p className="font-bold text-3xl">Contact</p>
        <p className="text-lg break-all">
          Gmail: trishaamor.dicampong@hcdc.edu.ph
        </p>
        <button
          onClick={() => router.back()}
          className="bg-amber-400 text-gray-900 py-2 px-6 rounded-full shadow hover:bg-amber-300 transition-colors"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
