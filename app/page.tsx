import Image from "next/image";



export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="flex justify-center items-center uppercase text-center text-primary font-family-base text-2xl p-10">
        <p>"Feel confident every day. Premium comfort, <br /> the best choices curated just for you."</p>
      </div>
      {/* Hero Section */}
      <section className="relative w-full flex flex-row justify-center overflow-hidden0">

        {/* Хүрээтэй, бөөрөнхий булантай зураг */}
        <div className="mb-8 rounded-2xl border-4 border-accent">
          <Image
            src="/tsunxx.jpg"
            alt="Hero Image"
            width={230}
            height={70}
            className="absolute transform -translate-x-85 scale-75 transition-all z-10 opacity-60">
          </Image>
          <Image
            src="/tsamtsnii-poster.jpeg"
            alt="Hero Image"
            width={230}
            height={70}
            className="absolute transform -translate-x-50 scale-90 transition-all z-20 opacity-80"

          />
          <Image
            src="/srock-poster.jpeg"
            alt="Hero Image"
            width={230}
            height={70}
            className="relative z-30 transform scale-110 transition-all"

          />
          <Image
            src="/office-pants.png"
            alt="Hero Image"
            width={230}
            height={70}
            className="absolute transform translate-x-50 scale-90 transition-all z-20 opacity-80"

          />
          <Image
            src="/office-pants.png"
            alt="Hero Image"
            width={230}
            height={70}
            className="absolute transform translate-x-64 scale-75 transtion-all z-10 opacity-60"

          />

        </div>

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

      </section>
    </main>
  );
}

