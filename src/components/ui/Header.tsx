import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronLeft } from "lucide-react";

interface HeaderProps {
  title: string;
  backTo?: string;
  rightAction?: React.ReactNode;
}

export default function Header({ title, backTo = "/home", rightAction }: HeaderProps) {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border px-4 h-16 flex items-center justify-between"
    >
      <Link href={backTo} className="p-2 -ml-2 rounded-full hover:bg-muted text-foreground transition-colors">
        <ChevronLeft className="w-6 h-6" />
      </Link>
      <h1 className="text-lg font-bold font-serif absolute left-1/2 -translate-x-1/2">
        {title}
      </h1>
      <div className="w-10 flex justify-end">
        {rightAction}
      </div>
    </motion.header>
  );
}
