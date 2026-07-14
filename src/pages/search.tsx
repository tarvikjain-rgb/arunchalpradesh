import { useState } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { Search, MapPin } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function SearchScreen() {
  const [query, setQuery] = useState("");

  const categories = [
    { label: "Places", path: "/places" },
    { label: "Culture", path: "/culture" },
    { label: "Festivals", path: "/festivals" },
    { label: "Cuisine", path: "/cuisine" },
    { label: "Wildlife", path: "/wildlife" },
    { label: "Handicrafts", path: "/handicrafts" },
    { label: "Eco Tourism", path: "/ecotourism" },
  ];

  return (
    <MobileShell>
      <Header title="Explore" />
      
      <div className="p-4">
        {/* Search Input */}
        <div className="relative mb-8">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-14 bg-card border border-border rounded-2xl pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
            placeholder="Search anything (dummy ui)..."
          />
        </div>

        {query.length > 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p>No results found for "{query}"</p>
            <p className="text-sm mt-2">Try searching for Tawang, Nyishi, or Losar.</p>
          </div>
        ) : (
          <div>
            <h3 className="font-bold text-lg mb-4 font-serif">Browse Categories</h3>
            <div className="grid gap-3">
              {categories.map((cat, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={cat.label}
                >
                  <Link href={cat.path} className="flex items-center justify-between p-4 bg-card border border-border rounded-2xl hover:border-primary/50 transition-colors">
                    <span className="font-semibold text-foreground/90">{cat.label}</span>
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-br from-primary/10 to-accent/10 p-5 rounded-3xl border border-primary/20">
              <h4 className="font-bold text-primary mb-2">Not sure where to start?</h4>
              <p className="text-sm text-foreground/80 mb-4">Take a quick preference quiz and let AI recommend the perfect destinations for you.</p>
              <Link href="/recommend" className="inline-block bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-bold">
                Get Recommendations
              </Link>
            </div>
          </div>
        )}
      </div>
    </MobileShell>
  );
}
