import { Dumbbell } from "lucide-react";
import { WorkoutCard, type Workout } from "./WorkoutCard";

interface WorkoutsTrayProps {
  workouts?: Workout[];
  selectedDate?: Date;
}

export function WorkoutsTray({
  workouts = [],
  selectedDate,
}: WorkoutsTrayProps) {
  const formatSelectedDate = (date?: Date) => {
    if (!date) return "Workouts";

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today's Workouts";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow's Workouts";
    } else {
      return `Workouts for ${date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })}`;
    }
  };

  const getEmptyMessage = (date?: Date) => {
    if (!date) return "No workouts available";

    const today = new Date();
    if (date.toDateString() === today.toDateString()) {
      return "No workouts scheduled for today";
    } else if (date < today) {
      return "No workouts on this date";
    } else {
      return "No workouts scheduled for this date";
    }
  };

  if (workouts.length === 0) {
    return (
      <div className="bg-[#242424] p-4 h-full flex flex-col">
        <h3 className="text-lg font-semibold text-white mb-4 flex-shrink-0">
          {formatSelectedDate(selectedDate)}
        </h3>
        <div className="flex-1 bg-[#2E2E2E] border-2 border-dashed border-slate-700 rounded-lg p-8 flex flex-col items-center justify-center">
          <Dumbbell className="w-12 h-12 text-slate-600 mb-3" />
          <p className="text-slate-400 text-sm">
            {getEmptyMessage(selectedDate)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#242424] p-4 h-full flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-4 flex-shrink-0">
        {formatSelectedDate(selectedDate)}
      </h3>
      <div className="flex-1 overflow-y-auto space-y-3">
        {workouts.map((workout) => (
          <div key={workout.id} className="flex-shrink-0">
            <WorkoutCard workout={workout} isCompact={workouts.length > 2} />
          </div>
        ))}
      </div>
    </div>
  );
}
