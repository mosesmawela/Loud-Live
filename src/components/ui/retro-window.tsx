import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { X, Minus, Square } from "lucide-react";

interface RetroWindowProps {
  children: ReactNode;
  title?: string;
  className?: string;
  icon?: ReactNode;
}

export function RetroWindow({ children, title = "SYSTEM_WINDOW", className, icon }: RetroWindowProps) {
  return (
    <div className={cn("bg-white border-2 border-black shadow-[4px_4px_0px_0px_black] flex flex-col overflow-hidden", className)}>
      {/* Window Header */}
      <div className="bg-black text-white px-3 py-2 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          {icon && <span className="text-[#CCFF00]">{icon}</span>}
          <span className="font-mono text-xs font-bold uppercase tracking-wider">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="hover:text-[#CCFF00] transition-colors"><Minus size={12} /></button>
          <button className="hover:text-[#CCFF00] transition-colors"><Square size={10} /></button>
          <button className="hover:text-red-500 transition-colors"><X size={12} /></button>
        </div>
      </div>
      
      {/* Window Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  );
}
