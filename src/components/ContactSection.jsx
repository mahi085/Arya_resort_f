import React from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, BookOpen, MessageSquare } from "lucide-react";
const inputMotion = {
  rest: {
    y: 0,
    boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
  },
  hover: {
    y: -6,
    boxShadow: "0px 12px 28px rgba(0,0,0,0.15)",
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  focus: {
    y: -8,
    boxShadow: "0px 18px 40px rgba(0,0,0,0.22)",
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};
const ContactSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full py-20 bg-cover bg-center min-h-[400px] flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600')",
      }}
    >
      <div className="absolute inset-0 bg-black/45"></div>
      <div className="relative z-10 max-w-5xl mx-auto px-4 w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="bg-black/20 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10"
        >
          <h2 className="text-center text-white text-3xl font-medium mb-10 tracking-wide">
            Send us a message
          </h2>
          <form className="space-y-6">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[User, Mail].map((Icon, i) => (
                <motion.div
                  key={i}
                  initial="rest"
                  whileHover="hover"
                  whileFocus="focus"
                  animate="rest"
                  variants={inputMotion}
                  className="relative bg-white rounded-xl"
                >
                  <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                  <input
                    type={i === 0 ? "text" : "email"}
                    placeholder={i === 0 ? "Full Name" : "Email Address"}
                    className="w-full rounded-xl pl-12 pr-4 py-4 text-sm outline-none border-none bg-transparent"
                  />
                </motion.div>
              ))}
            </div>
            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[Phone, BookOpen].map((Icon, i) => (
                <motion.div
                  key={i}
                  initial="rest"
                  whileHover="hover"
                  whileFocus="focus"
                  animate="rest"
                  variants={inputMotion}
                  className="relative bg-white rounded-xl"
                >
                  <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                  <input
                    type={i === 0 ? "tel" : "text"}
                    placeholder={i === 0 ? "Phone Number" : "Subject"}
                    className="w-full rounded-xl pl-12 pr-4 py-4 text-sm outline-none border-none bg-transparent"
                  />
                </motion.div>
              ))}
            </div>
            {/* Message */}
            <motion.div
              initial="rest"
              whileHover="hover"
              whileFocus="focus"
              animate="rest"
              variants={inputMotion}
              className="relative bg-white rounded-xl"
            >
              <MessageSquare className="absolute left-4 top-5 text-gray-400 w-4 h-4 pointer-events-none" />
              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full rounded-xl pl-12 pr-4 py-4 text-sm outline-none resize-none border-none bg-transparent"
              ></textarea>
            </motion.div>
            {/* Button */}
            <div className="flex justify-center pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="bg-[#FF3D00] hover:bg-[#e63700] text-white px-12 py-3.5 rounded-xl font-semibold shadow-lg"
              >
                Send Message
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ContactSection;
