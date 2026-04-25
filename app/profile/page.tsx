export default function ProfilePage() {
  const posts = [
    {
      id: 1,
      type: "Featured Build",
      title: "Prototype control system",
      meta: "2 days ago",
    },
    {
      id: 2,
      type: "Image",
      title: "Sensor board concept",
      meta: "5 days ago",
    },
    {
      id: 3,
      type: "Short",
      title: "Motor speed test",
      meta: "1 week ago",
    },
    {
      id: 4,
      type: "Video",
      title: "AI robotics preview",
      meta: "2 weeks ago",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#09071a] to-black" />
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-pink-500/20 blur-[120px]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:28px_28px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <a
            href="/"
            className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent"
          >
            Lynxa
          </a>

          <div className="flex items-center gap-3">
            <a
              href="/upload"
              className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-medium"
            >
              Upload
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Profile hero */}
        <section className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl">
          {/* Banner */}
          <div className="relative h-40 bg-gradient-to-r from-purple-600/20 via-pink-500/10 to-cyan-500/20">
            <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-purple-500/20 blur-[90px]" />
            <div className="absolute right-10 top-4 h-32 w-32 rounded-full bg-cyan-500/20 blur-[90px]" />
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
          </div>

          <div className="relative px-6 pb-6">
            <div className="-mt-12 flex flex-col gap-6 md:flex-row md:items-start">
              {/* Avatar */}
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-black bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 text-3xl font-bold">
                S
              </div>

              {/* User info */}
              <div className="flex-1">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
                  <h1 className="text-3xl font-bold">Samandar</h1>
                  <p className="text-zinc-400">@samandar</p>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-300">
                    Robotics Builder
                  </span>
                </div>

                <p className="mt-3 max-w-2xl text-sm text-zinc-300">
                  Builder, creator, and future-focused engineer sharing projects,
                  experiments, videos, and ideas on Lynxa.
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-zinc-300">
                    Robotics
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-zinc-300">
                    AI
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-zinc-300">
                    Engineering
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button className="rounded-xl border border-white/15 px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/10">
                  Edit profile
                </button>
                <button className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-medium">
                  Follow
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4 text-center">
                <p className="text-2xl font-bold">12</p>
                <p className="mt-1 text-sm text-zinc-400">Builds</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/30 p-4 text-center">
                <p className="text-2xl font-bold">2.4K</p>
                <p className="mt-1 text-sm text-zinc-400">Followers</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/30 p-4 text-center">
                <p className="text-2xl font-bold">98</p>
                <p className="mt-1 text-sm text-zinc-400">Build Score</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="mt-8">
          <div className="mb-5 flex gap-3 overflow-x-auto pb-2">
            <button className="rounded-full bg-white px-4 py-2 text-sm text-black">
              Builds
            </button>
            <button className="rounded-full bg-white/10 px-4 py-2 text-sm text-zinc-300">
              Videos
            </button>
            <button className="rounded-full bg-white/10 px-4 py-2 text-sm text-zinc-300">
              Shorts
            </button>
            <button className="rounded-full bg-white/10 px-4 py-2 text-sm text-zinc-300">
              Images
            </button>
            <button className="rounded-full bg-white/10 px-4 py-2 text-sm text-zinc-300">
              Saved
            </button>
          </div>

          {/* Featured build + grid */}
          <div className="space-y-6">
            <article className="overflow-hidden rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="relative aspect-[16/7] bg-gradient-to-br from-purple-500/20 via-[#0d0d18] to-cyan-500/20">
                <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-zinc-300">
                  Featured Build
                </div>

                <div className="absolute inset-0 flex items-center justify-center text-5xl">
                  ▶
                </div>
              </div>

              <div className="bg-black/50 p-5">
                <h2 className="text-2xl font-semibold">Prototype control system</h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Featured project • 2 days ago
                </p>
              </div>
            </article>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {posts.slice(1).map((post) => (
                <article
                  key={post.id}
                  className="overflow-hidden rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-xl"
                >
                  <div className="relative aspect-video bg-gradient-to-br from-cyan-500/20 via-[#0d0d18] to-purple-500/20">
                    <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-zinc-300">
                      {post.type}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center text-4xl">
                      {post.type === "Image" ? "🖼" : "▶"}
                    </div>
                  </div>

                  <div className="bg-black/50 p-4">
                    <h3 className="text-lg font-semibold">{post.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{post.meta}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}