import { ReactNode } from "react";
import BottomNav from "./BottomNav";

interface MobileShellProps {
  children: ReactNode;
  hideNav?: boolean;
}

export default function MobileShell({ children, hideNav = false }: MobileShellProps) {
  return (
    <div className="min-h-[100dvh] w-full bg-black/5 dark:bg-black flex justify-center overflow-hidden">
      {/* Mobile constraint container */}
      <div className="w-full max-w-[430px] h-[100dvh] bg-background relative flex flex-col shadow-2xl border-x border-border/50">
        <main className="flex-1 overflow-y-auto pb-[80px]">
          {children}
        </main>
        {!hideNav && <BottomNav />}
      </div>
    </div>
  );
}
