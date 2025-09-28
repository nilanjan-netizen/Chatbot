import React, { useEffect } from "react";
import { Settings, X, Sun, Moon, Check } from "lucide-react";

interface SettingsPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
  accent: string;
  onAccentChange: (color: string) => void;
}

const colors = [
  { name: "Blue", value: "blue" },
  { name: "Purple", value: "purple" },
  { name: "Green", value: "green" },
  { name: "Orange", value: "orange" },
  { name: "Pink", value: "pink" },
];

// Tailwind me static classes banana zaroori hai
const colorClasses: Record<string, string> = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
  orange: "bg-orange-500",
  pink: "bg-pink-500",
};

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onToggle,
  theme,
  onThemeChange,
  accent,
  onAccentChange,
}) => {
  // Save theme and accent color in localStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);
    localStorage.setItem("accent", accent);

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // apply accent as a data attribute
    document.documentElement.setAttribute("data-accent", accent);
  }, [theme, accent]);

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed top-4 right-4 p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-full shadow-lg hover:shadow-xl hover:bg-white dark:hover:bg-gray-700 transition-all duration-200 z-50 group"
      >
        <Settings className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white group-hover:rotate-90 transition-all duration-200" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-md transform animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 dark:bg-gray-800 rounded-xl">
              <Settings className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              UI Settings
            </h3>
          </div>
          <button
            onClick={onToggle}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Theme Toggle */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Theme
            </label>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {theme === "light" ? "Light Mode" : "Dark Mode"}
              </span>
              <button
                onClick={() =>
                  onThemeChange(theme === "light" ? "dark" : "light")
                }
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
              >
                {theme === "light" ? (
                  <>
                    <Moon className="w-4 h-4" />
                    Dark
                  </>
                ) : (
                  <>
                    <Sun className="w-4 h-4" />
                    Light
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Accent Colors */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
              Accent Color
            </label>
            <div className="grid grid-cols-5 gap-3">
              {colors.map((c) => (
                <button
                  key={c.value}
                  onClick={() => onAccentChange(c.value)}
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center 
                    ${accent === c.value ? "border-gray-900 dark:border-white" : "border-transparent"} 
                    ${colorClasses[c.value]}
                  `}
                >
                  {accent === c.value && (
                    <Check className="w-5 h-5 text-white" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-b-3xl">
          <button
            onClick={onToggle}
            className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
