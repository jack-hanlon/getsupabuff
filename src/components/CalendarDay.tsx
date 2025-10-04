interface CalendarDayProps {
  date: Date;
  isCurrentMonth: boolean;
  isSelected?: boolean;
  isToday?: boolean;
  hasWorkout?: boolean;
  onClick?: () => void;
}

export function CalendarDay({
  date,
  isCurrentMonth,
  isSelected,
  isToday,
  hasWorkout,
  onClick,
}: CalendarDayProps) {
  const dayNumber = date.getDate();

  const baseClasses =
    "w-full h-full flex items-center justify-center text-xs font-medium rounded-md cursor-pointer transition-colors";

  let dayClasses = baseClasses;

  if (isSelected) {
    dayClasses += " bg-[#006239] text-white";
  } else if (isToday) {
    dayClasses += " bg-[#006239] text-white";
  } else if (isCurrentMonth) {
    dayClasses += " text-white hover:bg-[#2E2E2E]";
  } else {
    dayClasses += " text-slate-600 hover:bg-[#2E2E2E]";
  }

  return (
    <div className={dayClasses} onClick={onClick}>
      <div className="flex flex-col items-center justify-center h-full">
        <span>{dayNumber}</span>
        {hasWorkout && (
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-0.5" />
        )}
      </div>
    </div>
  );
}
