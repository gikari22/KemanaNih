export default function HeroSection() {
  return (
    <section className="
            flex
            min-h-screen
            flex-col
            items-center
            justify-center
            px-6
            text-center
            bg-cover
            bg-center
            bg-no-repeat"
            style={{ 
                backgroundImage: "url('/images/hero.jpg')",
                }}>

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10"> 
            <span className="mb-6 rounded-full border px-4 py-2 text-sm">
            🔥 2.840 penjelajah aktif hari ini
            </span>

            <h1 className="max-w-4xl text-6xl font-bold leading-tight">
            Temukan Event, Trip, dan Pengalaman Terbaik di Indonesia
            </h1>

            <p className="mt-6 max-w-2xl text-gray-600">
            Cari destinasi, event, guide lokal, dan pengalaman nyata dari seluruh Indonesia.
            </p>

            <div className="mt-10 flex w-full max-w-3xl rounded-2xl border bg-white p-3 shadow-lg">

            <input
                type="text"
                placeholder="Mau ke mana hari ini?"
                className="flex-1 px-4 text-black placeholder:text-gray-400 outline-none"
            />

            <button className="rounded-xl bg-black px-6 py-3 text-white">
                Cari
            </button>

            </div>

        </div>
    </section>
  );
}