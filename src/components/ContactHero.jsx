import React from "react";

const ContactHero = () => {
  return (
    <section
      className="relative w-full h-[620px] pt-30 flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://shivanshresort.com/images/contact-banner.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* Centered Title */}
      <h1 className="relative z-10  text-white text-[42px] font-semibold tracking-wide">
        Contact us
      </h1>
    </section>
  );
};

export default ContactHero;
