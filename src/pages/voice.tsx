import { useState, useEffect } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { Mic, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [stage, setStage] = useState<"idle" | "listening" | "processing" | "done">("idle");

  const prompts = [
    "Tell me about the Monpa tribe...",
    "What's the weather in Tawang?",
    "Play a traditional Nyishi song...",
    "Translate 'hello' to Adi..."
  ];

  const [promptIdx, setPromptIdx] = useState(0);

  useEffect(() => {
    if (stage !== "idle") return;
    const interval = setInterval(() => {
      setPromptIdx((p) => (p + 1) % prompts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [stage]);

  const handleMicClick = () => {
    if (stage === "idle") {
      setStage("listening");
      setListening(true);
      
      setTimeout(() => {
        setStage("processing");
        setListening(false);
        setTranscript("What is the famous food of Tawang?");
        
        setTimeout(() => {
          setStage("done");
        }, 1500);
      }, 3000);
    } else {
      setStage("idle");
      setListening(false);
      setTranscript("");
    }
  };

  return (
    <MobileShell hideNav>
      <div className="absolute top-4 left-4 z-50">
        <Link href="/home" className="w-10 h-10 bg-background/20 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-background/40">
          <X className="w-6 h-6" />
        </Link>
      </div>

      <div className="h-[100dvh] flex flex-col items-center justify-center relative bg-gradient-to-b from-background via-background to-primary/10">
        
        <div className="flex-1 flex flex-col items-center justify-center w-full px-6 text-center">
          <AnimatePresence mode="wait">
            {stage === "idle" && (
              <motion.p 
                key={promptIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-2xl font-serif text-muted-foreground/80 absolute top-1/3"
              >
                "{prompts[promptIdx]}"
              </motion.p>
            )}

            {stage === "listening" && (
              <motion.div key="listening" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute top-1/3">
                <p className="text-xl font-bold text-foreground">Listening...</p>
                <div className="flex items-end justify-center gap-1 h-10 mt-4">
                  {[1, 2, 3, 4, 5].map((bar) => (
                    <motion.div
                      key={bar}
                      animate={{ height: ["20%", "100%", "20%"] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: bar * 0.1 }}
                      className="w-2 bg-primary rounded-full"
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {stage === "processing" && (
              <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute top-1/3">
                <p className="text-xl font-serif text-foreground mb-4">"{transcript}"</p>
                <div className="flex gap-2 justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </motion.div>
            )}

            {stage === "done" && (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="absolute top-1/4 w-full px-6">
                <p className="text-sm font-bold text-muted-foreground mb-2 uppercase tracking-wider">You asked:</p>
                <p className="text-xl font-serif text-foreground mb-8">"{transcript}"</p>
                
                <div className="bg-card border border-border p-5 rounded-3xl shadow-lg glass-panel text-left">
                  <p className="text-sm leading-relaxed text-foreground/90">
                    The most famous food in Tawang is <strong>Momos</strong> (dumplings) and <strong>Thukpa</strong> (noodle soup). Because of the cold climate and high altitude, hearty, warming soups and steamed dishes are staples of the local Monpa cuisine.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mic Button Area */}
        <div className="pb-16 pt-8 w-full flex flex-col items-center">
          <div className="relative">
            {listening && (
              <>
                <motion.div 
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 bg-primary rounded-full"
                />
                <motion.div 
                  animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                  className="absolute inset-0 bg-primary rounded-full"
                />
              </>
            )}
            <button 
              onClick={handleMicClick}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 ${
                listening || stage === 'processing' ? 'bg-red-500 scale-95' : stage === 'done' ? 'bg-primary' : 'bg-primary hover:scale-105'
              }`}
            >
              <Mic className={`w-8 h-8 ${listening ? 'animate-pulse' : ''}`} />
            </button>
          </div>
          <p className="mt-6 text-xs font-bold text-muted-foreground tracking-widest uppercase">
            {stage === 'idle' ? 'Tap to Speak' : stage === 'done' ? 'Tap to ask another' : ''}
          </p>
          {stage === 'idle' && (
            <p className="mt-4 text-[10px] text-muted-foreground/60">(Demo UI — uses pre-programmed responses)</p>
          )}
        </div>

      </div>
    </MobileShell>
  );
}
