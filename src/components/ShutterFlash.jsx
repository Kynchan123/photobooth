import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ShutterFlash({ trigger }) {
  return (
    <AnimatePresence>
      {trigger && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-white z-50 pointer-events-none"
        />
      )}
    </AnimatePresence>
  );
}
