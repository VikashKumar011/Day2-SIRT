import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { motion } from "framer-motion";

const data = [
  { day: "Mon", score: 60 },
  { day: "Tue", score: 75 },
  { day: "Wed", score: 70 },
  { day: "Thu", score: 90 },
  { day: "Fri", score: 85 },
];

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="py-20"
    >

      <div className="bg-white rounded-3xl shadow-2xl p-10">

        <h2 className="text-3xl font-bold mb-2">
          Performance Dashboard
        </h2>

        <p className="text-gray-500 mb-10">
          Track your interview growth with analytics
        </p>

        <div className="h-[350px]">

          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>

        </div>

      </div>

    </motion.div>
  );
}