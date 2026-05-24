import React from "react";
import { motion } from "framer-motion";

const AboutHero = () => {
  return (
    <section className="relative h-[90vh] md:h-screen overflow-hidden">

      {/* Background Image */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000')",
        }}
      />

      {/* Dark overlay */}

      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}

      <div className="relative z-10 h-full flex items-center justify-center">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >

            {/* Heading */}

            <h1
              className="
              text-white
              font-extrabold
              leading-tight

              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              "
            >
              Arya Marriage Hall
              <br />

              <span className="text-orange-500">
                & Resort
              </span>

              <br />

              Manjhanpur, Kaushambi,
              <br />
              Uttar Pradesh
            </h1>

            {/* Subtitle */}

            <p
              className="
              text-white/90
              mt-8
              max-w-3xl
              mx-auto
              text-base
              md:text-xl
              leading-9
              "
            >
              Where dreams meet luxury and unforgettable
              celebrations begin. Experience elegance,
              premium hospitality, and magical wedding moments
              at Arya Marriage Hall & Resort.
            </p>

            {/* Buttons */}

            <div
              className="
              flex
              flex-col
              sm:flex-row
              justify-center
              gap-5
              mt-12
              "
            >

              <button
                className="
                px-10
                py-4
                rounded-xl
                bg-orange-500
                hover:bg-orange-600
                text-white
                font-semibold
                duration-300
                "
              >
                Explore Now
              </button>

              <button
                className="
                px-10
                py-4
                rounded-xl
                border-2
                border-white
                text-white
                hover:bg-white
                hover:text-black
                duration-300
                "
              >
                Book Your Event
              </button>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default AboutHero;