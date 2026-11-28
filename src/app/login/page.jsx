
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { supabaseClient } from "../supabase";
import { useState } from "react";

const Page = () => {
  const supabase = supabaseClient();
  const [userInfo, setUserInfo] = useState({ email: "", password: "" });

  const handleUserInfo = (event) => {
    if (event.target.name === "email") {
      setUserInfo({ ...userInfo, email: event.target.value });
    }
    if (event.target.name === "password") {
      setUserInfo({ ...userInfo, password: event.target.value });
    }
  };

  const login = async () => {
    const response = await supabase.auth.signInWithPassword({
      email: userInfo.email,
      password: userInfo.password,
    });
    console.log(response);
  };

  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e5e7eb] px-4 py-10">

      <div className="w-full max-w-[380px]">

        {/* Login Card */}
        <div className="bg-beige rounded-2xl shadow-xl shadow-gray-400/20 border border-gray-100 px-8 py-10 flex flex-col items-center">

          {/* Logo */}
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-3">
            Instagram
          </h1>

          <p className="text-sm text-gray-500 mb-8">
            Log in to connect with friends
          </p>

          {/* Inputs */}
          <div className="w-full space-y-4">

            <Input
              name="email"
              type="email"
              placeholder="Email address"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.email}
              className="h-12 bg-gray-50 border-black-200 rounded-lg text-sm focus-visible:ring-2 focus-visible:ring-blue-400 text-black"
            />

            <Input
              name="password"
              type="password"
              placeholder="Password"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.password}
              className="h-12 bg-gray-50 border-black-200 rounded-lg text-sm focus-visible:ring-2 focus-visible:ring-blue-400 text-black"
            />

          </div>

          {/* Login */}
          <Button
            onClick={login}
            className="w-full mt-6 h-11 bg-[#0095f6] hover:bg-[#1877f2] text-white font-semibold rounded-lg shadow-sm transition-all"
          >
            Log in
          </Button>

          

     
        </div>

        {/* Sign Up Card */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 mt-4 py-5 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <button
              onClick={() => router.push("/sign-up")}
              className="text-[#0095f6] font-bold hover:text-blue-700 transition"
            >
              Sign up
            </button>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-8">
          © 2026 Instagram UI Design
        </p>

      </div>
    </div>
  );
};

export default Page;
