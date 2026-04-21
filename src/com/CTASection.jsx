import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-4 sm:px-6 lg:px-8 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-950 tracking-tight mb-4">
          Try it for free
        </h2>
        <p className="text-zinc-500 mb-8 text-base">
          To join one of our daily demo sessions to see Pin in action.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#demo"
            className="bg-pine-800 text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-pine-700 transition-colors w-full sm:w-auto text-center"
          >
            Book a Demo
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#signup"
            className="text-zinc-600 text-sm font-medium px-6 py-3 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-colors w-full sm:w-auto text-center"
          >
            Start for Free
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
