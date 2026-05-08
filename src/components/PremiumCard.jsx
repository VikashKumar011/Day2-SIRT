import { motion } from "framer-motion";

export default function PremiumCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ rotateY: 10, rotateX: 10, scale: 1.05 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl"
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-500 text-sm mt-2">{desc}</p>
    </motion.div>
  );
}