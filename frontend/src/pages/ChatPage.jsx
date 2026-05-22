import ReactMarkdown from "react-markdown";

import {
  useState,
  useEffect,
  useRef,
} from "react";

import toast from "react-hot-toast";

import Sidebar from "../components/layout/Sidebar";

import TypingLoader from "../components/chat/TypingLoader";

import {
  sendMessageToAI,
  getSingleChat,
  uploadResume,
} from "../services/chatService";

import {
  useSearchParams,
} from "react-router-dom";

function ChatPage() {

  // ================= STATES =================

  const [messages, setMessages] =
    useState([
      {
        sender: "ai",
        text:
          "Welcome back are you Ready for your next learning session?",
      },
    ]);

  const [input, setInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [mode, setMode] =
    useState("Career Mode");

  const [chatId, setChatId] =
    useState(null);

  const [code, setCode] =
    useState("");

  const [
    showCodeEditor,
    setShowCodeEditor,
  ] = useState(false);

  const recognitionRef =
    useRef(null);

  const bottomRef =
    useRef(null);

  const [searchParams] =
    useSearchParams();

  const selectedChatId =
    searchParams.get("id");

  // ================= LOAD CHAT =================

  useEffect(() => {

    if (selectedChatId) {

      loadChat();

    }

  }, [selectedChatId]);

  // ================= AUTO SCROLL =================

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages]);

  // ================= MODE =================

  useEffect(() => {

    if (
      mode === "Coding Mode"
    ) {

      setShowCodeEditor(true);

    } else {

      setShowCodeEditor(false);

    }

  }, [mode]);

  // ================= LOAD OLD CHAT =================

  const loadChat = async () => {

    try {

      const data =
        await getSingleChat(
          selectedChatId
        );

      setChatId(data._id);

      setMessages(data.messages);

    } catch (error) {

      console.log(error);

    }

  };

  // ================= VOICE INPUT =================

  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert(
        "Speech Recognition not supported"
      );

      return;

    }

    const recognition =
      new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = false;

    recognition.interimResults = true;

    recognition.onresult = (
      event
    ) => {

      const transcript =
        event.results[
          event.results.length - 1
        ][0].transcript;

      setInput(transcript);

    };

    recognition.start();

    recognitionRef.current =
      recognition;

  };

  // ================= SEND MESSAGE =================

  const sendMessage = async () => {

    if (!input.trim()) return;

    const cleanInput = input;

    const userMessage = {
      sender: "user",
      text: cleanInput,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setInput("");

    setLoading(true);

    try {

      const finalPrompt = `
Mode: ${mode}

User Question:
${cleanInput}

Code:
${code}
`;

      const data =
        await sendMessageToAI(
          finalPrompt,
          chatId
        );

      if (
        !chatId &&
        data.chatId
      ) {

        setChatId(
          data.chatId
        );

      }

      const aiMessage = {
        sender: "ai",
        text: data.reply,
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

    } catch (error) {

      const aiMessage = {
        sender: "ai",
        text:
          error.response?.data
            ?.message ||
          "AI failed to respond",
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

    }

    setLoading(false);

  };

  // ================= RESUME UPLOAD =================

  const handleFileUpload =
    async (e) => {

      const file =
        e.target.files[0];

      if (!file) return;

      toast.loading(
        "Analyzing Resume..."
      );

      try {

        const data =
          await uploadResume(
            file
          );

        toast.dismiss();

        toast.success(
          "Resume analyzed successfully"
        );

        const aiMessage = {
          sender: "ai",
          text: data.response,
        };

        setMessages((prev) => [
          ...prev,
          aiMessage,
        ]);

      } catch (error) {

        toast.dismiss();

        toast.error(
          "Resume analysis failed"
        );

        console.log(error);

      }

    };

  // ================= MOCK INTERVIEW =================

  const startMockInterview =
    () => {

      const aiMessage = {
        sender: "ai",
        text:
`# 🎤 Mock Interview Started

## Question 1

Tell me about yourself and your technical background.`,
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

    };

  // ================= UI =================

  return (

    <div className="h-screen w-full flex bg-[#020617] overflow-hidden">

      {/* SIDEBAR */}

      <Sidebar />

      {/* RIGHT */}

      <div className="flex-1 flex flex-col overflow-hidden min-h-0">

        {/* HEADER */}

        <div className="h-20 border-b border-white/10 flex items-center justify-between px-6 lg:px-8 bg-black/10 backdrop-blur-xl shrink-0">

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

        {/* TOP */}

        <div className="px-6 lg:px-8 py-5 border-b border-white/10 shrink-0">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            <div>

              <h2 className="text-xl font-semibold text-white">
                Workspace Mode
              </h2>

              <p className="text-slate-400 text-sm mt-1">
                Choose your preparation category
              </p>

            </div>

            <div className="flex gap-3 flex-wrap">

              <select
                value={mode}
                onChange={(e) => {

                  setMode(
                    e.target.value
                  );

                  toast.success(
                    `${e.target.value} Activated`
                  );

                }}
  className="bg-[#111827] border border-white/10 text-white px-4 py-3 rounded-xl outline-none text-sm appearance-none"              >

               <option value="Career Mode">
  💼 Career Interview
</option>

<option value="Viva Mode">
  🎓 Viva Preparation
</option>

<option value="Coding Mode">
  💻 Coding Practice
</option>

<option value="HR Mode">
  🗣️ HR Mock Round
</option>
              </select>

              <button
                onClick={
                  startMockInterview
                }
                className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-3 rounded-xl text-sm"
              >
                🎤 Start Mock Interview
              </button>

            </div>

          </div>

        </div>

        {/* CHAT */}

        <div className="flex-1 overflow-y-auto px-6 lg:px-8 py-6 space-y-6 min-h-0">

          {messages.map(
            (msg, index) => (

              <div
                key={index}
                className={`flex ${
                  msg.sender ===
                  "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div className="max-w-[85%] lg:max-w-[60%] flex gap-3">

                  {msg.sender ===
                    "ai" && (

                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white font-bold text-sm shrink-0">
                      AI
                    </div>

                  )}

                  <div
                    className={`px-5 py-4 rounded-2xl text-sm leading-relaxed overflow-x-auto ${
                      msg.sender ===
                      "user"
                        ? "bg-gradient-to-r from-violet-600 to-purple-500 text-white"
                        : "bg-white/5 border border-white/10 text-slate-200"
                    }`}
                  >

                    {msg.sender ===
                    "ai" ? (

                      <div className="prose prose-invert max-w-none">

                        <ReactMarkdown>
                          {msg.text}
                        </ReactMarkdown>

                      </div>

                    ) : (

                      msg.text

                    )}

                  </div>

                </div>

              </div>

            )
          )}

          {loading &&
            <TypingLoader />}

          <div ref={bottomRef} />

        </div>

        {/* INPUT */}

        <div className="p-4 lg:p-5 border-t border-white/10 bg-black/10 backdrop-blur-xl shrink-0">

          <div className="max-w-4xl mx-auto">

            {/* CODE */}

            {showCodeEditor && (

              <textarea
                value={code}
                onChange={(e) =>
                  setCode(
                    e.target.value
                  )
                }
                placeholder="Write your code here..."
                className="w-full h-56 bg-[#0B1120] border border-white/10 rounded-2xl p-4 text-white outline-none resize-none font-mono text-sm mb-4"
              />

            )}

            {/* INPUT BOX */}

            <div className="bg-white/5 border border-white/10 rounded-2xl px-3 py-3 flex items-center gap-3">

              {/* FILE */}

              <input
                type="file"
                id="fileUpload"
                className="hidden"
                onChange={
                  handleFileUpload
                }
              />

              <label
                htmlFor="fileUpload"
                className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 cursor-pointer"
              >
                📎
              </label>

              {/* INPUT */}

              <input
                type="text"
                placeholder="Ask anything..."
                className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-500 text-sm"
                value={input}
                onChange={(e) =>
                  setInput(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {

                  if (
                    e.key === "Enter"
                  ) {

                    sendMessage();

                  }

                }}
              />

              {/* MIC */}

              <button
                onClick={
                  startListening
                }
                className="px-4 py-2 rounded-xl bg-purple-600 text-white"
              >
                🎤
              </button>

              {/* SEND */}

              <button
                onClick={
                  sendMessage
                }
                className="bg-gradient-to-r from-violet-600 to-purple-500 hover:opacity-90 transition px-5 py-2.5 rounded-xl text-white text-sm"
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