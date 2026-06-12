import profile from "../assets/profile1.jpg";
import { FiArrowUpRight } from "react-icons/fi";

function Hero() {
  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-6 py-16"
    >
      <div className="grid lg:grid-cols-2 items-center gap-12">

        {/* Left */}

        <div>

          <p className="uppercase tracking-[4px] text-[#b08f7a] text-sm">
            Hey, I'm
          </p>

          <h1 className="heading-font text-7xl md:text-[110px]
leading-[0.9] mt-4">
            Akinahom Biruk
          </h1>

          <h2 className="text-2xl text-[#b08f7a] mt-4">
            Software Developer
          </h2>

          <h2 className="text-2xl text-[#b08f7a]">
            UI/UX Enthusiast
          </h2>

          <p className="mt-8 text-gray-600 leading-8 max-w-lg">
            I design and build clean,
            user-friendly digital experiences
            that solve real problems and
            create meaningful impact.
          </p>

          <div className="flex gap-4 mt-10">

            <button className="bg-[#d7c5b8] px-8 py-4 rounded-xl flex items-center gap-2">
              View My Work
              <FiArrowUpRight />
            </button>

            <button className="border border-[#d7c5b8] px-8 py-4 rounded-xl">
              Download CV
            </button>

          </div>

        </div>

        {/* Right */}

        <div className="relative">

          <div className="absolute inset-0 bg-[#f2ece7] rounded-t-full"></div>

       <img
  src={profile}
  alt="Akinahom"
  className="relative z-10 h-[700px] w-full object-cover rounded-t-full shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
/>

        </div>

      </div>
    </section>
  );
}

export default Hero;