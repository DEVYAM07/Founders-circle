"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function FounderProfile() {
  const [name, setName] = useState("");
  const [companyOrUniversity, setCompanyOrUniversity] = useState("");
  const [idea, setIdea] = useState("");
  const [interest, setInterest] = useState("");
  const router = useRouter();

  const handleSubmit = async () => {
    try {
      const response = await axios.post("/api/profile", {
        name,
        companyOrUniversity,
        idea,
        interest,
      });

      if (response.status === 201) {
        alert("Profile created successfully!");
        router.push(`/chat?name=${encodeURIComponent(name)}`); // 👈 pass name to /chat route on general any name, encodeURIcomponent is used to make the name acc to the format of the url if something is missing in it  
      } else {  
        alert("Something went wrong.");
      }
    } catch (err: any) {
      console.error("Profile submission error:", err);
      alert("Error submitting profile");
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] flex items-center justify-center px-4 py-12">
      <div className="bg-white shadow-2xl rounded-xl w-full max-w-xl p-10">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Complete Your Founder Profile
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Let others know about you
        </p>

        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2 placeholder-gray-600 text-gray-800 focus:outline-none focus:ring focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Company or University"
            value={companyOrUniversity}
            onChange={(e) => setCompanyOrUniversity(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2 placeholder-gray-600 text-gray-800 focus:outline-none focus:ring focus:ring-blue-500"
          />

          <textarea
            placeholder="Describe your startup idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded px-4 py-2 placeholder-gray-600 text-gray-800 focus:outline-none focus:ring focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Field(s) of Interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2 placeholder-gray-600 text-gray-800 focus:outline-none focus:ring focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded font-semibold hover:opacity-90 transition"
        >
          Complete Setup
        </button>
      </div>
    </div>
  );
}
