import { motion } from "framer-motion";

export default function SkiperCard({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className={`rounded-2xl border border-zinc-800 bg-zinc-950/80 backdrop-blur ${className}`}
    >
      {children}
    </motion.div>
  );
}
