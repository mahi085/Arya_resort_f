
import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

const GuestStories = () => {
  const sectionRef = useRef(null);

  const stories = [
    {
      id: 1,
      text:
        "Our stay at Shivansh Resort was absolutely magical. The staff went above and beyond to make our anniversary special. The room was luxurious and the view was breathtaking.",
      author: "Priya & Rahul",
      location: "Delhi, India",
    },
    {
      id: 2,
      text:
        "The perfect getaway! The amenities were top-notch, especially the pool and the restaurant. We loved the peaceful atmosphere and the attention to detail.",
      author: "Sarah Jenkins",
      location: "London, UK",
    },
    {
      id: 3,
      text:
        "A truly unforgettable experience. The wedding arrangements were flawless, and our guests couldn't stop praising the venue. Highly recommended!",
      author: "Amit & Neha",
      location: "Mumbai, India",
    },
  ];

  /* ===== SCROLL TRACKING ===== */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 20%"],
  });

  /* ===== ENTRY (SCROLL-BASED) ===== */
  const fadeIn = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const scaleIn = useTransform(scrollYProgress, [0, 0.25], [0.96, 1]);

  /* ===== DEPTH Y TRANSFORMS ===== */
  const rawY1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rawY2 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const rawY3 = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const y1 = useSpring(rawY1, { stiffness: 120, damping: 30 });
  const y2 = useSpring(rawY2, { stiffness: 120, damping: 30 });
  const y3 = useSpring(rawY3, { stiffness: 120, damping: 30 });

  const yValues = [y1, y2, y3];

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ===== HEADING ===== */}
        <motion.div
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.15], [0, 1]),
            y: useTransform(scrollYProgress, [0, 0.15], [30, 0]),
          }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl font-bold text-orange-500 font-serif">
            Guest Stories
          </h2>
        </motion.div>

        {/* ===== STORIES GRID ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              style={{
                y: yValues[index],
                opacity: fadeIn,
                scale: scaleIn,
              }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-md text-center flex flex-col items-center will-change-transform"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-yellow-400 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 mb-6 italic leading-relaxed">
                “{story.text}”
              </p>

              {/* Author */}
              <div>
                <h4 className="font-bold text-gray-900">
                  {story.author}
                </h4>
                <p className="text-sm text-gray-500">
                  {story.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GuestStories;

