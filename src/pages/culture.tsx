import { useState } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { tribes } from "@/data/content";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Culture() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <MobileShell>
      <Header title="Tribal Culture" />
      <div className="p-4 space-y-4">
        <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl mb-6 text-amber-700 dark:text-amber-400">
          <p className="text-sm font-medium">Arunachal Pradesh is home to 26 major tribes and over 100 sub-tribes, each with their own unique traditions, dress, and dialect.</p>
        </div>

        {tribes.map((tribe, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={tribe.id}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
          >
            <button 
              onClick={() => setExpandedId(expandedId === tribe.id ? null : tribe.id)}
              className="w-full p-4 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-bold text-lg font-serif">{tribe.name}</h2>
                  <p className="text-xs text-muted-foreground">{tribe.subtitle}</p>
                </div>
              </div>
              <ChevronDown className={cn("w-5 h-5 text-muted-foreground transition-transform", expandedId === tribe.id && "rotate-180")} />
            </button>

            <AnimatePresence>
              {expandedId === tribe.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-4 text-sm">
                    <div className="pt-4 border-t border-border">
                      <h3 className="font-bold text-primary mb-1 text-xs uppercase tracking-wider">About</h3>
                      <p className="text-foreground/80 leading-relaxed">{tribe.about}</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1 text-xs uppercase tracking-wider">Traditional Dress</h3>
                      <p className="text-foreground/80 leading-relaxed">{tribe.dress}</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1 text-xs uppercase tracking-wider">Dance & Music</h3>
                      <p className="text-foreground/80 leading-relaxed">{tribe.dance}</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1 text-xs uppercase tracking-wider">Lifestyle</h3>
                      <p className="text-foreground/80 leading-relaxed">{tribe.lifestyle}</p>
                    </div>
                    <div className="bg-muted p-3 rounded-xl inline-block mt-2">
                      <p className="text-xs font-semibold">🗣️ {tribe.language}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </MobileShell>
  );
}
