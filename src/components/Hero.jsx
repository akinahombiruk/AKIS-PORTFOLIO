import { motion } from "framer-motion";
import profile from "../assets/profile.png";
import { FiArrowUpRight } from "react-icons/fi";

function Hero() {
  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-6 py-16 min-h-[85vh] flex items-center"
    >
      {/* 
        CHANGE 1: Changed grid columns on desktop from 2 equal sizes to a 
        60% text / 40% photo split (lg:grid-cols-[1.2fr_0.8fr]) 
      */}
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] items-center gap-12 w-full">

        {/* Left Section (Text content) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[4px] text-[#b08f7a] text-sm">
            Hey, I'm
          </p>

          <h1 className="heading-font text-7xl md:text-[110px] leading-[0.9] mt-4">
            Akinahom Biruk
          </h1>

          <h2 className="text-2xl text-[#b08f7a] mt-4">
            Software Developer
          </h2>

          <h2 className="text-2xl text-[#b08f7a]">
            UI/UX Enthusiast
          </h2>

          <p className="mt-8 text-gray-600 leading-8 max-w-lg">
            I design and build clean, user-friendly digital experiences
            that solve real problems and create meaningful impact.
          </p>

          <div className="flex gap-4 mt-10">
            <a
              href="https://github.com/akinahombiruk"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#d7c5b8] px-8 py-4 rounded-xl flex items-center gap-2"
            >
              View My Work
              <FiArrowUpRight />
            </a>

            {/* <button className="border border-[#d7c5b8] px-8 py-4 rounded-xl">
              Download CV
            </button> */}
          </div>
        </motion.div>

        {/* Right Section (Image container) */}
        {/* 
          CHANGE 2: Added max-w-md (maximum width) and mx-auto to center it, 
          preventing the container from inflating too large on big screens.
        */}
        <div className="relative max-w-md mx-auto w-full aspect-[4/5] lg:aspect-auto lg:h-[550px]">

          {/* Background Shape */}
          <div className="absolute inset-0 bg-[#f2ece7] rounded-t-full"></div>

          {/* 
            CHANGE 3: Reduced the hardcoded height constraint from h-[700px] down to h-[550px].
            Combined with 'object-top', your head stays uncropped while the photo shrinks nicely.
          */}
          <img
            src={profile}
            alt="Akinahom"
            className="relative z-10 h-full w-full object-cover object-top rounded-t-full shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;