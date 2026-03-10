import React from "react";
import { motion } from "framer-motion";
import { X, Check, AlertCircle, Info } from "lucide-react";

interface ToastProps {
  id: string;
  message: string;
  title?: string;
  type?: "success" | "error" | "warning" | "info";
  onClose: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({
  message,
  title,
  type = "info",
  onClose,
  duration = 4000
}) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const styles = {
    success: {
      bg: "bg-gradient-to-r from-emerald-400 to-emerald-500",
      border: "border-emerald-300/30",
      icon: Check
    },
    error: {
      bg: "bg-gradient-to-r from-red-400 to-red-500",
      border: "border-red-300/30",
      icon: AlertCircle
    },
    warning: {
      bg: "bg-gradient-to-r from-amber-400 to-amber-500",
      border: "border-amber-300/30",
      icon: AlertCircle
    },
    info: {
      bg: "bg-gradient-to-r from-blue-400 to-blue-500",
      border: "border-blue-300/30",
      icon: Info
    },
  };

  const style = styles[type];
  const Icon = style.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, y: 0 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className={`${style.bg} text-white px-6 py-4 rounded-xl flex items-center justify-between gap-4 shadow-lg border ${style.border} backdrop-blur-sm`}
    >
      <div className="flex items-start gap-3">
        <Icon size={20} className="flex-shrink-0 mt-0.5" />
        <div>
          {title && <p className="font-semibold text-sm">{title}</p>}
          <p className={title ? "text-sm opacity-90" : ""}>{message}</p>
        </div>
      </div>
      <button
        onClick={onClose}
        className="hover:bg-white/20 p-1 rounded-lg transition-colors flex-shrink-0"
      >
        <X size={18} />
      </button>
    </motion.div>
  );
};

export default Toast;
