import { Link, useLocation } from "wouter";
import { Home, Compass, Bot, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function BottomNav() {
  const [location] = useLocation();

  const tabs = [
    { icon: Home, label: "Home", path: "/home" },
    { icon: Compass, label: "Explore", path: "/search" },
    { icon: Bot, label: "Aru AI", path: "/ai" },
    { icon: Heart, label: "Saved", path: "/favorites" },
    { icon: User, label: "Profile", path: "/profile" }
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[80px] bg-background/80 backdrop-blur-xl border-t border-border flex items-center justify-around px-2 z-50 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
      {tabs.map((tab) => {
        const isActive = location === tab.path || (tab.path === "/search" && ["/places", "/culture", "/festivals", "/cuisine", "/wildlife", "/handicrafts", "/ecotourism"].includes(location));
        return (
          <Link key={tab.path} href={tab.path} className="relative flex flex-col items-center justify-center w-16 h-full text-muted-foreground transition-colors hover:text-primary">
            {isActive && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 top-2 bottom-4 bg-primary/10 dark:bg-primary/20 rounded-2xl"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <tab.icon
              className={cn("w-6 h-6 mb-1 relative z-10 transition-all duration-300", isActive ? "text-primary scale-110" : "")}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <span className={cn("text-[10px] font-medium relative z-10 transition-all duration-300", isActive ? "text-primary" : "")}>
              {tab.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
