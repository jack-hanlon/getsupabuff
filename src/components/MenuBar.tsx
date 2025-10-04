import { Calendar, Grid3X3, MessageCircle  } from "lucide-react";

interface MenuBarProps {
  activeTab?: "programs" | "chat" | "calendar";
  onTabChange?: (tab: "programs" | "chat" | "calendar") => void;
}

export function MenuBar({ activeTab = "calendar", onTabChange }: MenuBarProps) {
  const menuItems = [
    { id: "programs", label: "Programs", icon: Grid3X3 },
    { id: "chat", label: "Chat", icon: MessageCircle },
    { id: "calendar", label: "Calendar", icon: Calendar },
  ] as const;

  return (
    <div className="bg-[#242424] border-t border-slate-800">
      <div className="flex items-center justify-around py-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange?.(item.id)}
              className={`flex flex-col items-center w-[30%] py-2 px-4 rounded-lg transition-colors ${
                isActive
                  ? "bg-[#006239] text-white"
                  : "text-slate-400 hover:text-white hover:bg-[#2E2E2E]"
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
