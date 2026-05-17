function TypingLoader() {

  return (

    <div className="flex items-end gap-3">

      {/* AI AVATAR */}

      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.45)]">

        AI

      </div>

      {/* TYPING BOX */}

      <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 flex gap-2 items-center backdrop-blur-xl">

        <div className="w-2.5 h-2.5 bg-violet-400 rounded-full animate-bounce"></div>

        <div className="w-2.5 h-2.5 bg-violet-400 rounded-full animate-bounce delay-100"></div>

        <div className="w-2.5 h-2.5 bg-violet-400 rounded-full animate-bounce delay-200"></div>

      </div>

    </div>

  );
}

export default TypingLoader;