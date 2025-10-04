import { type Workout } from "../components/WorkoutCard";
import { type ChatMessage } from "../components/ChatDialog";
import { type Program } from "../components/ProgramCard";
import dummyWorkoutsData from "../data/dummyWorkouts.json";
import dummyChatData from "../data/dummyChatMessages.json";
import dummyProgramsData from "../data/dummyPrograms.json";

export function loadDummyWorkouts(): Workout[] {
  return dummyWorkoutsData.map((workout) => ({
    ...workout,
    date: new Date(workout.date),
  }));
}

// Filter workouts by date range (useful for calendar integration)
export function getWorkoutsForDateRange(
  workouts: Workout[],
  startDate: Date,
  endDate: Date
): Workout[] {
  return workouts.filter((workout) => {
    const workoutDate = workout.date;
    return workoutDate >= startDate && workoutDate <= endDate;
  });
}

// Get workouts for a specific date
export function getWorkoutsForDate(workouts: Workout[], date: Date): Workout[] {
  return workouts.filter((workout) => {
    const workoutDate = workout.date;
    return (
      workoutDate.getFullYear() === date.getFullYear() &&
      workoutDate.getMonth() === date.getMonth() &&
      workoutDate.getDate() === date.getDate()
    );
  });
}

// Get upcoming workouts (from today forward)
export function getUpcomingWorkouts(
  workouts: Workout[],
  limit?: number
): Workout[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = workouts
    .filter((workout) => workout.date >= today)
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return limit ? upcoming.slice(0, limit) : upcoming;
}

// Load dummy chat messages
export function loadDummyChatMessages(): ChatMessage[] {
  return dummyChatData.map((message) => ({
    ...message,
    timestamp: new Date(message.timestamp),
  })) as ChatMessage[];
}

// Load dummy programs
export function loadDummyPrograms(): Program[] {
  return dummyProgramsData as Program[];
}

// Filter programs by recommendation status
export function getRecommendedPrograms(programs: Program[]): Program[] {
  return programs.filter((program) => program.isRecommended);
}

// Filter programs by saved status
export function getSavedPrograms(programs: Program[]): Program[] {
  return programs.filter((program) => program.isSaved);
}
