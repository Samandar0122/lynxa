import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-purple-500">
      
      <h1 className="text-5xl font-bold drop-shadow-[0_0_25px_rgba(168,85,247,0.8)]">
        TechFlow
      </h1>

      <p className="mt-4 text-zinc-400 text-lg">
        Share engineering projects. Get real feedback.
      </p>

      <Link
  href="/upload"
  className="mt-8 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition"
>
  Join Now
</Link>

    </div>
  );
}