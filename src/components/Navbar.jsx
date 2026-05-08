import { MessageSquare, Brain } from "lucide-react";

export default function Navbar({ toggleChatbot }) {
  return (
    <div className="w-full h-20 flex justify-between items-center px-16 bg-white/80 backdrop-blur-md border-b border-white/70 fixed top-0 left-0 z-[60] shadow-sm">

      {/* LOGO WITH ICON */}
      <div className="flex items-center gap-2 cursor-pointer">
        {/* Naya Logo Icon Add Kiya Hai */}
        <Brain className="w-8 h-8 text-sky-400" />
        <h2 className="text-3xl font-bold text-sky-400 tracking-wide">
          InterviewAI
        </h2>
      </div>

      {/* MENU */}
      <div>
        <ul className="flex gap-10 list-none">
          <li>
            <a
              href="#home"
              className="text-gray-800 font-medium text-lg hover:text-green-600 transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-green-500 hover:after:w-full after:transition-all"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="text-gray-800 font-medium text-lg hover:text-green-600 transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-green-500 hover:after:w-full after:transition-all"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#services"
              className="text-gray-800 font-medium text-lg hover:text-green-600 transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-green-500 hover:after:w-full after:transition-all"
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="text-gray-800 font-medium text-lg hover:text-green-600 transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-green-500 hover:after:w-full after:transition-all"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>

      {/* BUTTON (AI Chatbot) */}
      <div>
        <button 
          onClick={toggleChatbot}
          className="flex items-center gap-2 px-6 py-2 rounded-full bg-sky-400 text-white hover:bg-white hover:text-slate-900 transition hover:scale-105 shadow-md"
        >
          <MessageSquare className="w-5 h-5" />
          AI Chatbot
        </button>
      </div>

    </div>
  );
}