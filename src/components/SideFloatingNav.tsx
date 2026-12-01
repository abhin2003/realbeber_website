import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

interface SideFloatingNavProps {
  activeSection?: string;
}

export const SideFloatingNav: React.FC<SideFloatingNavProps> = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    {
      sender: 'bot',
      text: 'Hey! I am the Realbeber Crunch Assistant. Have questions about our freeze-drying process or fruit flavors?',
    },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userText = chatMessage;
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setChatMessage('');

    setTimeout(() => {
      let reply = "100% Real Fruit, zero added sugar! Our sub-zero freeze-drying keeps 97% of vitamins with an incredible honeycomb crunch.";
      if (userText.toLowerCase().includes('mango')) {
        reply = "Our Alphonso Mango is blast-frozen at peak ripeness. It melts slightly then bursts with pure tropical crunch!";
      } else if (userText.toLowerCase().includes('jackfruit')) {
        reply = "Jackfruit brings sweet notes of pineapple, banana and melon in an airy crispy pod.";
      } else if (userText.toLowerCase().includes('process')) {
        reply = "We use a 3-step process: 1. Deep Freeze (-40°C), 2. Vacuum Dry (sublimation), 3. Crispy Snack sealed without preservatives!";
      }
      setMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Chat Bubble in Bottom Right matching reference video */}
      <div className="fixed bottom-6 right-6 z-40">
        {chatOpen ? (
          <div className="relative w-80 sm:w-96 bg-[#F8EEDF] rounded-2xl shadow-2xl border border-black/15 overflow-hidden flex flex-col h-[400px] animate-scale-in">
            {/* Header */}
            <div className="bg-[#29231F] text-[#F8EEDF] p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-heading font-bold text-xs uppercase tracking-wide">
                  Realbeber Crunch Assistant
                </span>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-neutral-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-3 text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] p-2.5 rounded-2xl ${
                      m.sender === 'user'
                        ? 'bg-[#29231F] text-white rounded-br-none'
                        : 'bg-white text-neutral-900 border border-black/10 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-2.5 bg-white/70 border-t border-black/10 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask about flavors, crunch, or tech..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="flex-1 bg-white border border-neutral-300 rounded-full px-3 py-1.5 text-xs text-neutral-800 focus:outline-none focus:border-black"
              />
              <button
                type="submit"
                className="p-2 rounded-full bg-[#29231F] text-white hover:bg-neutral-800 transition-colors"
              >
                <Send size={13} />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="w-13 h-13 rounded-full bg-[#29231F] text-[#F8EEDF] flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 hover:bg-neutral-800 transition-all cursor-pointer group"
            aria-label="Open Realbeber Chat"
          >
            <MessageSquare size={22} className="group-hover:rotate-6 transition-transform" />
          </button>
        )}
      </div>
    </>
  );
};
