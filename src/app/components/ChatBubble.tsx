import { motion } from "motion/react";

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  delay?: number;
}

export default function ChatBubble({ message, isUser, delay = 0 }: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3 md:mb-4`}
    >
      <div
        className={`max-w-[85%] md:max-w-[75%] px-4 md:px-5 py-3 md:py-3.5 rounded-3xl backdrop-blur-xl ${
          isUser
            ? "bg-gradient-to-br from-blue-600/40 to-purple-600/40 border border-blue-500/30 shadow-lg shadow-blue-500/20"
            : "bg-white/5 border border-white/10 shadow-lg shadow-purple-500/10"
        }`}
        style={{
          boxShadow: isUser
            ? "0 8px 32px rgba(59, 130, 246, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
            : "0 8px 32px rgba(168, 85, 247, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        }}
      >
        <p className="text-white/90 tracking-tight leading-relaxed text-sm md:text-base">{message}</p>
      </div>
    </motion.div>
  );
}
