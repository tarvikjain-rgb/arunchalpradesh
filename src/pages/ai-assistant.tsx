import { useState, useRef, useEffect } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { motion } from "framer-motion";
import { Bot, Send, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

const suggestedQuestions = [
  "Best places to visit?",
  "Tell me about Tawang",
  "Best food in Arunachal?",
  "Which festival is in winter?",
  "Photography spots"
];

const predefinedResponses: Record<string, string> = {
  "Best places to visit?": "Arunachal Pradesh has incredible destinations! Top picks: 🏔 Tawang Monastery (Asia's largest at 10,000ft), 🌿 Ziro Valley (UNESCO tentative list, serene Apatani village landscapes), 🐾 Namdapha National Park (highest biodiversity in India), ❄️ Sela Pass (13,700ft snow-capped pass), and 🏞 Mechuka (untouched valley near China border). Each offers a completely different experience!",
  "Tell me about Tawang": "Tawang is a breathtaking town in western Arunachal Pradesh at ~10,000ft altitude. It's home to the famous Tawang Monastery — the largest Buddhist monastery in Asia and second largest in the world (after Potala Palace in Lhasa). Founded in the 17th century, it houses over 450 monks and thousands of ancient scriptures. The town is also birthplace of the 6th Dalai Lama. Best visited Oct-April. Don't miss the Sela Pass (13,700ft) on the way!",
  "Best food in Arunachal?": "Arunachal's cuisine is unique and delicious! Must-try: 🥟 Momos (steamed dumplings, best in Tawang), 🍜 Thukpa (hearty noodle soup perfect for cold mountain nights), 🎋 Bamboo Shoot Curry (earthy and flavorful, a staple across all tribes), 🥩 Lukter (smoked meat specialty of the Adi tribe), and Pika Pila (fermented bamboo with pork — an acquired taste!). Rice beer (apong) is the traditional drink at festivals.",
  "Which festival is in winter?": "Losar is the main winter festival — it's the Tibetan Buddhist New Year celebrated in January-February, mainly in Tawang and West Kameng. It features butter lamp lighting, monastery mask dances (Cham dance), and elaborate feasts. Nyokum (February) is another winter festival celebrated by the Nyishi tribe with prayers to Nyokum Yullo deity. Both involve traditional attire, music, and community gatherings!",
  "Photography spots": "Arunachal Pradesh is a photographer's paradise! 📸 Top spots: Tawang Monastery at sunrise, Sela Pass (cloud inversion and snowscapes), Ziro Valley (paddy terraces and Apatani villages), Namdapha (birding — 500+ species!), Mechuka (prayer flags against Himalayan peaks), and tribal festivals like Losar and Nyokum for incredible portrait photography. Golden hour at Bomdila offers stunning Himalayan panoramas. Permits required — apply in advance!"
};

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: "Hi! I'm Aru AI, your guide to Arunachal Pradesh. Ask me anything!" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const responseText = predefinedResponses[text] || "Great question! Arunachal Pradesh is full of wonders waiting to be discovered. I'm Aru AI, your dedicated guide to the Land of Dawn-Lit Mountains. Ask me about places, festivals, food, wildlife, tribes, or travel tips — I'm here to help you explore! 🏔";
      
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'ai', content: responseText };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <MobileShell hideNav>
      <Header title="Aru AI" backTo="/home" />
      
      <div className="flex flex-col h-[calc(100dvh-64px)] bg-[#f8f9fa] dark:bg-background">
        
        {/* Suggested Chips */}
        <div className="px-4 py-3 bg-background border-b border-border overflow-x-auto whitespace-nowrap hide-scrollbar flex gap-2">
          {suggestedQuestions.map(q => (
            <button 
              key={q}
              onClick={() => handleSend(q)}
              className="inline-block px-3 py-1.5 bg-muted hover:bg-primary/10 hover:text-primary text-xs font-medium rounded-full transition-colors border border-border"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
          {messages.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id}
              className={cn("flex gap-3 max-w-[85%]", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}
            >
              <div className={cn("w-8 h-8 rounded-full flex shrink-0 items-center justify-center text-white", msg.role === 'ai' ? "bg-gradient-to-br from-primary to-emerald-600" : "bg-gradient-to-br from-accent to-orange-500")}>
                {msg.role === 'ai' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
              </div>
              <div className={cn(
                "p-3 rounded-2xl text-sm shadow-sm leading-relaxed", 
                msg.role === 'user' 
                  ? "bg-accent text-accent-foreground rounded-tr-sm" 
                  : "bg-white dark:bg-card border border-border text-foreground rounded-tl-sm glass-panel"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-card border border-border rounded-tl-sm flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary/40 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Ask about Arunachal..."
              className="flex-1 h-12 bg-muted rounded-full px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
            />
            <button 
              onClick={() => handleSend(input)}
              disabled={!input.trim()}
              className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </MobileShell>
  );
}
