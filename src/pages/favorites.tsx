import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { useFavorites } from "@/hooks/use-favorites";
import { touristPlaces } from "@/data/content";
import { Heart, MapPin, Star } from "lucide-react";
import { Link } from "wouter";

export default function Favorites() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  
  const savedPlaces = touristPlaces.filter(p => favorites.includes(p.id));

  return (
    <MobileShell>
      <Header title="Saved Places" />
      
      <div className="p-4">
        {savedPlaces.length === 0 ? (
          <div className="text-center py-24 flex flex-col items-center">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <Heart className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-bold font-serif mb-2">No favorites yet</h2>
            <p className="text-muted-foreground text-sm max-w-[250px] mb-8">
              Explore tourist places and tap the heart icon to save them here for later.
            </p>
            <Link href="/places" className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold shadow-sm">
              Explore Places
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {savedPlaces.map(place => (
              <div key={place.id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex h-32 relative">
                <div className={`w-32 h-full bg-gradient-to-br ${place.imageGradient}`} />
                <div className="p-4 flex-1 flex flex-col justify-center">
                  <h3 className="font-bold font-serif mb-1 line-clamp-1">{place.title}</h3>
                  <div className="flex items-center text-muted-foreground text-xs gap-3 mb-2">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Arunachal</span>
                    <span className="flex items-center gap-1 text-yellow-500"><Star className="w-3 h-3" fill="currentColor" /> {place.rating}</span>
                  </div>
                  <p className="text-[10px] text-foreground/70 line-clamp-2">{place.shortDesc}</p>
                </div>
                <button 
                  onClick={() => toggleFavorite(place.id)}
                  className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur rounded-full text-red-500"
                >
                  <Heart className="w-4 h-4" fill="currentColor" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </MobileShell>
  );
}
