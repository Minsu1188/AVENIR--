import Image from "next/image";



export default function Home() {
  return (
    <main className="min-h-screen ">
      <div className="flex justify-center items-center uppercase text-center text-primary font-family-base text-2xl p-10">
        <p>"Feel confident every day. Premium comfort, <br /> the best choices curated just for you."</p>
      </div>
      {/* Hero Section */}
      <section className="relative w-full h-500px flex items-center justify-center overflow-hidden">

        <div className="relative flex items-center justify-center w-full h-full">

          {/* 1. Хамгийн арын зүүн (z-10) */}
          {/* <Image
            src="/office-pants.png"
            alt="Image 1"
            width={230}
            height={350}
            className="absolute transform -translate-x-75 scale-75 opacity-60 z-10 transition-all rounded-2xl border-2 border-accent/30"
          /> */}

          {/* 2. Дунд талын зүүн (z-20) */}
          {/* <Image
            src="/tsamtsnii-poster.jpeg"
            alt="Image 2"
            width={230}
            height={350}
            className="absolute transform -translate-x-37.5 scale-90 opacity-80 z-20 transition-all rounded-2xl border-4 border-accent/50"
          /> */}

          {/* 3. ГОЛЫН ЗУРАГ (z-30) - Энэ нь 'relative' байж бусдыгаа төвлөрүүлнэ */}
          {/* <Image
            src="/srock-poster.jpeg"
            alt="Hero Image"
            width={230}
            height={350}
            className="relative z-30 transform scale-110 shadow-2xl rounded-2xl border-4 object-contain border-accent"
          /> */}

          {/* 4. Дунд талын баруун (z-20) */}
          {/* <Image
            src="/tsunxx.jpg"
            alt="Image 4"
            width={230}
            height={350}
            className="absolute transform translate-x-37.5 scale-90 opacity-80 z-20 transition-all rounded-2xl border-4 border-accent/50"
          /> */}

          {/* 5. Хамгийн арын баруун (z-10) */}
          {/* <Image
            src="/office-pants.png"
            alt="Image 5"
            width={230}
            height={350}
            className="absolute transform translate-x-75 scale-75 opacity-60 z-10 transition-all rounded-2xl border-2 border-accent/30"
          /> */}

        </div>
      </section>

      <div>
        {/* Том үсгээр бичсэн, голлуулсан гарчиг */}
        {/* <h1 className="font-heading text-primary text-4xl md:text-6xl uppercase tracking-widest leading-tight max-w-3xl">
            Өдөр бүр өөртөө <br /> итгэлтэй байгаарай
          </h1> */}

        {/* Тайлбар текст */}
        {/* <p className="font-body text-primary/80 mt-6 max-w-lg text-lg">
            Зөвхөн танд зориулсан дээд зэргийн тав тухыг <br /> бид бүрдүүллээ.
          </p> */}

        {/* Товчлуур */}
        {/* <button className="mt-10 bg-accent text-secondary px-8 py-3 rounded-full font-bold uppercase tracking-wide hover:opacity-90 transition-all">
            Shop Now
          </button> */}

      </div>
    </main>
  );
}

