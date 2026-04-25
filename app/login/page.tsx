export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#09071a] to-black" />
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-pink-500/20 blur-[120px]" />
      </div>

      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <a
            href="/"
            className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent"
          >
            Lynxa
          </a>

          <h2 className="mt-6 text-2xl font-semibold">Welcome back</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Sign in to continue building, sharing, and growing.
          </p>

          <div className="mt-6 space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none"
            />

            <button className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 font-medium transition hover:opacity-90">
              Log in
            </button>

            <button className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-medium transition hover:bg-white/10">
              Continue with Google
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-zinc-400">
            Don’t have an account? <span className="text-white">Sign up</span>
          </p>
        </div>
      </div>
    </main>
  );
}