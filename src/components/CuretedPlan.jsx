

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
/* =========================
   EVENT CATEGORIES DATA
========================= */
const categories = [
  {
    title: "Weddings",
    image:
      "https://shivanshresort.com/images/destination-wedding-banner.jpg",
  },
  {
    title: "Corporate Retreats",
    image:
      "https://shivanshresort.com/images/destination-wedding1.jpg",
  },
  {
    title: "Private Gigs",
    image:
      "https://shivanshresort.com/images/destination-wedding2.jpg",
  },
  {
    title: "Milestones",
    image:
      "https://shivanshresort.com/images/destination-wedding3.jpg",
  },
];

/* =========================
   COMPONENT
========================= */
const EventCategories = () => {
  const sectionRef = useRef(null);

  /* ===== SCROLL TRACKING ===== */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 20%"],
  });

  /* ===== ENTRY ANIMATION ===== */
  const fadeIn = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const scaleIn = useTransform(scrollYProgress, [0, 0.25], [0.96, 1]);

  /* ===== PARALLAX DEPTH ===== */
  const rawY = [
    useTransform(scrollYProgress, [0, 1], [60, -60]),
    useTransform(scrollYProgress, [0, 1], [40, -40]),
    useTransform(scrollYProgress, [0, 1], [40, -40]),
    useTransform(scrollYProgress, [0, 1], [60, -60]),
  ];

  const y = rawY.map((value) =>
    useSpring(value, { stiffness: 120, damping: 30 })
  );

  /* ===== HEADING MOTION ===== */
  const headingOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const headingY = useTransform(scrollYProgress, [0, 0.15], [30, 0]);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* ===== SECTION HEADING ===== */}
        <motion.h2
          style={{ opacity: headingOpacity, y: headingY }}
          className="mb-12 text-center text-3xl font-serif font-bold text-orange-500"
        >
          Curated Event Categories
        </motion.h2>

        {/* ===== CATEGORY CARDS ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item, index) => (
            <motion.div
              key={index}
              style={{
                y: y[index],
                opacity: fadeIn,
                scale: scaleIn,
              }}
              className="relative h-[320px] overflow-hidden rounded-2xl will-change-transform"
            >
              {/* Hover Wrapper */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="absolute inset-0 cursor-pointer"
              >
                {/* Image */}
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                {/* Title */}
                <div className="absolute bottom-4 left-1/2 w-full -translate-x-1/2 px-4 text-center">
                  <p className="text-sm font-semibold tracking-wide text-white drop-shadow-md">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default EventCategories;
