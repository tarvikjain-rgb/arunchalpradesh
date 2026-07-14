import { useState } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { touristPlaces } from "@/data/content";
import { useFavorites } from "@/hooks/use-favorites";
import { Star, MapPin, Heart, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Places() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <MobileShell>
      <Header title="Tourist Places" />
      <div className="p-4 space-y-6">
        {touristPlaces.map((place, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={place.id}
            className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm relative"
          >
            {/* Place Image */}
            <div className={cn("h-48 w-full bg-gradient-to-br relative overflow-hidden", place.imageGradient)}>
              {place.image && (
                <img
                  src={place.image}
                  alt={place.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              )}
              <button 
                onClick={() => toggleFavorite(place.id)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/40 transition-colors z-10"
              >
                <Heart className="w-5 h-5" fill={isFavorite(place.id) ? "currentColor" : "none"} color={isFavorite(place.id) ? "#ef4444" : "white"} />
              </button>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent z-10">
                <h2 className="text-white text-xl font-bold font-serif">{place.title}</h2>
                <div className="flex items-center text-white/80 text-sm gap-4 mt-1">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Arunachal</span>
                  <span className="flex items-center gap-1 text-yellow-400"><Star className="w-3 h-3" fill="currentColor" /> {place.rating}</span>
                </div>
              </div>
            </div>

            <div className="p-4">
              <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                {place.shortDesc}
              </p>
              
              <AnimatePresence>
                {expandedId === place.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 border-t border-border text-sm text-foreground/90 whitespace-pre-line leading-relaxed">
                      {place.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                onClick={() => setExpandedId(expandedId === place.id ? null : place.id)}
                className="w-full mt-4 py-2 flex items-center justify-center gap-2 text-primary font-bold text-sm bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors"
              >
                {expandedId === place.id ? "Show Less" : "Read More"}
                <ChevronDown className={cn("w-4 h-4 transition-transform", expandedId === place.id && "rotate-180")} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </MobileShell>
  );
}
