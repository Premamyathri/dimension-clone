"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="cta" className="py-20 bg-gradient-to-r from-purple-700 to-indigo-900 text-center text-white">
      <motion.h2
        className="text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Ready to get started?
      </motion.h2>
      <motion.a
        href="#"
        className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Join Now
      </motion.a>
    </section>
  );
}
