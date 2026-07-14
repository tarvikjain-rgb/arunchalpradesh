import { useState } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const questions = [
  {
    q: "What is the state animal of Arunachal Pradesh?",
    options: ["Snow Leopard", "Red Panda", "Mithun (Gayal)", "Great Hornbill"],
    ans: 2, // C
    cat: "Wildlife"
  },
  {
    q: "Which festival is celebrated by the Apatani tribe for a good harvest?",
    options: ["Losar", "Mopin", "Dree", "Solung"],
    ans: 2, // C
    cat: "Festivals"
  },
  {
    q: "What is Thukpa?",
    options: ["A type of bread", "Noodle soup", "Rice cake", "Fermented fish"],
    ans: 1, // B
    cat: "Cuisine"
  },
  {
    q: "Where is Asia's largest Buddhist monastery?",
    options: ["Bomdila", "Ziro", "Tawang", "Mechuka"],
    ans: 2, // C
    cat: "Tourism"
  },
  {
    q: "Which tribe is known for nose plugs and rice-fish farming?",
    options: ["Adi", "Nyishi", "Apatani", "Galo"],
    ans: 2, // C
    cat: "Culture"
  }
];

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const handleSelect = (index: number) => {
    if (isRevealed) return;
    setSelected(index);
    setIsRevealed(true);

    if (index === questions[currentQ].ans) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(q => q + 1);
        setSelected(null);
        setIsRevealed(false);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restart = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setSelected(null);
    setIsRevealed(false);
  };

  const getBadge = () => {
    if (score <= 2) return { title: "Explorer 🗺", desc: "You've taken your first steps!" };
    if (score <= 4) return { title: "Adventurer 🧗", desc: "You know your way around!" };
    return { title: "Arunachal Expert 🏆", desc: "Flawless! You know the state perfectly." };
  };

  return (
    <MobileShell>
      <Header title="AI Knowledge Quiz" />
      <div className="p-6 h-full flex flex-col">
        
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div 
              key={`q-${currentQ}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="mb-8">
                <div className="flex justify-between text-sm font-bold text-muted-foreground mb-4">
                  <span className="text-primary bg-primary/10 px-2 py-1 rounded">{questions[currentQ].cat}</span>
                  <span>Question {currentQ + 1}/{questions.length}</span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-8">
                  <div 
                    className="h-full bg-primary transition-all duration-500 ease-out"
                    style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
                  />
                </div>

                <h2 className="text-2xl font-serif font-bold text-foreground leading-snug">
                  {questions[currentQ].q}
                </h2>
              </div>

              <div className="space-y-3 mt-auto">
                {questions[currentQ].options.map((opt, i) => {
                  let btnClass = "bg-card border-border hover:border-primary/50 text-foreground";
                  if (isRevealed) {
                    if (i === questions[currentQ].ans) {
                      btnClass = "bg-green-500 border-green-500 text-white"; // Correct
                    } else if (i === selected) {
                      btnClass = "bg-red-500 border-red-500 text-white"; // Wrong pick
                    } else {
                      btnClass = "bg-card opacity-50 border-border text-foreground";
                    }
                  }

                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      disabled={isRevealed}
                      className={cn(
                        "w-full p-4 rounded-2xl border-2 text-left font-medium transition-all",
                        btnClass
                      )}
                    >
                      <div className="flex justify-between items-center">
                        <span>{['A', 'B', 'C', 'D'][i]}. {opt}</span>
                        {isRevealed && i === questions[currentQ].ans && (
                          <motion.span initial={{scale:0}} animate={{scale:1}}>✅</motion.span>
                        )}
                        {isRevealed && i === selected && i !== questions[currentQ].ans && (
                          <motion.span initial={{scale:0}} animate={{scale:1}}>❌</motion.span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center py-10"
            >
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-orange-500 flex items-center justify-center mb-6 shadow-lg shadow-accent/20">
                <Trophy className="w-16 h-16 text-white" />
              </div>
              
              <h2 className="text-4xl font-black text-foreground mb-2">{score}/{questions.length}</h2>
              <p className="text-lg text-muted-foreground mb-8">Correct Answers</p>

              <div className="bg-card border border-border p-6 rounded-3xl w-full max-w-xs shadow-sm mb-10">
                <h3 className="font-bold text-xl mb-1">{getBadge().title}</h3>
                <p className="text-sm text-muted-foreground">{getBadge().desc}</p>
              </div>

              <button 
                onClick={restart}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
              >
                <RotateCcw className="w-5 h-5" /> Take Quiz Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </MobileShell>
  );
}
