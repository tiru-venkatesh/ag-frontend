import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { motion } from "motion/react";
import axios from "axios";

import FloatingParticles from "./components/FloatingParticles";
import ChatBubble from "./components/ChatBubble";
import TypingIndicator from "./components/TypingIndicator";

export default function App() {

  /*
  ========================================
  STATES
  ========================================
  */

  const [message, setMessage] = useState("");

  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      text: "Ayy 👀 I'm RealMind. What's happening today?",
      isUser: false,
    },
  ]);

  /*
  ========================================
  AUTO SCROLL
  ========================================
  */

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, isTyping]);

  /*
  ========================================
  SEND MESSAGE
  ========================================
  */

  const handleSend = async () => {

    if (!message.trim()) return;

    /*
    ----------------------------------------
    USER MESSAGE
    ----------------------------------------
    */

    const userMessage = {
      text: message,
      isUser: true,
    };

    /*
    ----------------------------------------
    UPDATE UI
    ----------------------------------------
    */

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;

    setMessage("");

    setIsTyping(true);

    try {

      /*
      ----------------------------------------
      API CALL
      ----------------------------------------
      */

      const response = await axios.post(
        "https://ag-80qr.onrender.com/api/chat",
        {
          message: currentMessage,
        }
      );

      /*
      ----------------------------------------
      AI RESPONSE
      ----------------------------------------
      */

      const aiMessage = {
        text: response.data.response,
        isUser: false,
      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (error) {

      console.log(error);

      /*
      ----------------------------------------
      ERROR MESSAGE
      ----------------------------------------
      */

      setMessages((prev) => [
        ...prev,
        {
          text: "Ayy 😭 something broke. Try again.",
          isUser: false,
        },
      ]);
    }

    setIsTyping(false);
  };

  return (

    <div className="size-full bg-[#0A0A0A] overflow-hidden relative font-[Inter]">

      <FloatingParticles />

      {/* Ambient Lights */}

      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Main */}

      <div className="relative z-10 size-full flex flex-col">

        {/* Navbar */}

        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="px-4 md:px-8 py-4 md:py-5 flex items-center justify-between backdrop-blur-xl bg-white/5 border-b border-white/10"
        >

          <div className="flex items-center gap-2 md:gap-3">

            {/* AI Orb */}

            <motion.div

              animate={{
                boxShadow: [
                  "0 0 20px rgba(168,85,247,0.5)",
                  "0 0 40px rgba(59,130,246,0.8)",
                  "0 0 20px rgba(168,85,247,0.5)",
                ],
              }}

              transition={{
                duration: 3,
                repeat: Infinity,
              }}

              className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center"
            >

              <div className="w-4 h-4 rounded-full bg-white/90" />

            </motion.div>

            <h1 className="text-lg md:text-xl text-white tracking-tight">
              RealMind
            </h1>

          </div>

          {/* Online Status */}

          <div className="flex items-center gap-2">

            <motion.div

              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}

              transition={{
                duration: 2,
                repeat: Infinity,
              }}

              className="w-2 h-2 rounded-full bg-green-400"
            />

            <span className="text-white/60 text-sm">
              Online
            </span>

          </div>

        </motion.nav>

        {/* Chat Area */}

        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-8 md:py-12">

          {/* Welcome */}

          <motion.div

            initial={{ opacity: 0, y: 30 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.8 }}

            className="text-center mb-12 mt-6"
          >

            <h2 className="text-4xl bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent tracking-tight">

              Hey 👀

            </h2>

            <p className="text-white/50 text-lg mt-2">
              What's happening today?
            </p>

          </motion.div>

          {/* Messages */}

          <div className="max-w-4xl mx-auto">

            {messages.map((msg, idx) => (

              <ChatBubble
                key={idx}
                message={msg.text}
                isUser={msg.isUser}
                delay={idx * 0.05}
              />
            ))}

            {/* Typing */}

            {isTyping && (

              <div className="flex justify-start mb-4">

                <div
                  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-lg shadow-purple-500/10"
                  style={{
                    boxShadow:
                      "0 8px 32px rgba(168,85,247,0.1)",
                  }}
                >

                  <TypingIndicator />

                </div>

              </div>
            )}

            {/* Bottom Ref */}

            <div ref={bottomRef} />

          </div>

        </div>

        {/* Input */}

        <motion.div

          initial={{ y: 100, opacity: 0 }}

          animate={{ y: 0, opacity: 1 }}

          transition={{ duration: 0.6 }}

          className="px-4 md:px-8 py-4 md:py-6 backdrop-blur-xl bg-white/5 border-t border-white/10"
        >

          <div className="max-w-4xl mx-auto">

            <div

              className="flex items-center gap-3 px-4 md:px-6 py-3 md:py-4 rounded-full backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl"

              style={{
                boxShadow:
                  "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >

              {/* Input */}

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}

                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSend();
                  }
                }}

                placeholder="Message RealMind..."

                className="flex-1 bg-transparent outline-none text-white placeholder:text-white/40"
              />

              {/* Send Button */}

              <motion.button

                whileHover={{ scale: 1.05 }}

                whileTap={{ scale: 0.95 }}

                onClick={handleSend}

                className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center"

                style={{
                  boxShadow: message.trim()
                    ? "0 0 24px rgba(168,85,247,0.6), 0 0 48px rgba(59,130,246,0.4)"
                    : "0 4px 12px rgba(168,85,247,0.3)",
                }}
              >

                <Send className="w-5 h-5 text-white" />

              </motion.button>

            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
}