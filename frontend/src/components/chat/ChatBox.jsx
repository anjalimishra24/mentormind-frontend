import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingLoader from "./TypingLoader";

function ChatBox({ messages, typing }) {

  const bottomRef = useRef(null);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, typing]);

  return (

    <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">

      {messages.length === 0 && (

        <div className="h-full flex items-center justify-center">

          <div className="text-center">

            <h2 className="text-3xl font-bold text-white mb-3">
              Start your AI learning session 🚀
            </h2>

            <p className="text-slate-400">
              Ask viva, coding, HR or interview questions
            </p>

          </div>

        </div>

      )}

      {messages.map((msg, index) => (

        <MessageBubble
          key={index}
          sender={msg.sender}
          text={msg.text}
        />

      ))}

      {typing && <TypingLoader />}

      <div ref={bottomRef} />

    </div>
  );
}

export default ChatBox;