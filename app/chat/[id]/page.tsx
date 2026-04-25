"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";

type Message = {
  text?: string;
  media?: string;
  mediaType?: "image" | "video" | "audio" | "file";
  fileName?: string;
  time?: string;
  me: boolean;
};

export default function ChatRoomPage() {
  const [messages, setMessages] = useState<Message[]>([
    { text: "Salom", me: false },
    { text: "Ishlayapman", me: true },
  ]);

  const [input, setInput] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const params = useParams();
  const id = params.id;
  const router = useRouter();
  const getTime = () => {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }; 

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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


  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([...messages, { text: input, me: true, time: getTime() }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "ok 👍", me: false, time: getTime() },
      ]);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-[#050508] text-white relative overflow-hidden">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.18),transparent_32%),radial-gradient(circle_at_80%_25%,rgba(236,72,153,0.14),transparent_28%),radial-gradient(circle_at_50%_95%,rgba(59,130,246,0.10),transparent_35%)]" />
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/55 px-4 py-3 backdrop-blur-2xl">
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
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-6 pb-28">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-[75%] px-4 py-3 rounded-3xl ${
              msg.me
                ? "ml-auto bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white"
                : "bg-white/10 border border-white/10"
              }`}
      >
              {msg.text && <p>{msg.text}</p>}

              {msg.media && msg.mediaType === "image" && (
                <img
                  src={msg.media}
                  alt="uploaded"
                  className="max-h-80 rounded-2xl object-cover"
                />
              )}
              {msg.media && msg.mediaType === "video" && (
                <video
                  src={msg.media}
                  controls
                  className="max-h-80 rounded-2xl"
                />
            )}
              {msg.media && msg.mediaType === "audio" && (
                  <audio controls className="mt-2">
                    <source src={msg.media} />
                  </audio>
            )}
              {msg.media && msg.mediaType === "file" && (
                <a
                  href={msg.media}
                  download
                  className="block mt-2 text-blue-400 underline"
             >
                  📄 {msg.fileName || "Download file"}
                </a>
            )}
            {msg.time && ( 
              <p className="mt-1 text-right text-[10px] text-zinc-300">
                {msg.time}
              </p>
              )}
          </div>

          ))}
        <div ref={bottomRef} />
      </section>

      {/* Composer */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/60 px-4 py-3 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          {/* PLUS */}
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            +
          </button>

          {showMenu && (
            <div className="absolute bottom-16 left-4 flex flex-col gap-2 rounded-2xl bg-black/80 p-3 backdrop-blur-xl border border-white/10">
    
              <label 
                htmlFor="imageUpload" 
                className="cursor-pointer">
                  📷 Photo
              </label>

              <label 
                htmlFor="videoUpload"
                className="cursor-pointer">
                  🎥 Video
              </label>

              <label 
                htmlFor="audioUpload" 
                className="cursor-pointer">
                  🎵 Music
              </label>

              <label 
                htmlFor="fileUpload" 
                className="cursor-pointer">
                  📄 File
              </label>

            </div>
     )}

          <input
            type="file"
            accept="image/*"
            id="imageUpload"
            className="hidden"
            onChange={(e) => handleFile(e, "image")}
          />

          <input
            type="file"
            accept="video/*"
            id="videoUpload"
            className="hidden"
            onChange={(e) => handleFile(e, "video")}
           />

          <input
            type="file"
            accept="audio/*"
            id="audioUpload"
            className="hidden"
            onChange={(e) => handleFile(e, "audio")}
          />

          <input
            type="file"
            id="fileUpload"
            className="hidden"
            onChange={(e) => handleFile(e, "file")}
          />

          {/* INPUT */}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
          }}
            placeholder="Message..."
            className="flex-1 rounded-full bg-white/10 px-4 py-3 text-sm outline-none"
           />

          {/* SEND / VOICE */}
          <button
            onClick={input.trim() ? sendMessage : undefined}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition"
       >
            {input.trim() ? "➤" : "🎙"}
          </button>
        </div>
      </footer>
    </main>
  );
}