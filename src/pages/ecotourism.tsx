import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { motion } from "framer-motion";
import { Map, Tent, Bird, Leaf, ShieldCheck } from "lucide-react";

export default function EcoTourism() {
  return (
    <MobileShell>
      <Header title="Eco Tourism" />
      
      <div className="p-4 space-y-6">
        
        {/* Intro */}
        <div className="bg-gradient-to-br from-emerald-500 to-green-700 p-6 rounded-3xl text-white shadow-md relative overflow-hidden">
          <div className="absolute -right-4 -top-4 text-[100px] opacity-10 pointer-events-none">🌿</div>
          <h2 className="text-2xl font-bold font-serif mb-2">Travel Responsibly</h2>
          <p className="text-white/90 text-sm leading-relaxed max-w-[280px]">
            Arunachal Pradesh is one of the world's most pristine biodiversity hotspots. Our goal is to preserve it.
          </p>
        </div>

        {/* Sections */}
        <div className="grid gap-4">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-card border border-border p-4 rounded-2xl flex gap-4 items-start shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
              <Map className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Nature Trails</h3>
              <p className="text-xs text-muted-foreground">Trek through untouched wilderness like the Namdapha dense rainforests and Eagle Nest trails.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-card border border-border p-4 rounded-2xl flex gap-4 items-start shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
              <Tent className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Camping</h3>
              <p className="text-xs text-muted-foreground">Experience starry nights in Ziro Valley, Mechuka, and the serene Dirang Valley.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-card border border-border p-4 rounded-2xl flex gap-4 items-start shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
              <Bird className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Bird Watching</h3>
              <p className="text-xs text-muted-foreground">Spot over 500 avian species at Eagle Nest Wildlife Sanctuary and Pakke Tiger Reserve.</p>
            </div>
          </motion.div>
        </div>

        {/* Rules */}
        <div className="bg-muted p-5 rounded-3xl border border-border/50">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-lg font-serif">Eco Guidelines</h3>
          </div>
          <ul className="space-y-3 text-sm text-foreground/80">
            <li className="flex gap-2"><span>✅</span> <span>Follow "Leave No Trace" principles.</span></li>
            <li className="flex gap-2"><span>✅</span> <span>Do not litter; carry your waste back.</span></li>
            <li className="flex gap-2"><span>✅</span> <span>Respect local tribal customs and sacred spaces.</span></li>
            <li className="flex gap-2"><span>✅</span> <span>Support local homestays to benefit communities.</span></li>
            <li className="flex gap-2"><span>✅</span> <span>Do not disturb wildlife or pick protected flora.</span></li>
          </ul>
        </div>

      </div>
    </MobileShell>
  );
}
