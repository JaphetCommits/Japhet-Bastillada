import React, { useState, useRef, useEffect, FormEvent } from "react";

interface Message {
  role: "user" | "model";
  text: string;
}

export default function PortfolioChatbot(): React.JSX.Element {
  const formatMessageText = (text: string) => {
    // Split by ** to parse bold text
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} className="font-semibold">{part.slice(2, -2)}</strong>;
      }
      return (
        <span key={index}>
          {part.split('\n').map((line, i, arr) => (
            <React.Fragment key={i}>
              {line}
              {i < arr.length - 1 && <br />}
            </React.Fragment>
          ))}
        </span>
      );
    });
  };

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", text: "Hi! Ask me anything about Japhet's experience, skills, or projects!" }
  ]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Automatically scrolls the chat window to the newest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput("");
    
    // Optimistically update frontend UI with User text
    const updatedMessages: Message[] = [...messages, { role: "user", text: userMessage }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      // Exclude the initial welcome greeting from the history payload sent to the API
      const historyPayload = updatedMessages.slice(1);

      const apiUrl = import.meta.env.DEV ? "http://localhost:3001/api/chat" : "/api/chat";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: userMessage,
          history: historyPayload 
        }),
      });

      if (!response.ok) throw new Error("Failed to fetch response");

      const data = await response.json() as { reply: string };
      
      setMessages((prev) => [...prev, { role: "model", text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: "model", text: "Sorry, I ran into a connection issue. Try again!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed z-50 font-sans right-3 bottom-3 sm:right-5 sm:bottom-5"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          aria-label="Open chat with Japhet's assistant"
          className="bg-[hsl(var(--foreground))] text-[hsl(var(--background))] px-4 py-3 sm:px-5 text-sm sm:text-base shadow-xl hover:opacity-90 active:scale-95 transition duration-200 flex items-center gap-2"
        >
          <span>💬</span>
          <span className="hidden min-[380px]:inline">Chat with Japhet</span>
          <span className="min-[380px]:hidden">Chat</span>
        </button>
      )}

      {/* Chatbox Window Container */}
      {isOpen && (
        <div className="w-[calc(100vw-1.5rem)] sm:w-85 h-[min(75dvh,560px)] sm:h-100 bg-[hsl(var(--card))] rounded-xl shadow-2xl border border-[hsl(var(--border))] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[hsl(var(--foreground))] text-[hsl(var(--background))] p-4 flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[hsl(var(--background))] animate-pulse" />
              <span className="font-medium tracking-wide text-sm">Japhet Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} aria-label="Close chat" className="text-[hsl(var(--background))] hover:opacity-70 text-base w-9 h-9 -m-2 flex items-center justify-center">
              ✕
            </button>
          </div>

          {/* Conversation Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm bg-[hsl(var(--background))]">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`p-3 rounded-xl max-w-[85%] shadow-sm leading-relaxed ${
                  msg.role === "user" 
                    ? "bg-[hsl(var(--foreground))] text-[hsl(var(--background))] rounded-br-none" 
                    : "bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] rounded-bl-none border border-[hsl(var(--border))]"
                }`}>
                  {formatMessageText(msg.text)}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))] p-3 rounded-xl rounded-bl-none text-xs italic shadow-sm">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form Submission Footer */}
          <form onSubmit={handleSendMessage} className="border-t border-[hsl(var(--border))] p-3 bg-[hsl(var(--card))] flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
              placeholder="Ask about skills or background..."
              className="flex-1 min-w-0 border border-[hsl(var(--border))] rounded-lg px-3 py-2 text-base sm:text-sm bg-[hsl(var(--background))] text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--foreground))]/20 focus:border-[hsl(var(--foreground))]"
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={loading || !input.trim()}
              className="bg-[hsl(var(--foreground))] text-[hsl(var(--background))] px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
