import React from "react";
import { motion } from "framer-motion";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  variant?: "text" | "circle" | "rect" | "card";
}

const Skeleton: React.FC<SkeletonProps> = ({
  count = 1,
  className = "",
  variant = "rect"
}) => {
  const variantClasses = {
    text: "h-4 rounded-lg w-full",
    circle: "h-12 w-12 rounded-full",
    rect: "h-32 rounded-xl w-full",
    card: "h-64 rounded-2xl w-full",
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className={`bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 ${variantClasses[variant]} ${className}`}
          animate={{
            backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            backgroundSize: "200% 100%"
          }}
        />
      ))}
    </>
  );
};

export default Skeleton;
