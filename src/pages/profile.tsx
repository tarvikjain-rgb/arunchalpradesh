import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { useDarkMode } from "@/hooks/use-theme";
import { Moon, Sun, Award, Bookmark, Globe, ChevronRight, BookOpen, Mic } from "lucide-react";
import { Link } from "wouter";
import { useFavorites } from "@/hooks/use-favorites";

export default function Profile() {
  const { isDark, toggle } = useDarkMode();
  const { favorites } = useFavorites();

  return (
    <MobileShell>
      <Header title="Profile" />
      
      <div className="p-4 space-y-6">
        
        {/* User Card */}
        <div className="bg-card border border-border p-6 rounded-3xl flex items-center gap-5 shadow-sm">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-3xl font-bold font-serif shadow-inner">
            E
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif">Explorer</h2>
            <p className="text-sm text-primary font-medium">Student Researcher</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-muted p-4 rounded-2xl text-center border border-border">
            <p className="text-2xl font-black font-serif text-foreground">{favorites.length}</p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">Saved</p>
          </div>
          <div className="bg-muted p-4 rounded-2xl text-center border border-border">
            <p className="text-2xl font-black font-serif text-foreground">3</p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">Quizzes</p>
          </div>
          <div className="bg-muted p-4 rounded-2xl text-center border border-border">
            <p className="text-2xl font-black font-serif text-foreground">1</p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1">Badges</p>
          </div>
        </div>

        {/* Settings / Tools */}
        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
          
          <button 
            onClick={toggle}
            className="w-full p-4 flex items-center justify-between border-b border-border hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-foreground">
                {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </div>
              <span className="font-semibold text-sm">Dark Mode</span>
            </div>
            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${isDark ? 'bg-primary' : 'bg-muted-foreground/30'}`}>
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isDark ? 'translate-x-6' : 'translate-x-0'}`} />
            </div>
          </button>

          <Link href="/translate" className="w-full p-4 flex items-center justify-between border-b border-border hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center">
                <Globe className="w-4 h-4" />
              </div>
              <span className="font-semibold text-sm">Language Translator</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>

          <Link href="/voice" className="w-full p-4 flex items-center justify-between border-b border-border hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-500 flex items-center justify-center">
                <Mic className="w-4 h-4" />
              </div>
              <span className="font-semibold text-sm">Voice Assistant</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>

          <Link href="/docs" className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-semibold text-sm">Project Documentation</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>

        </div>

        {/* Badges Section */}
        <div>
          <h3 className="font-bold text-lg font-serif mb-3">Earned Badges</h3>
          <div className="bg-card border border-border p-4 rounded-3xl shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-2xl shadow-inner">
              🗺
            </div>
            <div>
              <h4 className="font-bold">Explorer Badge</h4>
              <p className="text-xs text-muted-foreground mt-1">Earned by taking your first knowledge quiz.</p>
            </div>
          </div>
        </div>

      </div>
    </MobileShell>
  );
}
