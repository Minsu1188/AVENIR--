import Image from "next/image";



export default function Home() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center bg-[#02040a] text-white">
      <div className="relative text-center px-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 md:w-300 h-150 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

        <h1 className="relative text-white text-3xl md:text-5xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.2] drop-shadow-2xl">
          <span className="opacity-90">
            "Feel confident every day. <br /> 
            <span >Premium comfort</span>, the best choices curated just for you."
          </span>
        </h1>

        <div className="mt-10 relative">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-all hover:-translate-y-0.5 active:scale-95">
            Shop Now!
          </button>
        </div>

      </div>
    </main>
  );
}
  

