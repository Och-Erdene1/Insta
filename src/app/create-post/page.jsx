
"use client";

import { Input } from "@/components/ui/input";
import { useState } from "react";
import { supabaseClient } from "../supabase";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

const Page = () => {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [uploadedImgUrl, setUploadedImgUrl] = useState(null);

  const supabase = supabaseClient();
  const router = useRouter()

  const handleFile = async (e) => {
    console.log(e.target.files[0]);
    setFile(e.target.file);
    const response = await supabase.storage
      .from("POST_IMAGES")
      .upload(`images/${e.target.files[0].name}`, e.target.files[0]);

    const { data } = supabase.storage
      .from("POST_IMAGES")
      .getPublicUrl(`images/${e.target.files[0].name}`);
    setUploadedImgUrl(data.publicUrl);
  };

  const handleCaption = (e) => setCaption(e.target.value);

  const handlePost = async () => {
    const response = await supabase.from("posts").insert({
      ImageUrl: uploadedImgUrl,
      caption: caption,
    });
    console.log(response);
    if (response.success) {
      toast.add({
        description: "Success",
        type: "success",
      });
      router.push("/")
    } else {
      toast.add({
        description: "Error try again",
        type: "error",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] px-4 py-10">

      {/* Header */}
      <div className="mx-auto mb-8 max-w-4xl">
        <h1 className="text-2xl font-bold text-gray-900">
          Create new post
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Share your moments with the world.
        </p>
      </div>

      {/* Create Post Card */}
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 className="font-semibold text-gray-800">
            New post
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2">

          {/* Image Upload */}
          <div className="flex min-h-[400px] items-center justify-center bg-[#f8f8f8] p-6">

            <div className="w-full text-center">

              {file ? (
                <div className="relative">
                  <img
                    src={URL.createObjectURL(file)}
                    className="mx-auto max-h-[450px] w-full rounded-xl object-contain"
                  />
                </div>
              ) : (
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-white p-8 transition hover:border-pink-400">

                  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-pink-50">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-pink-500"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="m21 15-5-5L5 21" />
                    </svg>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-800">
                    Upload your photo
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    Choose a photo to share with your followers
                  </p>

                  <div className="mt-6">
                    <Input
                      type={"file"}
                      accept="image/*"
                      onChange={(e) => handleFile(e)}
                      className="max-w-[230px] cursor-pointer text-sm"
                    />
                  </div>

                </div>
              )}

            </div>
          </div>

          {/* Caption Area */}
          <div className="flex flex-col">

            {/* User Profile */}
            <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-5">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-sm font-bold text-gray-700">
                  
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  you
                </h3>
                <p className="text-xs text-gray-400">
                  Share something interesting...
                </p>
              </div>

            </div>

            {/* Caption Input */}
            <div className="flex-1 p-6">

              <Textarea
                placeholder="Write a caption..."
                value={caption}
                onChange={(e) => handleCaption(e)}
                className="min-h-[220px] resize-none border-none bg-transparent text-sm leading-7 shadow-none focus-visible:ring-0"
              />

              <div className="flex justify-end border-b border-gray-100 pb-4">
                <span className="text-xs text-gray-400">
                  {caption.length}/2,200
                </span>
              </div>

              {/* Options */}
              <div className="mt-5 space-y-5">
              </div>

            </div>

            {/* Post Button */}
            <div className="border-t border-gray-100 p-6">

              <Button
                onClick={handlePost}
                className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 py-6 text-base font-semibold text-white shadow-md transition hover:opacity-90"
              >
                Share post
              </Button>

              <p className="mt-3 text-center text-xs text-gray-400">
                Share your moments with your community.
              </p>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default Page;
