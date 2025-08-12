"use client";
import FounderProfile from "../components/founderprofileform"; // Fix this casing

export default function ProfilePage() {

  return (
    <div className="min-h-screen bg-[#f9fafb] flex items-center justify-center px-4 py-12">
      <div className="bg-white shadow-xl rounded-xl w-full max-w-2xl p-10">
        <FounderProfile />
      </div>
    </div>
  );
}