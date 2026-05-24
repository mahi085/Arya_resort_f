import React from "react";

const GalleryHero = () => {
  return (
    <section
      className="relative w-full h-[60vh] min-h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://shivanshresort.com/images/gallery-banner.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* Center Text */}
      <div className="relative z-10 text-center text-white px-4">
        {/* <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
          Gallery
        </h1> */}
      </div>
    </section>
  );
};

export default GalleryHero;
