import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-12 gap-6 max-w-[1280px] mx-auto w-full", className)}>
      {children}
    </div>
  );
}

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  colSpan?: number;
  rowSpan?: number;
  hoverEffect?: boolean;
}

export function BentoCard({ 
  children, 
  className, 
  colSpan = 3, 
  rowSpan = 1,
  hoverEffect = true 
}: BentoCardProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { scale: 1.01 } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "relative bg-surface rounded-lg border border-border p-6 md:p-8 flex flex-col",
        "transition-colors duration-300",
        hoverEffect && "hover:border-primary/50",
        // Map colSpan to Tailwind classes (simplified for 12-col grid)
        colSpan === 3 && "col-span-12 md:col-span-6 lg:col-span-3",
        colSpan === 4 && "col-span-12 md:col-span-6 lg:col-span-4",
        colSpan === 6 && "col-span-12 md:col-span-6 lg:col-span-6",
        colSpan === 8 && "col-span-12 lg:col-span-8",
        colSpan === 12 && "col-span-12",
        // Map rowSpan
        rowSpan === 2 && "row-span-2",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
