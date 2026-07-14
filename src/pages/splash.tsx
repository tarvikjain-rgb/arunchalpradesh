import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";

export default function Splash() {
  const [, setLocation] = useLocation();

  return (
    <div className="h-[100dvh] w-full bg-gradient-to-b from-primary via-primary/80 to-background flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Animated Sun */}
      <motion.div 
        initial={{ y: 200, opacity: 0, scale: 0.5 }}
        animate={{ y: -50, opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-1/3 w-40 h-40 bg-gradient-to-tr from-accent to-yellow-300 rounded-full blur-[20px] opacity-80"
      />

      {/* Mountain Silhouettes */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 flex items-end opacity-20 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="w-full h-full object-cover" preserveAspectRatio="none">
          <path fill="currentColor" className="text-primary-foreground" fillOpacity="1" d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,186.7C960,192,1056,160,1152,149.3C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="z-10 text-center px-6 mt-20"
      >
        <h1 className="text-4xl font-serif font-bold text-white mb-4 drop-shadow-md">
          Arunachal Explorer
        </h1>
        <p className="text-white/90 text-lg font-medium mb-12 drop-shadow">
          Discover the Land of the Dawn-Lit Mountains
        </p>

        <motion.button
          onClick={() => setLocation("/home")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-shadow"
        >
          Enter App
        </motion.button>
      </motion.div>

    </div>
  );
}
