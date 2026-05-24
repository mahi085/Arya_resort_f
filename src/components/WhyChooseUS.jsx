import React from "react";
import {
  Building2,
  PartyPopper,
  UtensilsCrossed,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: <Building2 size={32} />,
    title: "Luxury Marriage Hall",
    description:
      "Grand and beautifully designed spaces perfect for weddings, receptions, and memorable celebrations.",
  },

  {
    icon: <PartyPopper size={32} />,
    title: "Premium Event Experience",
    description:
      "From decorations to event arrangements, we create unforgettable celebrations with elegance.",
  },

  {
    icon: <UtensilsCrossed size={32} />,
    title: "Delicious Catering",
    description:
      "Enjoy premium food experiences with customized menus and delicious cuisine for your guests.",
  },

  {
    icon: <MapPin size={32} />,
    title: "Prime Location",
    description:
      "Conveniently located in Manjhanpur, Kaushambi, Uttar Pradesh for easy access and comfort.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-white to-orange-50">

      {/* decorative blur */}

      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-40"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-100 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* heading */}

        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-orange-500 font-semibold text-sm">
            Why Choose Arya Resort
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Experience Luxury & Celebration
          </h2>

          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mt-5"></div>

          <p className="max-w-2xl mx-auto mt-6 text-gray-600 text-lg">
            Arya Marriage Hall offers premium hospitality, beautiful
            event spaces, unforgettable experiences, and luxury
            celebrations crafted for your special moments.
          </p>

        </div>

        {/* cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="
              group
              relative
              bg-white/80
              backdrop-blur-lg
              p-8
              rounded-3xl
              shadow-lg
              border
              border-white
              overflow-hidden
              hover:-translate-y-4
              hover:shadow-2xl
              duration-500
              "
            >

              {/* hover gradient */}

              <div className="
              absolute
              inset-0
              bg-gradient-to-br
              from-orange-500
              to-yellow-500
              opacity-0
              group-hover:opacity-100
              duration-500
              "></div>

              <div className="relative z-10">

                <div
                  className="
                  h-20
                  w-20
                  rounded-2xl
                  bg-orange-100
                  text-orange-500
                  flex
                  items-center
                  justify-center
                  mx-auto
                  mb-6
                  group-hover:bg-white
                  group-hover:text-orange-500
                  duration-500
                  "
                >
                  {item.icon}
                </div>

                <h3 className="
                text-xl
                font-bold
                text-center
                text-gray-800
                mb-4
                group-hover:text-white
                duration-500
                ">
                  {item.title}
                </h3>

                <p className="
                text-sm
                text-center
                text-gray-600
                leading-7
                group-hover:text-white
                duration-500
                ">
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;