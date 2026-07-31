import { useState, useRef, useEffect } from "react";
import { 
  Brain, Mic, Clock, BarChart, X, 
  User, Briefcase, FilePlus, Users, LineChart, FileText, Building2, CheckCircle,
  ArrowLeft, Download, MessageSquare, Send 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import Dashboard from "../components/Dashboard";
import axios from "axios";

// --- AAPKA NAVBAR COMPONENT ---
const Navbar = ({ toggleChatbot, goHome }) => {
  return (
    <div className="w-full h-20 flex justify-between items-center px-8 md:px-16 bg-white/30 backdrop-blur-md border-b border-white/70 fixed top-0 left-0 z-[60]">
      <div>
        <h2 onClick={goHome} className="text-3xl font-bold text-sky-400 tracking-wide cursor-pointer flex items-center gap-2">
          <Brain className="w-8 h-8 text-sky-400" />
          InterviewAI
        </h2>
      </div>
      <div className="hidden md:block">
        <ul className="flex gap-10 list-none">
          <li><a href="#home" onClick={goHome} className="text-gray-800 font-medium text-lg hover:text-green-600 transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-green-500 hover:after:w-full after:transition-all">Home</a></li>
          <li><a href="#about" onClick={goHome} className="text-gray-800 font-medium text-lg hover:text-green-600 transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-green-500 hover:after:w-full after:transition-all">About</a></li>
          <li><a href="#services" onClick={goHome} className="text-gray-800 font-medium text-lg hover:text-green-600 transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-green-500 hover:after:w-full after:transition-all">Services</a></li>
          <li><a href="#contact" onClick={goHome} className="text-gray-800 font-medium text-lg hover:text-green-600 transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-green-500 hover:after:w-full after:transition-all">Contact</a></li>
        </ul>
      </div>
      <div>
        <button onClick={toggleChatbot} className="flex items-center gap-2 px-6 py-2 rounded-full bg-sky-400 text-white hover:bg-white hover:text-slate-900 transition hover:scale-105 shadow-md">
          <MessageSquare className="w-5 h-5" />
          <span className="hidden sm:inline">AI Chatbot</span>
        </button>
      </div>
    </div>
  );
};

// --- CARD COMPONENT ---
const Card = ({ icon, title, desc }) => {
  return (
    <motion.div whileHover={{ scale: 1.05 }} className="relative group rounded-2xl p-[1px] bg-gradient-to-r from-green-400 to-emerald-600">
      <div className="absolute inset-0 blur opacity-0 group-hover:opacity-60 bg-gradient-to-r from-green-400 to-emerald-600 transition"></div>
      <div className="relative bg-white rounded-2xl p-6 text-center shadow-md">
        <div className="flex justify-center mb-4"><div className="p-3 rounded-full bg-green-100 text-green-600">{icon}</div></div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-gray-500 text-sm mt-2">{desc}</p>
      </div>
    </motion.div>
  );
};

// --- LIVE AI INTERVIEW SYSTEM COMPONENT ---
const LiveInterviewAnalyzer = () => {
  const [isInterviewing, setIsInterviewing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const [transcript, setTranscript] = useState("Your speech will appear here live...");
  const [marks, setMarks] = useState("0/10");
  const [confidence, setConfidence] = useState("0%");
  const [feedback, setFeedback] = useState("AI feedback will appear here...");

  const videoRef = useRef(null);
  const recognitionRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);
  const transcriptRef = useRef("");

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      alert("Please allow camera and microphone access to start the interview.");
    }
  };

  const startLiveInterview = async () => {
    await startCamera();
    setIsInterviewing(true);
    setTranscript("Listening...");
    transcriptRef.current = "";
    setMarks("0/10");
    setConfidence("0%");
    setFeedback("Processing...");

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser. Try Google Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let currentTranscript = "";
      for (let i = 0; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }
      transcriptRef.current = currentTranscript;
      setTranscript(currentTranscript);
    };

    recognition.start();

    setTimeLeft(120);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          finishLiveInterview();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const finishLiveInterview = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    clearInterval(timerRef.current);
    setIsInterviewing(false);

    let text = transcriptRef.current.toLowerCase();
    let calcMarks = 0;
    let calcConfidence = 0;
    let calcFeedback = "";

    const technicalWords = ["html","css","javascript","react","node","mongodb","express","api","database","python","java","project","frontend","backend","developer","sql","machine learning"];
    let found = 0;

    technicalWords.forEach((word) => {
      if (text.includes(word)) found++;
    });

    if (found <= 2) {
      calcMarks = 4;
      calcFeedback += "❌ Very less technical keywords used.<br><br>";
    } else if (found <= 6) {
      calcMarks = 7;
      calcFeedback += "⚠️ Good introduction but add more technical explanation.<br><br>";
    } else {
      calcMarks = 9;
      calcFeedback += "✅ Excellent technical communication.<br><br>";
    }

    let words = text.split(" ").filter(w=>w.trim().length > 0).length;
    if (words < 30) {
      calcConfidence = 45;
      calcFeedback += "❌ Confidence looks low. Speak more clearly and confidently.<br><br>";
    } else if (words < 70) {
      calcConfidence = 75;
      calcFeedback += "⚠️ Good confidence but improve communication flow.<br><br>";
    } else {
      calcConfidence = 95;
      calcFeedback += "🔥 Excellent confidence and speaking skills.<br><br>";
    }

    if (!text.includes("project")) calcFeedback += "❌ You did not explain your project.<br><br>";
    if (!text.includes("team")) calcFeedback += "❌ Mention teamwork experience.<br><br>";
    if (!text.includes("developer")) calcFeedback += "❌ Mention your role like Frontend Developer.<br><br>";
    if (!text.includes("skill")) calcFeedback += "❌ Add technical skills in your introduction.<br><br>";

    calcFeedback += `<b>Suggested Technical Words:</b><br><br>Project explanation properly<br>Teamwork experience<br>Problem solving skills<br>Internship experience<br>Technical skills summary<br>Strengths<br>Career goals<br>Real-world examples<br>Communication confidence<br>Leadership experience<br>Challenges faced in project<br>Tools & technologies used<br>Achievements / certifications<br>Why should we hire you<br>Company related knowledge<br>GitHub / portfolio mention<br>Database knowledge<br>API integration experience<br>Debugging skills<br>Time management<br><br><i>Please prepare answers around these points for a better interview performance.</i>`;

    setMarks(`${calcMarks}/10`);
    setConfidence(`${calcConfidence}%`);
    setFeedback(calcFeedback);

    const speech = new SpeechSynthesisUtterance(`Interview completed. Your score is ${calcMarks} out of 10 and confidence level is ${calcConfidence} percent.`);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 bg-white rounded-3xl shadow-xl overflow-hidden my-16 border border-gray-100">
      <div className="w-full lg:w-[55%] p-6 bg-[#f8fbff] flex flex-col items-center justify-center">
        <div className="w-full bg-gradient-to-r from-sky-400 to-sky-600 p-5 rounded-2xl text-white text-2xl font-bold text-center mb-6 shadow-md">
          AI Live Interview System 🤖
        </div>
        <video ref={videoRef} autoPlay muted className="w-full h-[350px] lg:h-[450px] object-cover rounded-2xl border-4 border-sky-500 bg-black shadow-lg"></video>
      </div>

      <div className="w-full lg:w-[45%] p-6 bg-[#eef4ff] h-[600px] overflow-y-auto space-y-6">
        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-sky-600 mb-3">Start Interview</h2>
          {!isInterviewing ? (
            <button onClick={startLiveInterview} className="w-full py-4 rounded-xl bg-gradient-to-r from-sky-400 to-sky-600 text-white font-bold text-lg hover:scale-[1.02] transition shadow-md">
              Start 2 Minute Interview
            </button>
          ) : (
            <button onClick={finishLiveInterview} className="w-full py-4 rounded-xl bg-red-500 text-white font-bold text-lg hover:bg-red-600 transition shadow-md">
              Finish Early
            </button>
          )}
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm text-center">
          <h2 className="text-xl font-bold text-sky-600 mb-2">Interview Timer</h2>
          <div className="text-5xl font-bold text-red-500">{formatTime(timeLeft)}</div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-sky-600 mb-3">Live AI Notes</h2>
          <div className="bg-[#f4f8ff] p-4 rounded-xl min-h-[150px] text-gray-700 italic border border-sky-100">
            {transcript}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm text-center">
            <h2 className="text-lg font-bold text-sky-600 mb-2">Marks</h2>
            <div className="text-4xl font-extrabold text-sky-600">{marks}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm text-center">
            <h2 className="text-lg font-bold text-sky-600 mb-2">Confidence</h2>
            <div className="text-4xl font-extrabold text-sky-600">{confidence}</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-sky-600 mb-3">Communication Feedback</h2>
          <div className="text-gray-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: feedback }} />
        </div>
      </div>
    </div>
  );
};

