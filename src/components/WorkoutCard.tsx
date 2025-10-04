import { Clock, RotateCcw } from "lucide-react";

export interface WorkoutSet {
  setNumber: number;
  reps: number;
  weight?: number;
  restTime?: number; // in seconds
}

export interface Exercise {
  name: string;
  notes?: string;
  sets: WorkoutSet[];
}

export interface Workout {
  id: string;
  title: string;
  date: Date;
  exercises: Exercise[];
  duration?: number; // in minutes
}

interface WorkoutCardProps {
  workout: Workout;
  isCompact?: boolean;
}

export function WorkoutCard({ workout, isCompact = false }: WorkoutCardProps) {
  const formatRestTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return remainingSeconds > 0
      ? `${minutes}m ${remainingSeconds}s`
      : `${minutes}m`;
  };

  if (isCompact) {
    return (
      <div className="bg-[#2E2E2E] rounded-lg p-3 border border-slate-700 hover:border-slate-600 transition-colors">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-white font-medium text-sm truncate">
            {workout.title}
          </h4>
          {workout.duration && (
            <div className="flex items-center text-slate-400 text-xs">
              <Clock className="w-3 h-3 mr-1" />
              {workout.duration}m
            </div>
          )}
        </div>
        <p className="text-slate-400 text-xs mb-2">
          {workout.date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}
        </p>
        <div className="text-xs text-slate-500">
          {workout.exercises.length} exercise
          {workout.exercises.length !== 1 ? "s" : ""}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#2E2E2E] rounded-lg p-4 border border-slate-700 hover:border-slate-600 transition-colors">
      {/* Workout Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="text-white font-medium text-sm">{workout.title}</h4>
          <p className="text-slate-400 text-xs">
            {workout.date.toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>
        {workout.duration && (
          <div className="flex items-center text-slate-400 text-xs">
            <Clock className="w-4 h-4 mr-1" />
            {workout.duration}m
          </div>
        )}
      </div>

      {/* Exercises */}
      <div className="space-y-3">
        {workout.exercises.map((exercise, exerciseIndex) => (
          <div key={exerciseIndex} className="border-l-2 border-blue-600 pl-3">
            <h5 className="text-white font-medium text-sm mb-1">
              {exercise.name}
            </h5>

            {exercise.notes && (
              <p className="text-slate-400 text-xs mb-2 italic">
                {exercise.notes}
              </p>
            )}

            {/* Sets */}
            <div className="space-y-1">
              {exercise.sets.map((set, setIndex) => (
                <div
                  key={setIndex}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-500 w-8">
                      Set {set.setNumber}
                    </span>
                    <span className="text-white">
                      {set.reps} reps
                      {set.weight && (
                        <span className="text-slate-400">
                          {" "}
                          @ {set.weight}lbs
                        </span>
                      )}
                    </span>
                  </div>

                  {set.restTime && (
                    <div className="flex items-center text-slate-400">
                      <RotateCcw className="w-3 h-3 mr-1" />
                      {formatRestTime(set.restTime)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
