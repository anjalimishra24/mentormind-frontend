import { useState } from "react";

import {
  FiSend,
  FiPaperclip,
} from "react-icons/fi";

function ChatInput({
  onSend,
}) {

  const [input, setInput] = useState("");

  const handleSend = () => {

    if (!input.trim()) return;

    onSend(input);

    setInput("");

  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {

      e.preventDefault();

      handleSend();

    }

  };

  return (

    <div className="border-t border-white/10 p-5 bg-black/20 backdrop-blur-xl">

      <div className="max-w-5xl mx-auto flex items-center gap-3 bg-white/5 border border-white/10 rounded-3xl px-4 py-3">

        {/* UPLOAD */}

        <button className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition">

          <FiPaperclip size={18} />

        </button>

        {/* INPUT */}

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything..."
          className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-500"
        />

        {/* SEND */}

        <button
          onClick={handleSend}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-500 text-white font-medium hover:opacity-90 transition shadow-[0_0_20px_rgba(139,92,246,0.4)]"
        >

          <FiSend size={18} />

        </button>

      </div>

    </div>
  );
}

export default ChatInput;