import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
const faqs = [
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Check-in time is from 2:00 PM and check-out time is until 11:00 AM.",
  },
  {
    question: "Is there parking available at the resort?",
    answer:
      "Yes, complimentary parking is available for all guests at the resort.",
  },
  {
    question: "Do you offer airport transportation?",
    answer:
      "Yes, airport pickup and drop services are available on request.",
  },
  {
    question: "Are pets allowed at Shivansh Resort?",
    answer:
      "Unfortunately, pets are not allowed at the resort premises.",
  },
  {
    question: "Is breakfast included in the stay?",
    answer:
      "Yes, a complimentary breakfast is included with all room bookings.",
  },
];
const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-orange-500 mb-12">
          Frequently Asked Questions
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#f7efeb] rounded-xl px-5 py-4 cursor-pointer shadow-sm"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <p className="font-medium text-gray-800">
                    {faq.question}
                  </p>
                  <FiChevronDown
                    className={`text-xl transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </div>
                {activeIndex === index && (
                  <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
          {/* RIGHT: Illustration */}
          <div className="flex justify-center">
            <img
              src="https://shivanshresort.com/images/gallery/img-7.jpg"
              alt="Hotel Reception"
              className="max-w-full rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default FAQSection;



