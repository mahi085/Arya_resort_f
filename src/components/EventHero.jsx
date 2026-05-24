import React from "react";
const EventHero = () => {
  return (
    <section
      className="relative w-full h-[60vh] min-h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://shivanshresort.com/images/destination-wedding-banner.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45"></div>
      {/* Center Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-wide mb-3">
          Events
        </h1>
        <p className="max-w-xl mx-auto text-sm md:text-lg text-white/90">
          Celebrate life’s most special moments with elegance, luxury, and
          unforgettable experiences
        </p>
      </div>
    </section>
  );
};

export default EventHero;
