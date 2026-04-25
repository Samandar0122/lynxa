"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ChatPage() {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const onlineUsers = [
    { name: "Ali", status: "online" },
    { name: "Sardor", status: "online" },
    { name: "Samandar", status: "online" },
    { name: "Neo", status: "busy" },
    { name: "Lynx", status: "online" },
  ];

  const chats = [
    {
      name: "User 1",
      message: "Hey, how are you?",
      time: "2m",
      unread: 2,
      safe: true,
    },
    {
      name: "User 2",
      message: "Project idea looks good.",
      time: "12m",
      unread: 1,
      safe: true,
    },
    {
      name: "User 3",
      message: "Can we create a room?",
      time: "1h",
      unread: 0,
      safe: false,
    },
  ];

  const rooms = [
    { title: "Friends Room", members: "12 members" },
    { title: "Creators Talk", members: "34 members" },
  ];

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      {/* Background glow */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(80,120,255,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_35%)]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-fuchsia-400 to-purple-500 bg-clip-text text-transparent">
                Messages
              </h1>
              <p className="mt-1 text-sm text-zinc-400">
                Stay connected with your network
              </p>
            </div>

            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xl">
              +
            </button>
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chats..."
            className="w-full mt-4 rounded-2xl bg-white/5 border border-white/10 px-5 py-3 text-sm outline-none backdrop-blur focus:border-fuchsia-500/40 transition"
          />
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 pb-28 pt-6">
        {/* Online users */}
        <section className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Online now</h2>
            <span className="text-sm text-zinc-500">5 active</span>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {onlineUsers.map((user, index) => (
              <div key={index} className="min-w-[72px] text-center">
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#1b1b25] to-[#0d0d0f] shadow-[0_0_20px_rgba(120,120,255,0.10)]">
                  <span className="font-bold">{user.name[0]}</span>

                  <span
                    className={`absolute bottom-1 right-1 h-3 w-3 rounded-full border-2 border-black ${
                      user.status === "online"
                        ? "bg-emerald-400"
                        : "bg-yellow-400"
                    }`}
                  />
                </div>

                <p className="mt-2 truncate text-xs text-zinc-300">
                  {user.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety card */}
        <section >
        </section>

        {/* Rooms */}
        <section>
        </section>

        {/* Direct messages */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Messages</h2>
            <button className="text-sm text-zinc-500">Requests</button>
          </div>

          <div className="space-y-3">
            {chats.map((chat, i) => (
              <div
                key={i}
                onClick={() => router.push(`/chat/${i + 1}`)}
                className="flex items-center justify-between p-4 mt-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition cursor-pointer"
              >
    
              {/* LEFT */}
              <div className="flex items-center gap-3">
      
              {/* Avatar */}
              <div className="relative">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  {chat.name[0]}
                </div>

                {/* online dot */}
                <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-black"></span>
              </div>

              {/* Text */}
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium">{chat.name}</p>

                  {chat.safe && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">
                      safe
                    </span>
                )}
                </div>

                <p className="text-sm text-zinc-400">{chat.message}</p>
              </div>

            </div>

            {/* RIGHT */}
            <div className="text-right">
              <p className="text-xs text-zinc-400">{chat.time}</p>

              {chat.unread > 0 && (
                <div className="mt-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-fuchsia-500 text-white text-xs px-1">
                  {chat.unread}
                </div>
           )}
            </div>

          </div>
        ))}
          </div>
        </section>
      </div>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/90 px-4 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-md items-center justify-between text-xl">
          <a href="/">🏠</a>
          <a href="/shorts">🎬</a>
          <a
            href="/upload"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl text-black"
          >
            +
          </a>
          <a href="/chat" className="text-white">
            💬
          </a>
          <a href="/profile">👤</a>
        </div>
      </nav>
    </main>
  );
}