import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react";

const Hero = () => {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2000",
      title: "Beautiful Garden Wedding",
      subtitle: "Natural Elegance Awaits",
    },

    {
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2000",
      title: "Luxury Marriage Hall",
      subtitle: "Celebrate Every Moment",
    },

    {
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000",
      title: "Premium Arya Resort",
      subtitle: "Create Memories Forever",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
        style={{
          backgroundImage: `url(${slides[current].image})`,
        }}
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* decorations */}
      <div className="absolute top-28 left-10 h-24 w-24 border border-yellow-400 rounded-full opacity-30 hidden md:block"></div>

      <div className="absolute bottom-36 right-20 h-28 w-28 border border-yellow-400 rounded-full opacity-30 hidden md:block"></div>

      {/* content */}

      <div className="relative z-20 h-full flex items-center justify-center text-center px-4">

        <div className="max-w-7xl">

          <motion.h1
            key={slides[current].title}
            initial={{
              opacity:0,
              y:50
            }}
            animate={{
              opacity:1,
              y:0
            }}
            transition={{
              duration:.8
            }}
            className="
            text-white
            font-bold
            text-4xl
            sm:text-5xl
            md:text-7xl
            lg:text-8xl
            leading-tight"
          >
            {slides[current].title}
          </motion.h1>

          <motion.p
            key={slides[current].subtitle}
            initial={{
              opacity:0,
              y:30
            }}
            animate={{
              opacity:1,
              y:0
            }}
            transition={{
              delay:.2
            }}
            className="
            mt-8
            text-yellow-300
            text-xl
            md:text-3xl"
          >
            {slides[current].subtitle}
          </motion.p>

          <motion.button
            whileHover={{
              scale:1.05
            }}
            whileTap={{
              scale:.95
            }}
            className="
            mt-10
            bg-orange-500
            hover:bg-orange-600
            px-8
            py-4
            rounded-2xl
            text-white
            font-semibold
            text-lg
            flex
            items-center
            gap-3
            mx-auto
            shadow-2xl"
          >
            <Calendar />
            Book Now
          </motion.button>

        </div>

      </div>

      {/* LEFT BUTTON */}

      <button
        onClick={prevSlide}
        className="
        absolute
        left-3
        md:left-8
        top-1/2
        -translate-y-1/2
        z-30
        p-4
        rounded-full
        bg-white/20
        backdrop-blur-md
        text-white
        hover:bg-orange-500
        duration-300"
      >
        <ChevronLeft size={35}/>
      </button>

      {/* RIGHT BUTTON */}

      <button
        onClick={nextSlide}
        className="
        absolute
        right-3
        md:right-8
        top-1/2
        -translate-y-1/2
        z-30
        p-4
        rounded-full
        bg-white/20
        backdrop-blur-md
        text-white
        hover:bg-orange-500
        duration-300"
      >
        <ChevronRight size={35}/>
      </button>

      {/* indicators */}

      <div className="
      absolute
      bottom-8
      left-1/2
      -translate-x-1/2
      flex
      gap-3
      z-30">

        {slides.map((_,index)=>(

          <button
            key={index}
            onClick={()=>setCurrent(index)}
            className={`
            h-3
            rounded-full
            duration-300
            ${
              current===index
              ? "w-10 bg-orange-500"
              : "w-3 bg-white"
            }
            `}
          />
        ))}

      </div>

    </section>
  );
};

export default Hero;