"use client"; // Enables client-side features (required for camera access)

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {

  // Reference to the video element (camera stream)
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Stores camera error message (if permission denied)
  const [cameraError, setCameraError] = useState("");

  // Current mode (Photo / Short / Video / Live)
  const [mode, setMode] = useState("Short");

  // Selected media URL (image or video preview)
  const [media, setMedia] = useState<string | null>(null);

  // Type of selected media
  const [mediaType, setMediaType] = useState<"image" | "video" | null>(null);

  // Active CSS filter
  const [filter, setFilter] = useState("none");

  // Selected music file name
  const [musicName, setMusicName] = useState<string | null>(null);
  const router = useRouter();


  // Start camera when page loads
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" }, // Use back camera
          audio: true,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch {
        setCameraError("Camera permission needed");
      }
    };

    startCamera();
  }, []);


  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Hidden input for selecting image/video from gallery */}
      <input
        type="file"
        accept="image/*,video/*"
        id="galleryUpload"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const url = URL.createObjectURL(file);

          // Detect media type
          if (file.type.startsWith("image")) {
            setMediaType("image");
          } else if (file.type.startsWith("video")) {
            setMediaType("video");
          }

          setMedia(url); // Set preview
        }}
      />

      {/* Hidden input for selecting audio */}
      <input
        type="file"
        accept="audio/*"
        id="musicUpload"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          setMusicName(file.name);
        }}
      />

      {/* Live camera stream */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Display selected music */}
      {musicName && (
        <div className="absolute left-5 top-20 z-30 rounded-full bg-black/50 px-4 py-2 text-sm backdrop-blur">
          🎵 {musicName}
        </div>
      )}

      {/* Image preview */}
      {media && mediaType === "image" && (
        <img
          src={media}
          style={{ filter }}
          className="absolute inset-0 h-full w-full object-cover z-10"
        />
      )}

      {/* Video preview */}
      {media && mediaType === "video" && (
        <video
          src={media}
          autoPlay
          loop
          style={{ filter }}
          className="absolute inset-0 h-full w-full object-cover z-10"
        />
      )}

      {/* Remove selected media */}
      {media && (
        <button
          onClick={() => {
            setMedia(null);
            setMediaType(null);
          }}
          className="absolute left-5 top-20 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-2xl backdrop-blur"
        >
          ×
        </button>
      )}

      {/* Dark overlay for better UI contrast */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Top navigation bar */}
      <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between p-5">

        {/* Back button */}
        <a href="/" className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-2xl backdrop-blur">
          ×
        </a>

        {/* Music selector */}
        <label
          htmlFor="musicUpload"
          className="rounded-full bg-black/45 px-5 py-3 text-sm backdrop-blur cursor-pointer"
        >
          🎵 {musicName ? "Selected" : "Audio"}
        </label>

        {/* Duration placeholder */}
        <button className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-sm backdrop-blur">
          15
        </button>
      </div>

      {/* Right-side tool panel */}
      <div className="absolute right-4 top-1/3 z-20 flex flex-col gap-4 rounded-full bg-black/40 p-3 backdrop-blur">
        <button>🔄</button> {/* Switch camera */}
        <button>⏱</button> {/* Timer */}
        <button>✨</button> {/* Filters */}
        <button>1x</button> {/* Zoom */}
        <button>🧑‍🤝‍🧑</button> {/* Dual camera */}
      </div>

      {/* Camera error message */}
      {cameraError && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black text-center">
          <p className="text-zinc-400">{cameraError}</p>
        </div>
      )}

      {/* Bottom control panel */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-5">

        {/* Main controls */}
        <div className="mb-6 flex items-center justify-between">

          {/* Open gallery */}
          <label
            htmlFor="galleryUpload"
            className="flex flex-col items-center gap-2 cursor-pointer"
          >
            <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur" />
            <span className="text-sm font-semibold">Gallery</span>
          </label>

          {/* Record or Next button */}
          {media ? (
            <button
              onClick={() => router.push("/upload/edit")}
              className="rounded-full bg-white px-8 py-4 font-bold text-black"
         >
              Next
            </button>
          ) : (
            <button className="h-24 w-24 rounded-full border-4 border-white bg-red-500 shadow-[0_0_30px_rgba(255,255,255,0.35)]" />
          )}

          {/* Dual camera placeholder */}
          <button className="flex flex-col items-center gap-2">
            <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur" />
            <span className="text-sm font-semibold">Dual</span>
          </button>
        </div>

        {/* Filter selection bar */}
        <div className="absolute bottom-55 left-0 right-0 z-30 flex gap-3 overflow-x-auto px-4">
          {[
            { name: "Normal", value: "none" },
            { name: "Glow", value: "brightness(1.2)" },
            { name: "Soft", value: "contrast(1.1) saturate(1.2)" },
            { name: "Noir", value: "grayscale(1)" },
            { name: "Warm", value: "sepia(0.5)" },
            { name: "Cyber", value: "hue-rotate(180deg)" },
          ].map((f) => (
            <button
              key={f.name}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-full text-sm ${
                filter === f.value
                  ? "bg-white text-black"
                  : "bg-white/10 text-white"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        {/* Mode selector */}
        <div className="mx-auto flex max-w-md items-center justify-center gap-6 rounded-full bg-black/55 px-5 py-3 text-sm font-semibold backdrop-blur">
          {["Photo", "Short", "Video", "Live"].map((item) => (
            <button
              key={item}
              onClick={() => setMode(item)}
              className={
                mode === item
                  ? "rounded-full bg-white px-5 py-2 text-black"
                  : "text-zinc-400"
              }
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}