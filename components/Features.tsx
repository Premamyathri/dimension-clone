"use client";
import { motion } from "framer-motion";

const features = [
  { title: "Fast Performance", desc: "Optimized for speed and smooth animations." },
  { title: "Responsive", desc: "Works on all screen sizes seamlessly." },
  { title: "Modern UI", desc: "Styled with Tailwind and animations from Framer Motion." }
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Features
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="p-6 bg-gray-900 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <h3 className="text-2xl font-semibold mb-4">{f.title}</h3>
              <p className="text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
