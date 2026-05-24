import React from "react";
import {
  Crown,
  Sparkles,
  Gem,
  PartyPopper,
} from "lucide-react";

const packages = [
  {
    icon: <Sparkles size={34} />,
    title: "Classic Wedding",
    price: "₹1,49,000",
    desc: "Perfect for elegant traditional weddings with premium arrangements.",
    featured: false,
  },

  {
    icon: <Gem size={34} />,
    title: "Elegant Wedding",
    price: "₹1,99,000",
    desc: "Premium celebration experience with enhanced décor and hospitality.",
    featured: false,
  },

  {
    icon: <Crown size={34} />,
    title: "Royal Wedding",
    price: "₹2,35,000",
    desc: "Grand royal wedding celebration with luxury décor & premium services.",
    featured: true,
  },

  {
    icon: <PartyPopper size={34} />,
    title: "Radiant Day",
    price: "₹99,999",
    desc: "Perfect for Haldi, Mehendi, Engagement and daytime functions.",
    featured: false,
  },
];

const WeddingPackages = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#fffaf4] to-orange-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <p className="uppercase tracking-[5px] text-orange-500 font-semibold">
            Arya Marriage Hall
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-[#861414]">
            Wedding Packages
          </h2>

          <div className="w-20 h-1 bg-orange-500 rounded-full mx-auto mt-4"></div>

          <p className="max-w-2xl mx-auto text-gray-600 mt-5 text-base">
            Choose your dream wedding package and create unforgettable memories with luxury celebrations.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {packages.map((item, index) => (

            <div
              key={index}
              className="
              relative
              rounded-[28px]
              overflow-hidden
              shadow-lg
              hover:shadow-2xl
              hover:-translate-y-2
              duration-500
              h-full
              "
            >

              {/* Featured badge */}

              {item.featured && (

                <div className="
                absolute
                top-4
                right-4
                bg-white
                text-orange-500
                text-xs
                font-bold
                px-3
                py-1
                rounded-full
                z-10
                ">
                  Most Popular
                </div>

              )}

              <div
                className={`
                h-full
                flex
                flex-col
                p-6
                ${
                  item.featured
                  ? "bg-gradient-to-b from-orange-500 to-orange-600 text-white"
                  : "bg-white"
                }
                `}
              >

                {/* Icon */}

                <div
                  className={`
                  h-20
                  w-20
                  rounded-full
                  flex
                  items-center
                  justify-center
                  mx-auto
                  mb-5

                  ${
                    item.featured
                    ? "bg-white text-orange-500"
                    : "bg-orange-100 text-orange-500"
                  }
                  `}
                >
                  {item.icon}
                </div>

                {/* Title */}

                <h3
                  className={`
                  text-2xl
                  font-bold
                  text-center
                  h-[75px]

                  ${
                    item.featured
                    ? "text-white"
                    : "text-[#8b1111]"
                  }
                  `}
                >
                  {item.title}
                </h3>

                {/* Price */}

                <div
                  className={`
                  text-center
                  text-3xl
                  font-bold
                  mt-3

                  ${
                    item.featured
                    ? "text-yellow-200"
                    : "text-orange-600"
                  }
                  `}
                >
                  {item.price}
                </div>

                {/* Description */}

                <p
                  className={`
                  text-center
                  text-sm
                  leading-7
                  mt-5
                  mb-6

                  ${
                    item.featured
                    ? "text-white/90"
                    : "text-gray-600"
                  }
                  `}
                >
                  {item.desc}
                </p>

                {/* Button */}

                <button
                  className={`
                  mt-auto
                  w-full
                  py-3
                  rounded-full
                  font-bold
                  transition
                  duration-300

                  ${
                    item.featured
                    ? "bg-white text-orange-600 hover:bg-orange-100"
                    : "bg-gradient-to-r from-red-600 to-yellow-500 text-white hover:scale-105"
                  }
                  `}
                >
                  Book Now
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default WeddingPackages;