// --- ADVANCED CHATBOT LOGIC ---
const getAdvancedBotReply = (message) => {
  const msg = message.toLowerCase();

  if (msg.includes("hi") || msg.includes("hello")) return "Hello 👋 Ask me any technical interview question.";
  if (msg.includes("object")) return "An Object is a collection of key-value pairs used to store related data.";
  if (msg.includes("array")) return "An Array is a data structure used to store multiple values in a single variable.";
  if (msg.includes("html")) return "HTML stands for HyperText Markup Language and is used to create website structure.";
  if (msg.includes("css")) return "CSS is used to style and design web pages.";
  if (msg.includes("javascript")) return "JavaScript is a scripting language used to create dynamic web pages.";
  if (msg.includes("react")) return "React is a JavaScript library used for building user interfaces.";
  if (msg.includes("node")) return "Node.js is a runtime environment that allows JavaScript to run on the server side.";
  if (msg.includes("api")) return "API allows two applications to communicate with each other.";
  if (msg.includes("database")) return "Database is used to store and manage data.";
  if (msg.includes("sql")) return "SQL is a language used to manage relational databases.";
  if (msg.includes("mongodb")) return "MongoDB is a NoSQL database that stores data in a JSON-like format.";
  if (msg.includes("java")) return "Java is an object oriented programming language used for web and software development.";
  if (msg.includes("python")) return "Python is a high level programming language used in AI, web, and automation.";
  if (msg.includes("c++")) return "C++ is a powerful programming language used in game and system development.";
  if (msg.includes("oops") || msg.includes("oop")) return "OOPS stands for Object Oriented Programming System. Its concepts are Inheritance, Polymorphism, Encapsulation, and Abstraction.";
  if (msg.includes("inheritance")) return "Inheritance allows one class to acquire properties of another class.";
  if (msg.includes("polymorphism")) return "Polymorphism allows methods to perform different tasks based on object.";
  if (msg.includes("encapsulation")) return "Encapsulation binds data and methods into a single unit.";
  if (msg.includes("abstraction")) return "Abstraction hides implementation details and shows only important features.";
  if (msg.includes("machine learning") || msg.includes("ml")) return "Machine Learning allows systems to learn automatically from data.";
  if (msg.includes("ai") || msg.includes("artificial intelligence")) return "Artificial Intelligence enables machines to simulate human intelligence.";
  if (msg.includes("cloud")) return "Cloud computing provides computing services over the internet.";
  if (msg.includes("devops")) return "DevOps combines development and operations for faster software delivery.";
  if (msg.includes("cyber security") || msg.includes("cybersecurity")) return "Cyber Security protects systems and networks from cyber attacks.";
  if (msg.includes("full stack")) return "Full Stack Developer works on both frontend and backend.";
  if (msg.includes("frontend")) return "Frontend development focuses on user interface of websites.";
  if (msg.includes("backend")) return "Backend development manages server, database, and APIs.";
  if (msg.includes("tip") || msg.includes("advice")) return "Always explain your thought process clearly, relate answers to real-world projects, and stay confident!";

  return "Sorry 😢 I don't know this yet. Try asking technical questions about concepts like React, Java, Database, OOPs, etc.";
};

