import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Countdown({ value }) {
  return (
    <AnimatePresence>
      {value !== null && (
        <motion.div
          key={value}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1.2, opacity: 1 }}
          exit={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex items-center justify-center text-7xl font-bold text-white bg-black/50 rounded-xl"
        >
          {value}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
