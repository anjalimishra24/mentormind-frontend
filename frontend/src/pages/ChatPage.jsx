import { useState } from "react";
import toast from "react-hot-toast";

import Sidebar from "../components/layout/Sidebar";
import TypingLoader from "../components/chat/TypingLoader";


function ChatPage() {

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Welcome back Anjali 👋 Ready for your next learning session?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [mode, setMode] = useState("Career Mode");

  // ================= SEND =================

  const sendMessage = () => {

    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    setInput("");

    setLoading(true);

    setTimeout(() => {

      let response = "";

      switch (mode) {

        case "Viva Mode":
          response =
            "This looks like an important viva topic. Let's revise the core concepts and possible viva questions.";
          break;

        case "Coding Mode":
          response =
            "Let's solve this step-by-step with optimized coding logic and interview approach.";
          break;

        case "HR Mode":
          response =
            "Here’s a professional HR-style answer with confidence and communication tips.";
          break;

        default:
          response =
            "This is a strong interview topic. Let's prepare a professional answer together.";

      }

      const aiMessage = {
        sender: "ai",
        text: response,
      };

      setMessages((prev) => [...prev, aiMessage]);

      setLoading(false);

    }, 1200);

  };

  // ================= FILE =================

  const handleFileUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    toast.success(`${file.name} uploaded`);

    const aiMessage = {
      sender: "ai",
      text: `${file.name} uploaded successfully.`,
    };

    setMessages((prev) => [...prev, aiMessage]);

  };

const handleSuggestedQuestion = (question) => {

  setInput(question);

  setTimeout(() => {

    const userMessage = {
      sender: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    setTimeout(() => {

      const aiMessage = {
        sender: "ai",
        text: `Let's start preparing for "${question}" 🚀`,
      };

      setMessages((prev) => [...prev, aiMessage]);

      setLoading(false);

    }, 1200);

  }, 100);
};

  return (

    <div className="relative flex h-screen overflow-hidden bg-[#020617]">

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#020617] to-black" />

      {/* GLOWS */}

      <div className="absolute top-[-180px] left-[-180px] w-[420px] h-[420px] bg-violet-700 opacity-20 blur-[140px] rounded-full" />

      <div className="absolute bottom-[-200px] right-[-120px] w-[400px] h-[400px] bg-blue-700 opacity-10 blur-[140px] rounded-full" />

      {/* PLANET */}

      <div className="absolute top-16 right-10 w-24 h-24 rounded-full bg-gradient-to-br from-slate-100 via-violet-300 to-slate-900 opacity-40 blur-sm shadow-[0_0_80px_rgba(255,255,255,0.15)]" />

      {/* STARS */}

      <div className="absolute top-24 left-24 w-2 h-2 bg-white rounded-full shadow-[0_0_15px_white]" />

      <div className="absolute top-52 left-[45%] w-1.5 h-1.5 bg-violet-300 rounded-full shadow-[0_0_10px_violet]" />

      <div className="absolute bottom-24 right-20 w-2 h-2 bg-white rounded-full shadow-[0_0_15px_white]" />

      {/* MAIN */}

      <div className="relative z-10 flex w-full">

        <Sidebar />

        {/* CONTENT */}

        <div className="flex-1 flex flex-col overflow-hidden">

          {/* HEADER */}

          <div className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-8 bg-black/10 backdrop-blur-xl">

            <div>

              <h1 className="text-2xl lg:text-3xl font-bold text-white">
                AI Learning Workspace
              </h1>

              <p className="text-slate-400 text-sm mt-1">
                Adaptive Viva, HR & Interview Intelligence
              </p>

            </div>

            <div className="hidden md:flex bg-violet-600/20 text-violet-300 px-4 py-2 rounded-xl border border-violet-500/20 text-sm">
              AI Active
            </div>

          </div>

          {/* TOP SECTION */}

          <div className="px-6 lg:px-8 pt-5">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

              <div>

                <h2 className="text-xl font-semibold text-white">
                  Workspace Mode
                </h2>

                <p className="text-slate-400 text-sm mt-1">
                  Choose your preparation category
                </p>

              </div>

              <select
                value={mode}
                onChange={(e) => {
                  setMode(e.target.value);
                  toast.success(`${e.target.value} Activated`);
                }}
                className="bg-white/5 border border-white/10 text-white px-4 py-3 rounded-xl outline-none text-sm backdrop-blur-xl"
              >

                <option value="Viva Mode" className="bg-[#0f172a]">
                  🎓 Viva Preparation
                </option>

                <option value="Career Mode" className="bg-[#0f172a]">
                  💼 Career Interview
                </option>

                <option value="Coding Mode" className="bg-[#0f172a]">
                  💻 Coding Practice
                </option>

                <option value="HR Mode" className="bg-[#0f172a]">
                  🗣️ HR Mock Round
                </option>

              </select>

            </div>

            {/* MODE CARD */}

            <div className="mt-4 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl">

              <h3 className="text-lg font-semibold text-white">
                {mode}
              </h3>

              <p className="text-slate-400 text-sm mt-2">

                {mode === "Viva Mode"
                  ? "Upload syllabus and prepare for practical viva questions."
                  : mode === "Career Mode"
                  ? "Practice resume interviews and communication skills."
                  : mode === "Coding Mode"
                  ? "Solve DSA and coding interview questions."
                  : "Practice confidence and HR communication skills."}

              </p>

            </div>

          </div>

          {/* CHAT */}

<div className="flex-1 overflow-y-auto px-6 lg:px-8 py-6 space-y-6">

  {messages.map((msg, index) => (

    <div
      key={index}
      className={`flex ${
        msg.sender === "user"
          ? "justify-end"
          : "justify-start"
      }`}
    >

      <div className="max-w-[85%] lg:max-w-[60%] flex gap-3">

        {msg.sender === "ai" && (

          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-[0_0_20px_rgba(139,92,246,0.45)]">

            AI

          </div>

        )}

        <div
          className={`px-5 py-4 rounded-2xl text-sm leading-relaxed ${
            msg.sender === "user"
              ? "bg-gradient-to-r from-violet-600 to-purple-500 text-white"
              : "bg-white/5 border border-white/10 text-slate-200 backdrop-blur-xl"
          }`}
        >

          {msg.text}

        </div>

      </div>

    </div>

  ))}

  {/* TYPING */}

  {loading && <TypingLoader />}

</div>

          {/* INPUT */}

          <div className="p-4 lg:p-5 border-t border-white/10 bg-black/10 backdrop-blur-xl">

            <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-2xl px-3 py-3 flex items-center gap-3 backdrop-blur-xl">

              {/* FILE */}

              <input
                type="file"
                id="fileUpload"
                className="hidden"
                onChange={handleFileUpload}
              />

              <label
                htmlFor="fileUpload"
                className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 cursor-pointer transition shrink-0"
              >

                📎

              </label>

              {/* INPUT */}

              <input
                type="text"
                placeholder="Ask anything..."
                className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-500 text-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {

                  if (e.key === "Enter") {

                    sendMessage();

                  }

                }}
              />

              {/* SEND */}

              <button
                onClick={sendMessage}
                className="bg-gradient-to-r from-violet-600 to-purple-500 hover:opacity-90 transition px-5 py-2.5 rounded-xl text-white text-sm shadow-[0_0_20px_rgba(139,92,246,0.35)]"
              >

                Send

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ChatPage;