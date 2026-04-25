"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadEditPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState("Public");
  const [category, setCategory] = useState("General");
  const [edited, setEdited] = useState(false);
  const [allowComments, setAllowComments] = useState(true);
  const [showLikes, setShowLikes] = useState(true);
  const [saveToProfile, setSaveToProfile] = useState(true);
  const router = useRouter();

return (
    <main className="min-h-screen text-white relative overflow-hidden">
      
      {/* Soft background gradient */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.15),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(236,72,153,0.10),transparent_40%)]" />
      
      {/* Page content */}
      <div className="mx-auto max-w-2xl">
        
        {/* Page header */}
        <div className="mb-6">
          <a href="/upload" className="text-sm text-zinc-400">
            ← Back
          </a>

          <h1 className="mt-4 text-3xl font-bold">Post details</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Add title, description, and choose who can see your content.
          </p>
        </div>

        {/* Publish content */}
        <div className="mx-auto max-w-2xl px-4 py-6 space-y-6">
          {/* Selected media preview */}
          <div className="overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl">
            <div className="flex items-center justify-between px-4 pb-3">
              <div>
                <p className="text-sm font-semibold">Selected media</p>
                <p className="text-xs text-zinc-500">Preview before publishing</p>
              </div>

              <button className="rounded-full bg-white/10 px-4 py-2 text-xs">
              Change
              </button>
            </div>

            {/* Media thumbnail placeholder */}
            <div className="aspect-video w-full bg-black/40 flex items-center justify-center text-zinc-500">
              Media preview
            </div>
          </div>

          {/* Title field */}
          <div className="mb-4">
            <p className="mb-2 text-xs text-zinc-500">Title</p>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your post a title..."
              className="w-full rounded-2xl bg-black/40 px-4 py-4 text-lg font-semibold outline-none placeholder:text-zinc-600 focus:ring-2 focus:ring-white/20"
            />
          </div>

          {/* Description field */}
          <div className="mb-4">
            <p className="mb-2 text-xs text-zinc-500">Description</p>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell people about your content..."
              className="min-h-[120px] w-full rounded-2xl bg-black/40 px-4 py-4 text-sm outline-none placeholder:text-zinc-600 focus:ring-2 focus:ring-white/20"
            />
          </div>
          
          {/* Category */}
          <div className="mt-2">
            <p className="mb-2 text-xs text-zinc-500">Category</p>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {["General", "Tech", "Lifestyle", "Education", "Fun", "Gaming"].map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={
                    category === item
                      ? "px-4 py-2 rounded-full bg-white text-black text-sm"
                      : "px-4 py-2 rounded-full bg-white/10 text-white text-sm"
                  }
                >
                  {item}
                </button>
         ))}
            </div>
          </div>

          {/* Edited content */}
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Edited content</p>
              <p className="text-xs text-zinc-500">
                Mark if this content was edited or AI-assisted
              </p>
            </div>

            <button
              onClick={() => setEdited(!edited)}
              className={`relative h-6 w-11 rounded-full transition ${
                edited ? "bg-white" : "bg-white/20"
             }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-black transition ${
                  edited ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
          
          {/* AI Assist */}
<div className="mt-5 rounded-3xl bg-white/5 backdrop-blur-xl p-4">
  <div className="flex items-center justify-between">
    <div>
      <p className="text-sm font-semibold">AI Assist</p>
      <p className="text-xs text-zinc-500">
        Generate title, description and hashtags
      </p>
    </div>

    <button
      onClick={() => {
        setTitle("🔥 Amazing moment you need to see");
        setDescription("This content shows something unique and interesting. Don't miss it!");
      }}
      className="rounded-full bg-white px-4 py-2 text-sm text-black"
    >
      Generate
    </button>
  </div>

  {/* Suggested hashtags */}
  <div className="mt-3 flex flex-wrap gap-2">
    {["#viral", "#trending", "#lynxa", "#fyp"].map((tag) => (
      <span
        key={tag}
        className="rounded-full bg-white/10 px-3 py-1 text-xs"
      >
        {tag}
      </span>
    ))}
  </div>
</div>

{/* Publish settings */}
<div className="mt-5 space-y-3">

  {/* Comments */}
  <div className="flex items-center justify-between">
    <p className="text-sm">Allow comments</p>
    <button
      onClick={() => setAllowComments(!allowComments)}
      className={`h-6 w-11 rounded-full ${allowComments ? "bg-white" : "bg-white/20"}`}
    >
      <div
        className={`h-4 w-4 rounded-full bg-black transition ${
          allowComments ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  </div>

  {/* Likes */}
  <div className="flex items-center justify-between">
    <p className="text-sm">Show likes</p>
    <button
      onClick={() => setShowLikes(!showLikes)}
      className={`h-6 w-11 rounded-full ${showLikes ? "bg-white" : "bg-white/20"}`}
    >
      <div
        className={`h-4 w-4 rounded-full bg-black transition ${
          showLikes ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  </div>

  {/* Save */}
  <div className="flex items-center justify-between">
    <p className="text-sm">Save to profile</p>
    <button
      onClick={() => setSaveToProfile(!saveToProfile)}
      className={`h-6 w-11 rounded-full ${saveToProfile ? "bg-white" : "bg-white/20"}`}
    >
      <div
        className={`h-4 w-4 rounded-full bg-black transition ${
          saveToProfile ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  </div>

</div>

          {/* Visibility */}
          <div className="mt-4">
            <p className="mb-2 text-sm text-zinc-400">Visibility</p>

            <div className="grid grid-cols-3 gap-2">
              {["Public", "Friends", "Private"].map((item) => (
                <button
                  key={item}
                  onClick={() => setVisibility(item)}
                  className={
                    visibility === item
                      ? "rounded-2xl bg-white px-3 py-3 text-sm text-black"
                      : "rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm"
                  }
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

{/* Publish button */}
<button
  onClick={() => {
    alert("Post published");
    router.push("/");
  }}
  className="mt-6 w-full rounded-2xl bg-white py-3 font-bold text-black"
>
  Publish
</button>
        </div>
      </div>
    </main>
  );
}