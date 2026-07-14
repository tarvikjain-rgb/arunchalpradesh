import { useState } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { motion, AnimatePresence } from "framer-motion";
import { Map, Users, Star, Trees, Camera, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const travelTypes = [
  { id: "adventure", icon: Map, label: "Adventure", color: "text-orange-500 bg-orange-500/10" },
  { id: "family", icon: Users, label: "Family", color: "text-blue-500 bg-blue-500/10" },
  { id: "culture", icon: Star, label: "Culture", color: "text-purple-500 bg-purple-500/10" },
  { id: "wildlife", icon: Trees, label: "Wildlife", color: "text-green-500 bg-green-500/10" },
  { id: "photography", icon: Camera, label: "Photography", color: "text-pink-500 bg-pink-500/10" }
];

const recommendations: Record<string, any[]> = {
  adventure: [
    { name: "Mechuka", desc: "Untouched valley, perfect for trekking and high-altitude exploration.", img: "from-sky-300 to-blue-600" },
    { name: "Namdapha Trek", desc: "Dense rainforest treks spotting rare flora and fauna.", img: "from-emerald-700 to-green-900" }
  ],
  family: [
    { name: "Bomdila", desc: "Gentle climate, apple orchards, and accessible monasteries.", img: "from-red-200 to-rose-400" },
    { name: "Tawang", desc: "Cultural immersion with family-friendly homestays and views.", img: "from-amber-200 to-orange-400" }
  ],
  culture: [
    { name: "Ziro Valley", desc: "Immerse in Apatani tribal life, sustainable farming, and traditions.", img: "from-green-200 to-emerald-500" },
    { name: "Tawang", desc: "Experience the vibrant Monpa culture and Tibetan Buddhism.", img: "from-amber-200 to-orange-400" }
  ],
  wildlife: [
    { name: "Namdapha National Park", desc: "Home to 4 big cats and the endangered Hoolock Gibbon.", img: "from-emerald-700 to-green-900" },
    { name: "Eagle Nest Sanctuary", desc: "A birder's paradise with hundreds of rare avian species.", img: "from-lime-300 to-green-600" }
  ],
  photography: [
    { name: "Sela Pass", desc: "Dramatic cloud inversions, frozen lakes, and high-altitude snowscapes.", img: "from-slate-100 to-slate-400" },
    { name: "Ziro Valley", desc: "Stunning paddy terraces and unique tribal portrait opportunities.", img: "from-green-200 to-emerald-500" }
  ]
};

export default function Recommend() {
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
    setLoading(true);
    setResults(null);
    
    // Simulate AI processing
    setTimeout(() => {
      setResults(recommendations[id]);
      setLoading(false);
    }, 1200);
  };

  return (
    <MobileShell>
      <Header title="AI Recommendations" />
      
      <div className="p-4 flex flex-col min-h-[calc(100vh-140px)]">
        
        <div className="mb-8">
          <h2 className="text-2xl font-bold font-serif mb-2">What kind of traveler are you?</h2>
          <p className="text-muted-foreground text-sm">Select your travel style, and Aru AI will curate the perfect destinations for you.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          {travelTypes.map((type) => {
            const isSelected = selected === type.id;
            return (
              <button
                key={type.id}
                onClick={() => handleSelect(type.id)}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 transition-all ${
                  isSelected ? 'border-primary bg-primary/5 scale-95' : 'border-border bg-card hover:border-primary/30'
                } ${type.id === 'photography' ? 'col-span-2' : ''}`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${type.color}`}>
                  <type.icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-sm">{type.label}</span>
              </button>
            );
          })}
        </div>

        {/* Loading State */}
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center py-10"
            >
              <div className="w-12 h-12 border-4 border-muted border-t-primary rounded-full animate-spin mb-4" />
              <p className="text-primary font-bold animate-pulse">Curating your journey...</p>
            </motion.div>
          )}

          {/* Results State */}
          {!loading && results && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              <h3 className="font-bold text-lg mb-4 font-serif border-b border-border pb-2">Your Perfect Matches</h3>
              <div className="space-y-4">
                {results.map((res, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    key={res.name}
                    className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex h-28"
                  >
                    <div className={`w-28 h-full bg-gradient-to-br ${res.img} shrink-0`} />
                    <div className="p-3 flex flex-col justify-center flex-1">
                      <h4 className="font-bold font-serif mb-1">{res.name}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{res.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <Link href="/places" className="mt-6 w-full flex items-center justify-center gap-2 py-3 bg-muted rounded-xl text-sm font-bold hover:bg-muted/80 transition-colors">
                Explore All Places <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </MobileShell>
  );
}