// --- MOCK DATA ---
const mockQuestions = [
  "Can you tell me a little about yourself and your background?",
  "What are your key technical strengths related to this role?",
  "Describe a challenging project you worked on and how you handled it.",
  "How do you stay updated with the latest technologies in your field?",
  "Where do you see yourself in the next 5 years?"
];

const initialHistory = [
  { role: "frontend developer", desc: "Looking for frontend developer role to build websites. • Technical", date: "17/02/2026", score: "3.8", status: "completed" },
  { role: "frontend developer", desc: "Looking for frontend developer role to build websites. • Technical", date: "17/02/2026", score: "0", status: "Incompleted" },
  { role: "Frontend Developer", desc: "Looking for frontend developer role to build websites. • Technical", date: "17/02/2026", score: "2.4", status: "completed" },
];

export default function Home() {
  const [currentView, setCurrentView] = useState("home"); 
  const [interviewHistory, setInterviewHistory] = useState(initialHistory);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [interviewStep, setInterviewStep] = useState(1);

  // States
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [resume, setResume] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [answer, setAnswer] = useState("");
  const [allAnswers, setAllAnswers] = useState([]);
  const [result, setResult] = useState({
    overall: 0, confidence: 0, communication: 0, correctness: 0,
    trend: [], breakdown: []
  });

  // Chatbot State
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { sender: "ai", text: "Hi Monk! I am your AI Interview Assistant. How can I help you prepare today?" }
  ]);

  // Google Account Selection State
  const [showGoogleAccounts, setShowGoogleAccounts] = useState(false);

  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null); // Ref to auto-scroll chat

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatbotOpen]);

  useEffect(() => {
    let timer;
    if (interviewStep === 2 && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (interviewStep === 2 && timeLeft === 0) {
      handleNextQuestion();
    }
    return () => clearInterval(timer);
  }, [interviewStep, timeLeft]);

  const handleGoogleLoginClick = () => setShowGoogleAccounts(true);
  
  const [loggedInUser, setLoggedInUser] = useState(null);

const loginWithSelectedAccount = (email) => {

    setLoggedInUser({
        _id: Date.now(),
        email: email
    });

    setIsLoggedIn(true);

    setShowGoogleAccounts(false);
};

  const handleFileChange = (e) => { if (e.target.files[0]) setResume(e.target.files[0]); };

  const handleStartInterview = () => {
    if (!company || !role || !experience) return alert("Please fill all fields!");
    setInterviewStep(2);
    setTimeLeft(60);
  };

  const handleNextQuestion = () => {
    const newAnswers = [...allAnswers, answer];
    setAllAnswers(newAnswers);
    if (currentQuestionIndex < 4) {
      setCurrentQuestionIndex(i => i + 1);
      setAnswer("");
      setTimeLeft(60);
    } else {
      calculateFinalResult(newAnswers);
    }
  };

 const calculateFinalResult = async (answersArray) => {
    let totalScore = 0;
    const breakdownData = mockQuestions.map((q, index) => {
      const ans = answersArray[index] || "";
      const words = ans.trim().split(/\s+/).filter(w => w.length > 0).length;
      let qScore = words === 0 ? 0 : words < 10 ? 3.8 : words < 25 ? 6.5 : 8.5;
      let qFeedback = words === 0 ? "No answer submitted." : words < 10 ? "Answer lacks detail." : words < 25 ? "Structure could be better." : "Strong answer.";
      totalScore += qScore;
      return { question: q, answer: ans, score: qScore, feedback: qFeedback };
    });

    const avgScore = (totalScore / 5).toFixed(1);
    setResult({
      overall: parseFloat(avgScore),
      confidence: Math.max(0, (avgScore - 0.2)).toFixed(1),
      communication: parseFloat(avgScore).toFixed(1),
      correctness: Math.min(10, (parseFloat(avgScore) + 0.4)).toFixed(1),
      trend: breakdownData.map(b => b.score),
      breakdown: breakdownData
    });

    const today = new Date();
    const formattedDate = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getFullYear()}`;
    setInterviewHistory([{ role: role || "Unknown", desc: `Looking for role at ${company || "Tech"}`, date: formattedDate, score: avgScore, status: "completed" }, ...interviewHistory]);
    setInterviewStep(3);
    try {

  await axios.post(
    "http://localhost:5000/api/interview/save",
    {
      userId: loggedInUser?._id,

      userEmail: loggedInUser?.email,

      interviewScore: parseFloat(avgScore),

      communicationScore: parseFloat(result.communication || avgScore),

      technicalScore: parseFloat(result.correctness || avgScore),

      confidenceScore: parseFloat(result.confidence || avgScore),

      sentiment:
        parseFloat(avgScore) > 7
          ? "Positive"
          : parseFloat(avgScore) > 4
          ? "Neutral"
          : "Negative",

      feedback:
        parseFloat(avgScore) > 7
          ? "Excellent Interview Performance"
          : "Needs Improvement"
    }
  );

  console.log("Interview Saved Successfully");

} catch (error) {

  console.log("Backend Save Error:", error);

}
  };

  const resetInterview = () => {
    setInterviewStep(1);
    setCurrentQuestionIndex(0);
    setAllAnswers([]);
    setAnswer("");
    setTimeLeft(60);
  };

  // --- UPDATED CHATBOT SEND LOGIC ---
  const handleChatSend = () => {
    if (!chatInput.trim()) return;
    
    const userMessage = chatInput;
    setChatMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    setChatInput("");
    
    setTimeout(() => {
      const botResponseText = getAdvancedBotReply(userMessage);
      setChatMessages((prev) => [...prev, { sender: "ai", text: botResponseText }]);
    }, 800); // 800ms delay for realistic feel
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-green-200 relative overflow-x-hidden scroll-smooth">
      
      {/* NAVBAR */}
      {currentView === "home" && !isModalOpen && (
        <Navbar toggleChatbot={() => setIsChatbotOpen(!isChatbotOpen)} goHome={() => setCurrentView("home")} />
      )}

      {/* AI CHATBOT WINDOW */}
      <AnimatePresence>
        {isChatbotOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-[80] overflow-hidden flex flex-col">
            <div className="bg-gradient-to-r from-sky-400 to-sky-600 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <Brain className="w-6 h-6" />
                <div>
                  <h3 className="font-bold text-sm">AI Chat Assistant</h3>
                  <p className="text-[10px] text-sky-100 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span> Online</p>
                </div>
              </div>
              <button onClick={() => setIsChatbotOpen(false)} className="hover:bg-white/20 p-1.5 rounded-lg transition"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="h-72 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-4">
               {chatMessages.map((msg, i) => (
                  <div key={i} className={`p-3 rounded-2xl max-w-[85%] text-sm shadow-sm ${msg.sender === 'ai' ? 'bg-white border border-gray-100 self-start text-gray-800 rounded-tl-none' : 'bg-sky-500 text-white self-end rounded-tr-none'}`}>
                     {msg.text}
                  </div>
               ))}
               <div ref={chatEndRef} />
            </div>

            <div className="p-3 bg-white border-t border-gray-100 flex gap-2 items-center">
              <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleChatSend()} placeholder="Ask me a question..." className="flex-grow bg-gray-100 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-400/50 transition-all" />
              <button onClick={handleChatSend} className="bg-sky-500 text-white p-2.5 rounded-xl hover:bg-sky-600 transition active:scale-95 shadow-sm"><Send className="w-4 h-4 ml-0.5" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ANIMATED BLOBS */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      
      {currentView === "home" ? (
        <div className="max-w-6xl mx-auto px-6 pt-32 pb-20">
          
          <section id="home" className="text-center py-20 relative z-10 scroll-mt-32">
            <p className="text-green-500 mb-2">✨ AI Powered Smart Interview Platform</p>
            <h1 className="text-5xl font-bold leading-tight">Practice Interviews with <br /><span className="bg-green-100 text-green-600 px-4 py-1 rounded-full">AI Intelligence</span></h1>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">Role-based mock interviews with smart follow-ups and real-time feedback.</p>
            <div className="mt-6 flex justify-center gap-4">
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-lg">Start Interview</motion.button>
              <button onClick={() => setCurrentView("history")} className="border px-6 py-3 rounded-xl hover:bg-white transition bg-white/50 backdrop-blur-sm">View History</button>
            </div>
          </section>

          <motion.section id="about" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="py-16 relative z-10 scroll-mt-24">
            <h2 className="text-3xl font-bold text-center mb-10">About <span className="text-green-600">Our Platform</span></h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex gap-4 items-center"><img src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png" alt="AI Evaluation" className="w-16 h-16" /><div><h3 className="font-semibold text-lg">AI Answer Evaluation</h3><p className="text-gray-500 text-sm mt-1">Get instant feedback with smart scoring and insights.</p></div></div>
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex gap-4 items-center"><img src="https://cdn-icons-png.flaticon.com/512/942/942748.png" alt="Resume" className="w-16 h-16" /><div><h3 className="font-semibold text-lg">Resume Based Questions</h3><p className="text-gray-500 text-sm mt-1">AI generates questions based on your uploaded resume.</p></div></div>
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex gap-4 items-center"><img src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png" alt="Analytics" className="w-16 h-16" /><div><h3 className="font-semibold text-lg">Performance Analytics</h3><p className="text-gray-500 text-sm mt-1">Track your improvement with detailed reports and charts.</p></div></div>
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex gap-4 items-center"><img src="https://cdn-icons-png.flaticon.com/512/561/561127.png" alt="Download" className="w-16 h-16" /><div><h3 className="font-semibold text-lg">Download Reports</h3><p className="text-gray-500 text-sm mt-1">Export your interview performance in PDF format.</p></div></div>
            </div>
          </motion.section>

          <section id="services" className="py-16 relative z-10 scroll-mt-24">
            <h2 className="text-3xl font-bold text-center mb-10">Our <span className="text-green-600">Services</span></h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 hover:rotate-1 hover:scale-105"><img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="HR" className="w-16 h-16 rounded-xl bg-green-50 p-2" /><div><h3 className="font-semibold text-lg">HR Interview Mode</h3><p className="text-gray-500 text-sm mt-1">Practice behavioral and communication-based questions.</p></div></div>
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 hover:rotate-1 hover:scale-105"><img src="https://cdn-icons-png.flaticon.com/512/2721/2721279.png" alt="Tech" className="w-16 h-16 rounded-xl bg-green-50 p-2" /><div><h3 className="font-semibold text-lg">Technical Mode</h3><p className="text-gray-500 text-sm mt-1">Deep technical questions based on your skills and stack.</p></div></div>
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 hover:rotate-1 hover:scale-105"><img src="https://cdn-icons-png.flaticon.com/512/1048/1048953.png" alt="Conf" className="w-16 h-16 rounded-xl bg-green-50 p-2" /><div><h3 className="font-semibold text-lg">Confidence Analysis</h3><p className="text-gray-500 text-sm mt-1">AI detects confidence level using voice tone.</p></div></div>
              <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 hover:rotate-1 hover:scale-105"><img src="https://cdn-icons-png.flaticon.com/512/1828/1828919.png" alt="Credits" className="w-16 h-16 rounded-xl bg-green-50 p-2" /><div><h3 className="font-semibold text-lg">Credits System</h3><p className="text-gray-500 text-sm mt-1">Unlock premium interviews using credits.</p></div></div>
            </div>
          </section>

          <section className="py-10 relative z-10">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-10 text-white text-center shadow-lg">
              <h2 className="text-3xl font-bold mb-4">InterviewIQ.AI</h2>
              <p className="max-w-2xl mx-auto text-sm md:text-base">Experience next-generation AI interview system</p>
            </div>
          </section>

          <div className="relative z-10">
            <LiveInterviewAnalyzer />
            <Dashboard />
          </div>

          <section id="contact" className="py-16 relative z-10 scroll-mt-24">
             <div className="bg-white rounded-3xl shadow-md p-10 text-center border border-gray-100">
                <h2 className="text-3xl font-bold mb-4">Get in <span className="text-sky-500">Touch</span></h2>
                <p className="text-gray-500 mb-8 max-w-lg mx-auto">Have questions about our platform or need support with your AI interview training? Contact us anytime.</p>
                <div className="flex justify-center gap-6">
                   <div className="px-6 py-4 bg-sky-50 rounded-2xl text-sky-700 font-semibold cursor-pointer hover:bg-sky-100 transition">Email Support</div>
                   <div className="px-6 py-4 bg-green-50 rounded-2xl text-green-700 font-semibold cursor-pointer hover:bg-green-100 transition">Live Chat</div>
                </div>
             </div>
          </section>
          
          <div className="h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent my-10 relative z-10"></div>
        </div>
      ) : (
        /* HISTORY VIEW */
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto px-6 pt-32 pb-20 relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <button onClick={() => setCurrentView("home")} className="p-3 bg-white rounded-full shadow-sm hover:bg-gray-50 transition border border-gray-100"><ArrowLeft className="w-6 h-6 text-gray-700" /></button>
            <div><h2 className="text-3xl font-bold text-gray-800">Interview History</h2><p className="text-gray-500 text-sm mt-1">Track your past interviews and performance reports</p></div>
          </div>
          <div className="space-y-4">
            {interviewHistory.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:shadow-md transition">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 capitalize">{item.role}</h3>
                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                  <p className="text-xs text-gray-400 mt-2">{item.date}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <span className={`text-xl font-extrabold ${item.status === 'completed' ? 'text-[#059669]' : 'text-gray-400'}`}>{item.score}/10</span>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wide">Overall Score</p>
                  </div>
                  <span className={`text-xs px-3 py-1.5 rounded-md font-semibold tracking-wide ${item.status === 'completed' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-yellow-100 text-yellow-700 border border-yellow-200'}`}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* DYNAMIC MODAL (INTERVIEW SETUP & FLOW WITH ACCOUNT SELECTION) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`bg-white rounded-3xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row ${
                !isLoggedIn ? "max-w-md w-full p-8 block" : interviewStep === 3 ? "max-w-6xl w-full h-[95vh] overflow-y-auto bg-[#f8fafc]" : "max-w-5xl w-full"
              }`}
            >
              {interviewStep !== 3 && (
                <button onClick={() => { setIsModalOpen(false); setShowGoogleAccounts(false); }} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition z-10 bg-white md:bg-transparent rounded-full p-1"><X className="w-6 h-6" /></button>
              )}

              {!isLoggedIn ? (
                !showGoogleAccounts ? (
                  <div className="text-center w-full">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"><User className="h-8 w-8 text-green-600" /></div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Monk!</h2>
                    <p className="text-gray-500 mb-8">Sign in to start your personalized AI interview training.</p>
                    <button onClick={handleGoogleLoginClick} className="flex items-center justify-center w-full gap-3 bg-white border-2 border-gray-200 rounded-xl px-4 py-3 hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95">
                      <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-6 h-6" />
                      <span className="font-semibold text-gray-700">Continue with Google</span>
                    </button>
                  </div>
                ) : (
                  <div className="w-full">
                    <div className="text-center mb-6">
                      <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-10 h-10 mx-auto mb-4" />
                      <h2 className="text-2xl font-medium text-gray-800">Choose an account</h2>
                      <p className="text-gray-500 text-sm mt-1">to continue to InterviewAI</p>
                    </div>
                    <div className="space-y-1">
                      <button onClick={() => loginWithSelectedAccount('student@gmail.com')} className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition border border-transparent hover:border-gray-200">
                        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">S</div>
                        <div className="text-left"><p className="text-sm font-semibold text-gray-800">Vikash Kumar</p><p className="text-xs text-gray-500">vikashcsstudent@gmail.com</p></div>
                      </button>
                      <button onClick={() => loginWithSelectedAccount('engineer@gmail.com')} className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition border border-transparent hover:border-gray-200">
                        <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">E</div>
                        <div className="text-left"><p className="text-sm font-semibold text-gray-800">Vikash Kumar</p><p className="text-xs text-gray-500">vikash.star.kumar2002@gmail.com</p></div>
                      </button>
                      <hr className="my-2 border-gray-200" />
                      <button onClick={() => loginWithSelectedAccount('new')} className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition border border-transparent hover:border-gray-200">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 border border-gray-300"><User className="w-5 h-5" /></div>
                        <div className="text-left"><p className="text-sm font-medium text-gray-800">Add another account</p></div>
                      </button>
                    </div>
                    <div className="mt-8 text-xs text-gray-500 text-center">To continue, Google will share your name, email address, and profile picture with InterviewAI.</div>
                  </div>
                )
              ) : (
                <>
                  {interviewStep === 1 && (
                    <>
                      <div className="md:w-[45%] bg-[#eefaf3] p-10 flex flex-col justify-center hidden md:flex">
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Start Your AI Interview</h2>
                        <p className="text-sm text-gray-600 mb-8 leading-relaxed">Practice real interview scenarios powered by AI. Improve communication, technical skills, and confidence.</p>
                        <div className="space-y-4">
                          <div className="flex items-center gap-4 bg-white/70 p-4 rounded-xl shadow-sm"><Users className="w-5 h-5 text-green-600" /><span className="text-sm font-medium text-gray-700">Choose Role & Experience</span></div>
                          <div className="flex items-center gap-4 bg-white/70 p-4 rounded-xl shadow-sm"><Mic className="w-5 h-5 text-green-600" /><span className="text-sm font-medium text-gray-700">Smart Voice Interview</span></div>
                          <div className="flex items-center gap-4 bg-white/70 p-4 rounded-xl shadow-sm"><LineChart className="w-5 h-5 text-green-600" /><span className="text-sm font-medium text-gray-700">Performance Analytics</span></div>
                        </div>
                      </div>

                      <div className="md:w-[55%] bg-white p-8 md:p-10 flex flex-col justify-center min-h-[500px]">
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                          <h3 className="text-xl font-bold text-gray-800 mb-6">Interview Setup</h3>
                          <div className="space-y-4">
                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Building2 className="h-5 w-5 text-gray-400" /></div>
                              <select value={company} onChange={(e) => setCompany(e.target.value)} className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 focus:ring-green-500 focus:border-green-500 outline-none appearance-none bg-white">
                                <option value="">Choose Company</option><option value="TCS">TCS</option><option value="Google">Google</option><option value="Amazon">Amazon</option>
                              </select>
                            </div>
                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><User className="h-5 w-5 text-gray-400" /></div>
                              <select value={role} onChange={(e) => setRole(e.target.value)} className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 focus:ring-green-500 focus:border-green-500 outline-none appearance-none bg-white">
                                <option value="">Choose Role</option><option value="Frontend Developer">Frontend Developer</option><option value="Backend Developer">Backend Developer</option><option value="Data Scientist">Data Scientist</option>
                              </select>
                            </div>
                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Briefcase className="h-5 w-5 text-gray-400" /></div>
                              <input type="text" value={experience} onChange={(e) => setExperience(e.target.value)} className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl text-sm focus:ring-green-500 focus:border-green-500 outline-none" placeholder="Experience (e.g. 2 years)" />
                            </div>
                            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".pdf,.doc,.docx" />
                            <div onClick={() => fileInputRef.current.click()} className={`flex justify-center px-6 pt-6 pb-6 border-2 border-dashed rounded-xl cursor-pointer ${resume ? "border-green-400 bg-green-50" : "border-gray-200 hover:bg-gray-50"}`}>
                              <div className="space-y-1 text-center">
                                {resume ? <><FileText className="mx-auto h-8 w-8 text-green-600" /><div className="text-sm text-green-700 font-medium break-all px-2">{resume.name}</div></> : <><FilePlus className="mx-auto h-8 w-8 text-green-500" /><div className="text-sm text-gray-600"><span className="font-medium text-gray-700">Click to upload resume</span> (Optional)</div></>}
                              </div>
                            </div>
                            <button onClick={handleStartInterview} className="w-full bg-[#374151] hover:bg-[#1f2937] text-white font-semibold py-4 rounded-xl transition mt-2">Start AI Interview</button>
                          </div>
                        </motion.div>
                      </div>
                    </>
                  )}

                  {interviewStep === 2 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full p-8 md:p-10 flex flex-col md:flex-row gap-8 bg-white min-h-[550px]">
                      <div className="md:w-[35%] flex flex-col gap-4">
                        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative"><img src="https://img.freepik.com/free-psd/3d-illustration-person-with-laptop_23-2149436195.jpg" alt="AI Interviewer" className="w-full h-48 object-cover" /></div>
                        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 text-center text-sm text-gray-800 font-semibold shadow-sm min-h-[80px] flex items-center justify-center">"{mockQuestions[currentQuestionIndex]}"</div>
                        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex-grow flex flex-col justify-between">
                          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 mb-4"><span>Interview Status</span><span className={timeLeft <= 10 ? "text-red-600 animate-pulse" : "text-[#059669]"}>{timeLeft > 0 ? "AI Listening..." : "Time's Up!"}</span></div>
                          <div className="flex justify-center my-4"><div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-colors duration-500 ${timeLeft <= 10 ? 'border-red-500' : 'border-[#059669]'}`}><span className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-gray-700'}`}>{timeLeft}s</span></div></div>
                          <div className="flex justify-between items-center text-center mt-4 border-t border-gray-50 pt-4">
                            <div><p className="text-xl font-bold text-[#059669]">{currentQuestionIndex + 1}</p><p className="text-xs text-gray-400">Current Question</p></div>
                            <div><p className="text-xl font-bold text-[#059669]">5</p><p className="text-xs text-gray-400">Total Questions</p></div>
                          </div>
                        </div>
                      </div>
                      <div className="md:w-[65%] flex flex-col h-full">
                        <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold text-[#059669]">AI Smart Interview</h3><span className="text-xs text-gray-500 font-medium bg-gray-100 px-3 py-1 rounded-full">Question {currentQuestionIndex + 1} of 5</span></div>
                        <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} className="w-full flex-grow bg-gray-50 border border-gray-100 rounded-2xl p-6 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#059669] resize-none mb-6 shadow-inner min-h-[300px]" placeholder="Type your answer here..."></textarea>
                        <div className="flex gap-4 items-center">
                          <button className="w-14 h-14 rounded-full bg-black flex items-center justify-center flex-shrink-0 hover:bg-gray-800 transition shadow-md"><Mic className="w-6 h-6 text-white" /></button>
                          <button onClick={handleNextQuestion} className="flex-grow bg-[#059669] hover:bg-[#047857] text-white font-semibold py-4 rounded-2xl transition shadow-md text-lg">{currentQuestionIndex === 4 ? "Submit Final Answer" : "Submit & Next Question"}</button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {interviewStep === 3 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full flex flex-col p-6 md:p-10">
                      <div className="flex justify-between items-center mb-8">
                        <div className="flex items-center gap-4"><button onClick={() => setIsModalOpen(false)} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 border border-gray-100"><ArrowLeft className="w-6 h-6 text-gray-700" /></button><div><h2 className="text-2xl font-bold text-gray-800">Interview Analytics Dashboard</h2><p className="text-sm text-gray-500">AI-powered performance insights</p></div></div>
                        <button className="flex items-center gap-2 bg-[#059669] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#047857] transition shadow-sm"><Download className="w-4 h-4" /> Download PDF</button>
                      </div>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="flex flex-col gap-6 md:col-span-1">
                          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center flex flex-col items-center">
                            <h3 className="text-sm font-semibold text-gray-500 mb-6">Overall Performance</h3>
                            <div className="relative w-32 h-32 mb-4"><svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="10" fill="none" /><circle cx="50" cy="50" r="40" stroke="#059669" strokeWidth="10" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * result.overall) / 10} strokeLinecap="round" className="transition-all duration-1000" /></svg><div className="absolute inset-0 flex items-center justify-center flex-col"><span className="text-3xl font-extrabold text-[#059669]">{result.overall}</span></div></div>
                            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Out of 10</p>
                            <p className="text-sm font-bold text-gray-800">Significant improvement required.</p>
                            <p className="text-xs text-gray-500 mt-1">Work on clarity and confidence.</p>
                          </div>
                          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-800 mb-6">Skill Evaluation</h3>
                            <div className="space-y-5">
                              <div><div className="flex justify-between text-xs font-semibold mb-2"><span className="text-gray-700">Confidence</span><span className="text-[#059669]">{result.confidence}</span></div><div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-[#059669] h-2 rounded-full" style={{ width: `${result.confidence * 10}%` }}></div></div></div>
                              <div><div className="flex justify-between text-xs font-semibold mb-2"><span className="text-gray-700">Communication</span><span className="text-[#059669]">{result.communication}</span></div><div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-[#059669] h-2 rounded-full" style={{ width: `${result.communication * 10}%` }}></div></div></div>
                              <div><div className="flex justify-between text-xs font-semibold mb-2"><span className="text-gray-700">Correctness</span><span className="text-[#059669]">{result.correctness}</span></div><div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-[#059669] h-2 rounded-full" style={{ width: `${result.correctness * 10}%` }}></div></div></div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-6 md:col-span-2">
                          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-800 mb-6">Performance Trend</h3>
                            <div className="w-full h-40 relative">
                              <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                                <line x1="0" y1="0" x2="400" y2="0" stroke="#f1f5f9" strokeWidth="1" /><line x1="0" y1="50" x2="400" y2="50" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" /><line x1="0" y1="100" x2="400" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                                <defs><linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity="0.4" /><stop offset="100%" stopColor="#10b981" stopOpacity="0.0" /></linearGradient></defs>
                                <polygon points={`0,100 0,${100 - result.trend[0]*10} 100,${100 - result.trend[1]*10} 200,${100 - result.trend[2]*10} 300,${100 - result.trend[3]*10} 400,${100 - result.trend[4]*10} 400,100`} fill="url(#greenGrad)" />
                                <polyline points={`0,${100 - result.trend[0]*10} 100,${100 - result.trend[1]*10} 200,${100 - result.trend[2]*10} 300,${100 - result.trend[3]*10} 400,${100 - result.trend[4]*10}`} fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                              <div className="flex justify-between text-xs text-gray-400 mt-2"><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q5</span></div>
                            </div>
                          </div>
                          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex-grow">
                            <h3 className="text-sm font-semibold text-gray-800 mb-4">Question Breakdown</h3>
                            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                              {result.breakdown.map((item, index) => (
                                <div key={index} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                  <div className="flex justify-between items-start mb-2"><div className="flex-grow"><span className="text-xs font-semibold text-gray-400">Question {index + 1}</span><p className="text-sm text-gray-800 font-medium mt-1 pr-4">{item.question}</p></div><span className="text-[#059669] font-bold text-sm bg-green-50 px-2 py-1 rounded-md">{item.score}/10</span></div>
                                  <div className="bg-[#f0fdf4] border border-[#dcfce3] rounded-lg p-3 mt-3"><span className="text-xs font-bold text-[#059669] uppercase tracking-wide">AI Feedback</span><p className="text-xs text-gray-700 mt-1">{item.feedback}</p></div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}