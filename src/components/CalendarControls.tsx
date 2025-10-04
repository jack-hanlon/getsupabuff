import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarControlsProps {
  currentMonth: string;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export function CalendarControls({
  currentMonth,
  onPrevMonth,
  onNextMonth,
}: CalendarControlsProps) {
  return (
    <div className="flex items-center justify-between">
      <button
        onClick={onPrevMonth}
        className="p-2 hover:bg-[#2E2E2E] rounded-lg transition-colors"
        aria-label="Previous month"
      >
        <ChevronLeft className="w-5 h-5 text-slate-400" />
      </button>

      <h2 className="text-xl font-semibold text-white">{currentMonth}</h2>

      <button
        onClick={onNextMonth}
        className="p-2 hover:bg-[#2E2E2E] rounded-lg transition-colors"
        aria-label="Next month"
      >
        <ChevronRight className="w-5 h-5 text-slate-400" />
      </button>
    </div>
  );
}
