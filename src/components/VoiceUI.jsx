import { motion } from "framer-motion";
import { Mic, PhoneOff } from "lucide-react";

export default function VoiceUI() {
  return (
    <div className="py-20 flex justify-center">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-3xl text-center relative overflow-hidden">

        {/* Glow */}
        <div className="absolute w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-30 -top-10 -left-10"></div>

        <h2 className="text-3xl font-bold mb-4">
          AI Voice Interview
        </h2>

        <p className="text-gray-500 mb-10">
          Speak naturally with AI interviewer
        </p>

        {/* MIC ANIMATION */}
        <div className="flex justify-center mb-10">

          <motion.div
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 rounded-full shadow-2xl"
          >
            <Mic size={40} color="white" />
          </motion.div>

        </div>

        {/* STATUS */}
        <div className="bg-gray-100 rounded-2xl p-5 mb-6">
          <p className="text-gray-700">
            🎤 Listening... Tell me about yourself.
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-center gap-4">

          <button className="bg-green-500 text-white px-6 py-3 rounded-xl hover:scale-105 transition">
            Start Speaking
          </button>

          <button className="bg-red-500 text-white px-6 py-3 rounded-xl hover:scale-105 transition flex items-center gap-2">
            <PhoneOff size={18} />
            End Interview
          </button>

        </div>

      </div>

    </div>
  );
}