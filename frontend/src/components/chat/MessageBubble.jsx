function MessageBubble({
  sender,
  text,
}) {

  const isUser = sender === "user";

  return (

    <div
      className={`flex ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >

      <div
        className={`max-w-[75%] flex gap-3 ${
          isUser
            ? "flex-row-reverse"
            : "flex-row"
        }`}
      >

        {/* AVATAR */}

        <div
          className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white font-bold shrink-0 shadow-lg ${
            isUser
              ? "bg-gradient-to-br from-pink-500 to-violet-600"
              : "bg-gradient-to-br from-violet-500 to-purple-700"
          }`}
        >

          {isUser ? "U" : "AI"}

        </div>

        {/* MESSAGE */}

        <div
          className={`px-5 py-4 rounded-3xl border backdrop-blur-xl ${
            isUser
              ? "bg-gradient-to-r from-violet-600 to-purple-500 border-violet-400/20 text-white rounded-br-md"
              : "bg-white/5 border-white/10 text-slate-200 rounded-bl-md"
          }`}
        >

          <p className="leading-relaxed text-[15px]">
            {text}
          </p>

          <p className="text-[11px] text-slate-400 mt-2">
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>

        </div>

      </div>

    </div>
  );
}

export default MessageBubble;