import React from "react";

const SimpleGallery = () => {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200",
      alt: "Wedding Stage",
    },

    {
      src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200",
      alt: "Marriage Decoration",
    },

    {
      src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200",
      alt: "Food & Catering",
    },

    {
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200",
      alt: "Wedding Celebration",
    },

    {
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200",
      alt: "Luxury Venue",
    },

    {
      src: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200",
      alt: "Marriage Hall",
    },

    {
      src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200",
      alt: "Outdoor Garden",
    },

    {
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200",
      alt: "Premium Event",
    },
  ];

  return (
    <section className="w-full py-24 bg-gradient-to-b from-white to-orange-50">

      <div className="max-w-7xl mx-auto px-4">

        {/* TITLE */}

        <div className="text-center mb-14">

          <span className="text-orange-500 uppercase tracking-[4px] font-semibold">
            Arya Resort Gallery
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Celebrate Beautiful Moments
          </h2>

          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mt-5"></div>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-base md:text-lg">
            Discover the elegance of Arya Marriage Hall & Resort in
            Manjhanpur, Kaushambi. Experience grand weddings,
            luxurious decorations, premium hospitality, and unforgettable memories.
          </p>

        </div>

        {/* GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {images.map((img, index) => (

            <div
              key={index}
              className="
              group
              relative
              overflow-hidden
              rounded-3xl
              shadow-lg
              h-[350px]
              cursor-pointer
              "
            >

              <img
                src={img.src}
                alt={img.alt}
                className="
                w-full
                h-full
                object-cover
                group-hover:scale-110
                duration-700
                "
              />

              {/* overlay */}

              <div
                className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/80
                via-black/10
                to-transparent
                opacity-0
                group-hover:opacity-100
                duration-500
                "
              />

              {/* text */}

              <div
                className="
                absolute
                bottom-6
                left-6
                text-white
                translate-y-10
                opacity-0
                group-hover:translate-y-0
                group-hover:opacity-100
                duration-500
                "
              >
                <h3 className="text-xl font-bold">
                  {img.alt}
                </h3>

                <p className="text-sm text-gray-200 mt-1">
                  Arya Marriage Hall
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default SimpleGallery;