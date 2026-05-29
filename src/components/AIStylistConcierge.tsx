/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";
import { MessageSquare, Send, Sparkles, User, RefreshCw, Phone, Mail } from "lucide-react";

const SUGGESTIONS = [
  "Sketch a bridal wedding gown design.",
  "Draw an image of a traditional silk Bubu.",
  "Create a picture of a charcoal bespoke suit.",
  "Fabric guide: Italian Wool vs Cashmere.",
];

interface AIStylistConciergeProps {
  onSelectAiImage?: (url: string) => void;
  selectedAiImage?: string | null;
}

export default function AIStylistConcierge({ onSelectAiImage, selectedAiImage }: AIStylistConciergeProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Welcome to V.S Couture Signature. I am your personal AI Couture Consultant. How can I guide your style journey today? I can advise on textile drapes, wedding specifications, tuxedo fits, or help draft patterns. Try asking: 'sketch a bridal wedding gown design'!",
      timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsLoading(true);

    try {
      const history = [...messages, userMsg].map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok) {
        throw new Error("Failed to connect with styling server.");
      }

      const data = await res.json();
      
      let rawText = data.reply || "";
      let cleanedContent = rawText;
      let imageUrl: string | undefined = undefined;
      let imagePrompt: string | undefined = undefined;

      const imgMatch = rawText.match(/\[IMAGE:\s*([^\]]+)\]/i);
      if (imgMatch) {
        imagePrompt = imgMatch[1].trim();
        const randSeed = Math.floor(Math.random() * 1000000);
        imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt)}?width=1024&height=1024&nologo=true&seed=${randSeed}`;
        cleanedContent = rawText.replace(imgMatch[0], "").trim();
      }

      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: cleanedContent,
        imageUrl,
        imagePrompt,
        timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: "I apologize, but my fibers crossed for a brief moment. Please try again, or connect directly with our master tailor at 09161288183 for bespoke styling advice.",
        timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "Virtual consultation reset. Let's design a new signature masterpiece. Ask me: 'Create a picture of an olive green bespoke suit with peak lapels'!",
        timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <section id="ai-stylist" className="py-20 bg-[#F9F7F2] border-t border-[#D4C4B5]/40 text-[#1A1A1A] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,115,85,0.05),transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Brand Intro Column - Span 5 */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-xs font-mono tracking-[0.25em] text-[#8B7355] uppercase mb-3 font-bold"
            >
              virtual couture coordinator
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-serif text-[#1A1A1A] mb-6 font-light leading-tight"
            >
              AI Custom Style Advisor
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#1A1A1A]/70 text-xs leading-relaxed mb-8 font-light font-sans"
            >
              Collaborate immediately with our virtual styling assistant. Draft lookbook structures, query high-fashion garment outlines, and find answers on custom drapery choices. 
            </motion.p>

            {/* Quick Contact Links */}
            <div className="space-y-4 pt-6 border-t border-[#D4C4B5]/40">
              <div className="flex items-center gap-3 text-xs text-neutral-600 font-sans">
                <div className="w-8 h-8 rounded-none bg-white border border-[#D4C4B5] flex items-center justify-center text-[#8B7355]">
                  <Phone size={14} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono font-medium">SHOWROOM CALLS</p>
                  <a href="tel:09161288183" id="stylist-phone-link" className="hover:text-[#8B7355] transition-colors font-bold text-[#1A1A1A]/85">09161288183</a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-neutral-600 font-sans">
                <div className="w-8 h-8 rounded-none bg-white border border-[#D4C4B5] flex items-center justify-center text-[#8B7355]">
                  <Mail size={14} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono font-medium">ATELIER ENQUIRIES</p>
                  <a href="mailto:info@vscouturesignature.com" id="stylist-email-link" className="hover:text-[#8B7355] transition-colors font-bold text-[#1A1A1A]/85">info@vscouturesignature.com</a>
                </div>
              </div>
            </div>
          </div>

          {/* Elegant Chat Interface - Span 7 */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-[#D4C4B5]/85 rounded-none overflow-hidden shadow-2xl flex flex-col h-[520px]">
              
              {/* Chat Top bar */}
              <div className="px-6 py-4 bg-[#FAF7ED] border-b border-[#D4C4B5]/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-[#8B7355]/10 border border-[#8B7355]/30 flex items-center justify-center text-[#8B7355]">
                      <Sparkles size={16} className="animate-pulse" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif text-[#1A1A1A] uppercase tracking-wide font-normal">
                      VS Couture AI Stylist
                    </h4>
                    <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                      ONLINE CONSULTANT
                    </p>
                  </div>
                </div>

                <button
                  id="btn-clear-chat"
                  onClick={clearChat}
                  title="Reset consultation session"
                  className="p-2 text-neutral-400 hover:text-[#1A1A1A] hover:bg-[#EDE9E1] rounded-none transition-all"
                >
                  <RefreshCw size={14} className="text-[#8B7355]" />
                </button>
              </div>

              {/* Chat Messages */}
              <div 
                ref={scrollRef}
                className="flex-grow p-6 overflow-y-auto space-y-4 bg-gradient-to-b from-[#FAF7ED] to-[#F9F7F2]"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    id={`chat-msg-${msg.id}`}
                    className={`flex items-start gap-3.5 max-w-[85%] ${
                      msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                    }`}
                  >
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-none flex items-center justify-center shrink-0 border ${
                      msg.role === "user" 
                        ? "bg-[#1A1A1A] border-[#1A1A1A] text-[#FAF7ED]"
                        : "bg-[#8B7355]/10 border border-[#8B7355]/20 text-[#8B7355]"
                    }`}>
                      {msg.role === "user" ? <User size={13} /> : <Sparkles size={13} />}
                    </div>

                    {/* Bubble */}
                    <div className="flex flex-col">
                      <div className={`px-4 py-3 rounded-none text-[12.5px] leading-relaxed font-sans ${
                        msg.role === "user"
                          ? "bg-[#8B7355] text-white font-medium"
                          : "bg-white border border-[#D4C4B5]/70 text-[#1A1A1A]/90 font-light"
                      }`}>
                        {msg.content}
                      </div>

                      {/* Display Sketch Image Frame for the user */}
                      {msg.imageUrl && (
                        <div className="mt-3 border border-[#D4C4B5]/60 bg-[#FAF7ED]/45 p-2 shadow-sm max-w-[280px] sm:max-w-xs rounded-none self-start">
                          <div className="relative aspect-square w-full bg-[#EDE9E1] overflow-hidden border border-[#D4C4B5]/30 group/img">
                            <img
                              src={msg.imageUrl}
                              alt={msg.imagePrompt || "Custom style suggestion illustration"}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                            />
                            
                            {/* Prompt details overlay inside the chat */}
                            <div className="absolute inset-0 bg-[#1A1A1A]/85 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 text-[9px] sm:text-[10px] text-[#FAF7ED] font-sans">
                              <p className="font-mono uppercase text-[8px] tracking-widest text-[#8B7355] font-bold mb-1">Couture Prompt Details</p>
                              <p className="leading-relaxed font-light">{msg.imagePrompt}</p>
                            </div>
                          </div>
                          
                          <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 pt-1">
                            <span className="text-[8px] font-mono uppercase tracking-wider text-[#8B7355] font-bold flex items-center gap-1">
                              <Sparkles size={9} className="animate-spin text-[#8B7355]" /> AI Sketch
                            </span>
                            
                            <button
                              type="button"
                              onClick={() => {
                                if (onSelectAiImage && msg.imageUrl) {
                                  onSelectAiImage(msg.imageUrl);
                                  const el = document.getElementById("appointments");
                                  if (el) {
                                    el.scrollIntoView({ behavior: "smooth" });
                                  }
                                }
                              }}
                              className={`text-[8.5px] font-mono tracking-wider uppercase px-2 py-1 transition-all ${
                                selectedAiImage === msg.imageUrl
                                  ? "bg-emerald-600 text-white font-bold"
                                  : "bg-[#1A1A1A] text-[#FAF7ED] hover:bg-[#8B7355] font-bold"
                              }`}
                            >
                              {selectedAiImage === msg.imageUrl ? "✓ Reference Applied" : "Apply as reference"}
                            </button>
                          </div>
                        </div>
                      )}

                      <span className={`text-[9px] font-mono mt-1 text-neutral-400 ${
                        msg.role === "user" ? "text-right" : "text-left"
                      }`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-3 mr-auto max-w-[85%]">
                    <div className="w-8 h-8 rounded-none bg-[#8B7355]/10 border border-[#8B7355]/20 text-[#8B7355] flex items-center justify-center shrink-0">
                      <Sparkles size={13} className="animate-spin" />
                    </div>
                    <div className="px-4 py-3 bg-white border border-[#D4C4B5]/60 text-neutral-550 text-xs rounded-none italic leading-relaxed animate-pulse">
                      Tailoring style recommendation...
                    </div>
                  </div>
                )}
              </div>

              {/* Suggestions row */}
              {messages.length === 1 && (
                <div className="px-6 py-2.5 bg-[#FAF7ED] border-t border-[#D4C4B5]/20 overflow-x-auto flex gap-2 no-scrollbar">
                  {SUGGESTIONS.map((s, idx) => (
                    <button
                      key={idx}
                      id={`btn-suggestion-${idx}`}
                      onClick={() => handleSendMessage(s)}
                      className="text-[10px] tracking-wide text-neutral-600 bg-white hover:bg-[#8B7355]/10 hover:text-[#1A1A1A] hover:border-[#8B7355]/30 px-3 py-1.5 border border-[#D4C4B5] rounded-none transition-all shrink-0 font-sans"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Chat Input form */}
              <div className="p-4 bg-[#FAF7ED] border-t border-[#D4C4B5]/20">
                <form
                  id="form-chat-send"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage(inputVal);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="Ask about silk linings, dress sketches, wool drapes..."
                    className="flex-grow px-4 py-3 bg-white border border-[#D4C4B5] rounded-none text-xs text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#8B7355]"
                  />
                  <button
                    id="btn-chat-submit"
                    type="submit"
                    title="Send consultation request"
                    className="w-11 h-11 rounded-none bg-[#1A1A1A] text-white flex items-center justify-center hover:bg-[#8B7355] transition-colors shadow-lg"
                  >
                    <Send size={15} />
                  </button>
                </form>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
