"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

type Message = {
  text?: string;
  sticker?: string;
  media?: string;
  mediaType?: "image" | "video" | "audio" | "file";
  fileName?: string;
  time?: string;
  me: boolean;
};

export default function ChatRoomPage() {
  // Chat messages
  const [messages, setMessages] = useState<Message[]>([
    { text: "Salom", me: false },
    { text: "Ishlayapman", me: true },
  ]);

  // Text input
  const [input, setInput] = useState("");

  // Media menu visibility
  const [showMenu, setShowMenu] = useState(false);

  // Sticker panel visibility
  const [showStickers, setShowStickers] = useState(false);

  // Bottom scroll reference
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Route params
  const params = useParams();
  const id = params.id;

  // Router for back button
  const router = useRouter();

  // Current message time
  const getTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Auto scroll when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle media upload
  const handleFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    mediaType: "image" | "video" | "audio" | "file"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);

    setMessages((prev) => [
      ...prev,
      {
        media: url,
        mediaType,
        fileName: file.name,
        me: true,
        time: getTime(),
      },
    ]);

    setShowMenu(false);
    e.target.value = "";
  };

  // Send text message
  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { text: input, me: true, time: getTime() },
    ]);

    setInput("");
    setShowStickers(false);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "ok 👍", me: false, time: getTime() },
      ]);
    }, 1000);
  };

  // Send sticker message
  const sendSticker = (sticker: string) => {
    setMessages((prev) => [
      ...prev,
      {
        sticker,
        me: true,
        time: getTime(),
      },
    ]);
  };

  return (
    <main
      onClick={() => setShowMenu(false)}
      className="relative flex h-screen flex-col overflow-hidden bg-[#0d0d1a] text-white"
    >
      {/* Chat background */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0d0d1a]">
        {/* Soft gradient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(120,45,160,0.22),transparent_35%),radial-gradient(circle_at_15%_20%,rgba(80,50,150,0.16),transparent_30%)]" />

        {/* Floating orbs */}
        <div className="absolute -top-20 right-[-80px] h-72 w-72 rounded-full bg-purple-500/10 blur-sm" />
        <div className="absolute left-[-60px] top-40 h-40 w-40 rounded-full bg-violet-400/10 blur-sm" />
        <div className="absolute bottom-24 right-10 h-24 w-24 rounded-full bg-fuchsia-500/15 blur-sm" />
        <div className="absolute bottom-[-80px] left-[-40px] h-64 w-64 rounded-full bg-indigo-500/10 blur-sm" />

        {/* Readability overlay */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.18),transparent_32%),radial-gradient(circle_at_80%_25%,rgba(236,72,153,0.14),transparent_28%),radial-gradient(circle_at_50%_95%,rgba(59,130,246,0.10),transparent_35%)]" />

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-black/30">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              ‹
            </button>

            <div className="h-11 w-11 rounded-full bg-white/10" />

            <div>
              <h1 className="font-semibold">User {id}</h1>
              <p className="text-xs text-emerald-400">online</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xl">
            <button>📞</button>
            <button>🎥</button>
            <button>⋮</button>
          </div>
        </div>
      </header>

      {/* Messages */}
      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col overflow-y-auto relative gap-4 px-4 pt-6 pb-6">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`w-fit max-w-[220px] break-words px-4 py-3 ${
              msg.me
                ? "ml-auto rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white"
                : "rounded-tr-3xl rounded-bl-3xl rounded-tl-md rounded-br-md bg-white/10 border border-white/10"
            }`}
          >
            {/* Text message */}
            {msg.text && <p>{msg.text}</p>}

            {/* Sticker message */}
            {msg.sticker && (
              <div className="text-5xl leading-none">{msg.sticker}</div>
            )}

            {/* Image message */}
            {msg.media && msg.mediaType === "image" && (
              <img
                src={msg.media}
                alt="uploaded"
                className="max-h-80 rounded-2xl object-cover"
              />
            )}

            {/* Video message */}
            {msg.media && msg.mediaType === "video" && (
              <video src={msg.media} controls className="max-h-80 rounded-2xl" />
            )}

            {/* Audio message */}
            {msg.media && msg.mediaType === "audio" && (
              <audio controls className="mt-2">
                <source src={msg.media} />
              </audio>
            )}

            {/* File message */}
            {msg.media && msg.mediaType === "file" && (
              <a
                href={msg.media}
                download
                className="block mt-2 text-blue-400 underline"
              >
                📄 {msg.fileName || "Download file"}
              </a>
            )}

            {/* Message time */}
            {msg.time && (
              <p className="mt-1 text-right text-[10px] text-zinc-300">
                {msg.time}
              </p>
            )}
          </div>
        ))}

        <div ref={bottomRef} />

        {/* Floating composer inside chat */}
        <div className="sticky bottom-4 mt-auto px-2">
          <div className="mx-auto flex w-full max-w-3xl items-center gap-2 rounded-[30px] bg-white/10 backdrop-blur-xl px-3 py-2 border border-white/10">
            {/* Plus button opens media menu */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
                setShowStickers(false);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-[18px] bg-transparent hover:bg-white/10"
            >
              <span className="text-2xl leading-none">+</span>
            </button>

            {/* Upload menu */}
            {showMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-14 left-0 flex flex-col gap-2 p-2 
bg-[#1a1a2e]/90 backdrop-blur-xl border border-white/10 
rounded-[30px] shadow-xl"
              >
                {/* Gallery: image or video */}
                <label
                  htmlFor="galleryUpload"
                  className="cursor-pointer px-3 py-2 rounded-xl text-sm text-zinc-200 hover:bg-white/10 transition"
                >
                  🖼 Gallery
                </label>

                {/* Music: audio only */}
                <label
                  htmlFor="audioUpload"
                  className="cursor-pointer px-3 py-2 rounded-xl text-sm text-zinc-200 hover:bg-white/10 transition"
                >
                  🎵 Music
                </label>

                {/* File: any document */}
                <label
                  htmlFor="fileUpload"
                  className="cursor-pointer px-3 py-2 rounded-xl text-sm text-zinc-200 hover:bg-white/10 transition"
                >
                  📄 File
                </label>
              </div>
            )}

            {/* Gallery input: image or video */}
            <input
              type="file"
              accept="image/*,video/*"
              id="galleryUpload"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                const type = file.type.startsWith("video") ? "video" : "image";
                handleFile(e, type);
              }}
            />

            {/* Audio input */}
            <input
              type="file"
              accept="audio/*"
              id="audioUpload"
              className="hidden"
              onChange={(e) => handleFile(e, "audio")}
            />

            {/* File input */}
            <input
              type="file"
              id="fileUpload"
              className="hidden"
              onChange={(e) => handleFile(e, "file")}
            />

            {/* Message input */}
            <input
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (showStickers) setShowStickers(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Message..."
              className="flex-1 bg-transparent outline-none text-sm px-2"
            />

            {/* Send button or sticker button */}
            {input.trim() ? (
              <button
                onClick={sendMessage}
                className="flex h-9 w-9 shrink-0 items-center justify-center bg-transparent text-white/70 hover:text-white transition"
              >
                ✈️
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowStickers(!showStickers);
                  setShowMenu(false);
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center bg-transparent text-white/70 hover:text-white transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7"
                >
                  {/* Sticker shape */}
                  <path d="M5 6.5C5 4.6 6.6 3 8.5 3h7C17.4 3 19 4.6 19 6.5v6.8c0 1-.4 1.9-1.1 2.6L14.9 19c-.7.7-1.6 1-2.6 1H8.5C6.6 20 5 18.4 5 16.5v-10z" />

                  {/* Fold */}
                  <path d="M13.5 20v-3.2c0-1.3 1-2.3 2.3-2.3H19" />

                  {/* Sparkle face */}
                  <path d="M9 10.5l.7.7.7-.7-.7-.7-.7.7z" />
                  <path d="M14 10.5l.7.7.7-.7-.7-.7-.7.7z" />
                  <path d="M9.5 14c1.4.9 3.6.9 5 0" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Sticker panel */}
      {showStickers && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-0 left-0 right-0 z-50 
bg-[#0d0d1a]/95 backdrop-blur-xl border-t border-white/10 
rounded-t-[20px] p-4"
        >
          <div className="grid grid-cols-5 gap-3 text-3xl">
            {["😀", "😂", "😍", "🔥", "😎", "🥶", "🤖", "👻", "🐱", "🍕"].map(
              (s, i) => (
                <button key={i} onClick={() => sendSticker(s)}>
                  {s}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </main>
  );
}