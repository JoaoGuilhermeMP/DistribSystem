import { useEffect } from "react";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const colors = {
    success: "bg-green-900/80 border-green-700 text-green-200",
    error: "bg-red-900/80 border-red-700 text-red-200",
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 border px-5 py-3 rounded-xl text-sm shadow-xl backdrop-blur-sm max-w-sm ${colors[type]}`}>
      <div className="flex items-start gap-3">
        <span>{type === "success" ? "✓" : "✕"}</span>
        <p>{message}</p>
      </div>
    </div>
  );
}
