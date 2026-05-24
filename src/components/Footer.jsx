import React from "react";
import {
  Heart,
  MapPin,
  Phone,
  Mail,
  Clock3,
  Award,
  Users,
  Camera,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#faf7f2] pt-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* LEFT */}

          <div>

            <div className="flex items-center gap-4">

              <div
                className="
                h-20 w-20 rounded-3xl
                bg-gradient-to-r
                from-[#8b1111]
                to-[#d68a00]
                flex items-center justify-center
                text-white shadow-lg
                "
              >
                <Heart size={38} />
              </div>

              <div>

                <h2
                  className="
                  text-3xl md:text-4xl font-bold
                  bg-gradient-to-r
                  from-[#8b1111]
                  to-[#d68a00]
                  bg-clip-text text-transparent
                "
                >
                  Arya Marriage Hall & Resort
                </h2>

                <p className="text-gray-500 mt-1">
                  Where Dreams Come True
                </p>

              </div>

            </div>

            <p className="mt-8 text-gray-600 leading-8">
              Creating unforgettable wedding experiences with
              luxury, elegance and hospitality. Celebrate your
              special moments with Arya Marriage Hall located in
              Manjhanpur, Kaushambi.
            </p>

            {/* Newsletter */}

            <div className="mt-10">

              <h3 className="text-2xl font-bold text-[#8b1111] mb-4">
                Stay Updated
              </h3>

              <div className="flex flex-col sm:flex-row gap-4">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="
                  flex-1 px-5 py-4
                  rounded-full
                  border
                  outline-none
                  bg-white
                  "
                />

                <button
                  className="
                  px-6 py-4
                  rounded-full
                  text-white
                  font-semibold
                  bg-gradient-to-r
                  from-[#8b1111]
                  to-[#d68a00]
                  flex items-center justify-center gap-2
                  "
                >
                  Subscribe
                  <ArrowRight size={18}/>
                </button>

              </div>

            </div>

          </div>

          {/* CONTACT */}

          <div>

            <h2 className="text-3xl font-bold text-[#8b1111] mb-8">
              Contact Us
            </h2>

            <div className="space-y-5">

              {[
                {
                  icon:<MapPin size={24}/>,
                  title:"Arya Marriage Hall",
                  text:"Manjhanpur, Kaushambi Uttar Pradesh, India"
                },

                {
                  icon:<Phone size={24}/>,
                  title:"Call Us",
                  text:"+91 7523801073 / +91 7523801074"
                },

                {
                  icon:<Mail size={24}/>,
                  title:"Email",
                  text:"aryamarriagehallandresort@gmail.com"
                },

                {
                  icon:<Clock3 size={24}/>,
                  title:"Support",
                  text:"24/7 Event Support"
                }

              ].map((item,index)=>(

                <div
                  key={index}
                  className="
                  flex gap-4
                  bg-white
                  rounded-3xl
                  p-5
                  shadow-sm
                  "
                >

                  <div
                    className="
                    h-14 w-14
                    rounded-2xl
                    bg-gradient-to-r
                    from-[#8b1111]
                    to-[#d68a00]
                    text-white
                    flex items-center justify-center
                    "
                  >
                    {item.icon}
                  </div>

                  <div>

                    <h4 className="font-bold text-lg text-[#8b1111]">
                      {item.title}
                    </h4>

                    <p className="text-gray-600 text-sm mt-1">
                      {item.text}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* WHY US */}

          <div>

            <h2 className="text-3xl font-bold text-[#8b1111] mb-8">
              Why Choose Us
            </h2>

            <div className="space-y-5">

              {[
                {
                  icon:<Award size={24}/>,
                  title:"Award Winning",
                  text:"Best Venue 2024"
                },

                {
                  icon:<Users size={24}/>,
                  title:"500+ Weddings",
                  text:"Happy Couples"
                },

                {
                  icon:<Camera size={24}/>,
                  title:"Professional",
                  text:"Photo & Video"
                }

              ].map((item,index)=>(

                <div
                  key={index}
                  className="
                  flex items-center gap-4
                  bg-white
                  p-5
                  rounded-3xl
                  shadow-sm
                  "
                >

                  <div
                    className="
                    h-14 w-14
                    rounded-2xl
                    bg-gradient-to-r
                    from-[#8b1111]
                    to-[#d68a00]
                    text-white
                    flex items-center justify-center
                    "
                  >
                    {item.icon}
                  </div>

                  <div>

                    <h4 className="font-bold text-lg text-[#8b1111]">
                      {item.title}
                    </h4>

                    <p className="text-gray-500">
                      {item.text}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div
        className="
        mt-16
        py-6
        text-center
        text-white
        bg-gradient-to-r
        from-[#8b1111]
        to-[#d68a00]
        "
      >
        © 2025 Arya Marriage Hall & Resort. Designrd by Pinweb Private Limited.
      </div>

    </footer>
  );
};

export default Footer;