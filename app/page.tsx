export default function Home() {
  const stories = ["S", "A", "M", "L", "N", "X"];

  const shorts = [
    { id: 1, title: "Fast car moment", user: "SpeedLab", views: "12K" },
    { id: 2, title: "Funny short build", user: "NeoMaker", views: "8.4K" },
    { id: 3, title: "AI robot test", user: "Spar-X", views: "21K" },
    { id: 4, title: "Mini drone lift", user: "CyberLab", views: "9K" },
  ];

  const videos = [
    {
      id: 1,
      title: "Building a smart control panel",
      user: "AuroraLab",
      views: "12.4K views • 5 hours ago",
    },
    {
      id: 2,
      title: "Arduino rail sensor prototype",
      user: "MetroTech",
      views: "8.1K views • 9 hours ago",
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--primary)] transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <a href="/" className="text-2xl font-bold">
            Lynxa
          </a>

          <div className="hidden flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-400 md:block">
            Search videos, people, stories...
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="rounded-xl border border-white/15 px-4 py-2 text-sm text-zinc-200"
            >
              Log in
            </a>

            <a
              href="/upload"
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black"
            >
              Upload
            </a>

            <a
              href="/profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm font-bold"
            >
              S
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-28 pt-5">
        {/* Stories */}
        <section className="mb-6 flex gap-4 overflow-x-auto pb-2">
          {stories.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#111]">
                <div className="absolute inset-0 rounded-full border border-white/20" />

                <div className="absolute inset-0 rounded-full border-2 border-white shadow-[0_0_14px_rgba(255,255,255,0.45)]" />

                <span className="relative z-10 text-sm font-bold">{item}</span>
              </div>

              <p className="text-xs text-zinc-500">Story</p>
            </div>
      ))}
        </section>

        {/* Shorts */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Shorts</h2>
            <button className="text-sm text-zinc-400">View all</button>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {shorts.map((short) => (
              <article
                key={short.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]"
      >
                <div className="relative h-56 md:h-64 bg-[#151515]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_50%)]" />
                  <div className="absolute inset-0 flex items-center justify-center text-3xl">
                   ▶
                  </div>

                  {/* TIME */}
                  <div className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-1 text-xs">
                    0:{20 + short.id}
                  </div>
                </div>

                {/* INFO */}
                <div className="p-3">
                  <p className="text-sm font-semibold line-clamp-2">
                    {short.title}
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full border border-white/40 bg-white/10"></div>
                    <p className="text-xs text-zinc-400">{short.user}</p>
                  </div>
                </div>
              </article>
           ))}
          </div>
        </section>

        {/* Long videos */}
        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-bold">Recommended</h2>

          <div className="space-y-8">
            {videos.map((video) => (
              <article key={video.id}>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]">
                  <div className="relative aspect-video bg-[#151515]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07),transparent_40%)]" />
                    <div className="absolute inset-0 flex items-center justify-center text-5xl">
                      ▶
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex gap-3">
                  <div className="h-11 w-11 rounded-full border-2 border-white/70 bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.12)]" />

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{video.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      {video.user} • {video.views}
                    </p>
                  </div>

                  <button className="text-2xl text-zinc-400">⋮</button>
                </div>
              </article>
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
          <a href="/chat">💬</a>
          <a href="/profile">👤</a>
        </div>
      </nav>
    </main>
  );
}