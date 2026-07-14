import { motion } from "framer-motion";
import { Link } from "wouter";
import MobileShell from "@/components/layout/MobileShell";
import { Cloud, Search, ArrowRight } from "lucide-react";

export default function Home() {
  const categories = [
    { id: "places", label: "Tourist Places", icon: "🏔️", path: "/places", color: "from-blue-500/20 to-cyan-500/20" },
    { id: "culture", label: "Tribal Culture", icon: "🎭", path: "/culture", color: "from-amber-500/20 to-orange-500/20" },
    { id: "festivals", label: "Festivals", icon: "🎉", path: "/festivals", color: "from-pink-500/20 to-rose-500/20" },
    { id: "cuisine", label: "Local Cuisine", icon: "🍜", path: "/cuisine", color: "from-red-500/20 to-orange-500/20" },
    { id: "wildlife", label: "Wildlife", icon: "🐾", path: "/wildlife", color: "from-green-500/20 to-emerald-500/20" },
    { id: "handicrafts", label: "Handicrafts", icon: "🛍️", path: "/handicrafts", color: "from-purple-500/20 to-fuchsia-500/20" },
    { id: "ecotourism", label: "Eco Tourism", icon: "🌿", path: "/ecotourism", color: "from-teal-500/20 to-emerald-500/20" },
    { id: "ai", label: "AI Assistant", icon: "🤖", path: "/ai", color: "from-indigo-500/20 to-blue-500/20" },
  ];

  return (
    <MobileShell>
      <div className="min-h-full pb-8">
        
        {/* Header Section */}
        <div className="pt-12 px-6 pb-6 bg-gradient-to-b from-primary/10 to-transparent">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-muted-foreground text-sm font-medium">Explore India's</p>
              <h1 className="text-2xl font-serif font-bold text-foreground">Last Frontier</h1>
            </div>
            <Link href="/profile" className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-lg cursor-pointer">
              E
            </Link>
          </div>

          {/* Search Bar (Navigates to /search) */}
          <Link href="/search" className="flex items-center gap-3 bg-card px-4 py-3 rounded-2xl shadow-sm border border-border text-muted-foreground mb-6">
            <Search className="w-5 h-5 text-primary" />
            <span className="text-sm">Search places, tribes, food...</span>
          </Link>

          {/* Weather Widget */}
          <div className="glass-panel rounded-2xl p-4 flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-500">
                <Cloud className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Itanagar</h3>
                <p className="text-sm text-muted-foreground">Partly Cloudy</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold font-serif text-foreground">22°C</p>
            </div>
          </div>

          {/* Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-emerald-800 p-6 mb-8 text-white shadow-lg">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <h2 className="text-xl font-bold font-serif mb-2 relative z-10">Discover Hidden Gems</h2>
            <p className="text-white/80 text-sm mb-4 relative z-10 max-w-[200px]">Let AI recommend the perfect journey for you.</p>
            <Link href="/recommend" className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-full text-sm font-bold shadow-md hover:scale-105 transition-transform z-10 relative">
              Start Quiz <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <h3 className="font-bold text-lg mb-4">Categories</h3>
          
          {/* Categories Grid */}
          <div className="grid grid-cols-4 gap-y-6 gap-x-2">
            {categories.map((cat, i) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={cat.id}
              >
                <Link href={cat.path} className="flex flex-col items-center gap-2 group">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl shadow-sm border border-white/20 dark:border-white/5 group-hover:scale-105 transition-transform`}>
                    {cat.icon}
                  </div>
                  <span className="text-[11px] font-semibold text-center leading-tight text-foreground/80">{cat.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Quick Facts */}
          <div className="mt-10">
            <h3 className="font-bold text-lg mb-4">Quick Facts</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-card p-4 rounded-2xl border border-border">
                <p className="text-2xl font-black text-primary font-serif">26</p>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Districts</p>
              </div>
              <div className="bg-card p-4 rounded-2xl border border-border">
                <p className="text-2xl font-black text-accent font-serif">26+</p>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Major Tribes</p>
              </div>
              <div className="bg-card p-4 rounded-2xl border border-border">
                <p className="text-2xl font-black text-sky-500 font-serif">83k</p>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Sq. Km Area</p>
              </div>
              <div className="bg-card p-4 rounded-2xl border border-border">
                <p className="text-2xl font-black text-rose-500 font-serif">26</p>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Languages</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </MobileShell>
  );
}
