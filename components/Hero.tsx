"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-800 via-indigo-900 to-black text-center text-white relative overflow-hidden">
      <motion.h1
        className="text-6xl font-extrabold mb-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Build the Future with Dimension
      </motion.h1>
      <motion.p
        className="text-lg max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Experience cutting-edge technology and seamless design with our platform.
      </motion.p>
    </section>
  );
}
