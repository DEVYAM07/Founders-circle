"use client";
import { useState } from "react";
import LoginForm from "../components/login";
import SignupForm from "../components/signup";

export default function AuthCard() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-1">Join Founders Circle</h2>
      <p className="text-gray-500 text-sm mb-6">
        Get started with your founder journey today
      </p>

      {/* Toggle Tabs */}
      <div className="flex mb-6 border border-gray-300 rounded overflow-hidden">
        <button
          type="button"
          className={`w-1/2 py-2 text-sm font-medium transition ${
            isLogin ? "bg-white text-blue-600 font-semibold" : "bg-gray-100 text-gray-600"
          }`}
          onClick={() => setIsLogin(true)}
        >
          Login
        </button>
        <button
          type="button"
          className={`w-1/2 py-2 text-sm font-medium transition ${
            !isLogin ? "bg-white text-blue-600 font-semibold" : "bg-gray-100 text-gray-600"
          }`}
          onClick={() => setIsLogin(false)}
        >
          Sign Up
        </button>
      </div>

      {isLogin ? <LoginForm /> : <SignupForm />}
    </div>
  );
}
