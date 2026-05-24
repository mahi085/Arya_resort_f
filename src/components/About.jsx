import React from "react";
import { motion } from "framer-motion";

const About = () => {

  const imageVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: [0.3, 1, 0.36, 1],
      },
    }),
  };

  const textContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.02,
      },
    },
  };

  const letter = {
    hidden: {
      opacity: 0,
      y: 10,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  // Updated Content

  const title = "Welcome to Arya Marriage Hall";

  const para1 =
    "Located in Manjhanpur, Kaushambi, Uttar Pradesh, Arya Marriage Hall is a premium destination created for unforgettable celebrations. We offer elegant spaces and a luxurious environment for weddings, receptions, family events, and memorable gatherings.";

  const para2 =
    "At Arya Marriage Hall, we believe every celebration deserves perfection. Our dedicated team works passionately to create beautiful experiences through excellent hospitality, stylish décor, and exceptional service.";

  const para3 =
    "Whether you are planning a grand wedding, a special family event, or a memorable celebration, Arya Marriage Hall provides the ideal venue with comfort, beauty, and premium facilities for every occasion.";

  return (
    <section className="py-24 bg-[#f8f9fa] overflow-hidden">

      <div className="max-w-7xl mx-auto px-4">

        <div className="flex flex-col lg:flex-row items-center gap-12">

          {/* LEFT IMAGE SECTION */}

          <div className="w-full lg:w-1/2 flex gap-4 items-center">

            <div className="w-1/2 flex flex-col gap-4">

              <motion.img
                custom={1}
                variants={imageVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200"
                alt="Wedding Hall"
                className="rounded-3xl shadow-xl object-cover w-full h-[300px]"
              />

              <motion.img
                custom={2}
                variants={imageVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200"
                alt="Food"
                className="rounded-3xl shadow-xl object-cover w-full h-[220px]"
              />

            </div>

            <div className="w-1/2 flex flex-col gap-4 mt-[-40px]">

              <motion.img
                custom={3}
                variants={imageVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200"
                alt="Decoration"
                className="rounded-3xl shadow-xl object-cover w-full h-[220px]"
              />

              <motion.img
                custom={4}
                variants={imageVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200"
                alt="Event"
                className="rounded-3xl shadow-xl object-cover w-full h-[280px]"
              />

            </div>

          </div>

          {/* RIGHT CONTENT */}

          <div className="w-full lg:w-1/2">

            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-3 block"
            >
              About Arya Resort
            </motion.span>

            <motion.h2
              variants={textContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-extrabold text-[#F05E09] mb-6"
            >
              {title.split("").map((char, i) => (
                <motion.span key={i} variants={letter}>
                  {char}
                </motion.span>
              ))}
            </motion.h2>

            <div className="text-gray-600 text-sm md:text-base space-y-4 leading-7">

              <p>{para1}</p>

              <p>{para2}</p>

              <p>{para3}</p>

            </div>

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: .95,
              }}
              className="
              mt-8
              bg-orange-500
              hover:bg-orange-600
              text-white
              px-8
              py-4
              rounded-full
              font-semibold
              shadow-lg
              "
            >
              Explore More
            </motion.button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;