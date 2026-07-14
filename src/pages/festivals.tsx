import { useState } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { festivals } from "@/data/content";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function Festivals() {
  const [activeTab, setActiveTab] = useState<string>("history");

  return (
    <MobileShell>
      <Header title="Festivals" />
      <div className="p-4 space-y-6">
        
        {festivals.map((fest, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={fest.id}
            className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm"
          >
            <div className="p-5 bg-gradient-to-br from-pink-500/10 to-rose-500/10 border-b border-border">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold font-serif text-foreground">{fest.name}</h2>
                  <p className="text-sm font-medium text-primary mt-1">Tribe: {fest.tribe}</p>
                </div>
                <div className="bg-background px-3 py-1.5 rounded-full border border-border flex items-center gap-2 shadow-sm">
                  <Calendar className="w-4 h-4 text-rose-500" />
                  <span className="text-xs font-bold">{fest.time}</span>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex gap-2 mb-4 border-b border-border pb-2 overflow-x-auto hide-scrollbar">
                {['history', 'celebration', 'food'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(`${fest.id}-${tab}`)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                      (activeTab === `${fest.id}-${tab}` || (activeTab === 'history' && !activeTab.includes(fest.id))) 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div className="text-sm leading-relaxed text-foreground/80 min-h-[80px]">
                {(!activeTab.includes(fest.id) || activeTab === `${fest.id}-history`) && <p>{fest.history}</p>}
                {activeTab === `${fest.id}-celebration` && <p>{fest.celebration}</p>}
                {activeTab === `${fest.id}-food` && <p>🍲 {fest.food}</p>}
              </div>
            </div>
          </motion.div>
        ))}

      </div>
    </MobileShell>
  );
}
