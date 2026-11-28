
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabaseClient } from "../supabase";
import { useState } from "react";
import { toast } from "@/components/ui/toast";

const Page = () => {
  const supabase = supabaseClient();
  const [userInfo, setUserInfo] = useState({
    email: "",
    password: "",
    username: "",
  });

  const handleUserInfo = (event) => {
    if (event.target.name === "email") {
      setUserInfo({ ...userInfo, email: event.target.value });
    }
    if (event.target.name === "password") {
      setUserInfo({ ...userInfo, password: event.target.value });
    }
    if (event.target.name === "username") {
      setUserInfo({ ...userInfo, username: event.target.value });
    }
  };

  const signup = async () => {
    const response = await supabase.auth.signUp({
      email: userInfo.email,
      password: userInfo.password,
    });

    if(response.error) {
      toast.add({
        title: "Try again",
        description: response.error.message,
        type: "error"
      });
      return;
    }

    const userId = response.data.user.id;

    await supabase.from("Profile").insert({
      id: userId,
      username: userInfo.username,
    });

    toast.add({
      title: "Welcome",
      description: "user created",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e5e7eb] px-4 py-10">

      <div className="w-full max-w-[380px]">

        {/* Sign Up Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-400/20 border border-gray-100 px-8 py-10 flex flex-col items-center">

          {/* Logo */}
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-3">
            Instagram
          </h1>

          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            Create an account
          </h2>

          <p className="text-sm text-gray-500 text-center mb-8">
            Sign up to see photos and videos from your friends.
          </p>

          {/* Input Fields */}
          <div className="w-full space-y-4">

            <Input
              placeholder="Email address"
              type="email"
              name="email"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.email}
              className="h-12 bg-gray-50 border-black-200 rounded-lg text-sm focus-visible:ring-2 focus-visible:ring-blue-400 text-black"
            />

            <Input
              placeholder="Username"
              name="username"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.username}
              className="h-12 bg-gray-50 border-black-200 rounded-lg text-sm focus-visible:ring-2 focus-visible:ring-blue-400 text-black"
            />

            <Input
              placeholder="Password"
              type="password"
              name="password"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.password}
              className="h-12 bg-gray-50 border-black-200 rounded-lg text-sm focus-visible:ring-2 focus-visible:ring-blue-400 text-black"
            />

          </div>

          {/* Sign Up Button */}
          <Button
            onClick={signup}
            className="w-full mt-6 h-11 bg-[#0095f6] hover:bg-[#1877f2] text-white font-semibold rounded-lg shadow-sm transition-all"
          >
            Create Account
          </Button>

          {/* Terms */}
          <p className="text-xs text-gray-400 text-center mt-6 leading-5">
            By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
          </p>

        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 mt-4 py-5 text-center">

          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#0095f6] font-bold hover:text-blue-700 transition"
            >
              Log in
            </a>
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
