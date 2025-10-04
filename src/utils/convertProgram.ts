// TProgram, TProgramDetails, and TScheduleWorkouts are declared globally in @types/proxima.d.ts

/**
 * Converts a TProgram from Proxima format to the dummyPrograms format
 * @param program - The TProgram to convert
 * @param programDetails - Optional TProgramDetails for schedule information
 * @returns DummyProgram format
 */

import { type Program } from "../components/ProgramCard";

export function convertTProgramToDummyProgram(
  program: TProgram,
  programDetails?: TProgramDetails
): Program {
  // Map difficulty levels
  const mapDifficulty = (difficulty: string[] | null | undefined): "Beginner" | "Intermediate" | "Advanced" => {
    if (!difficulty || !Array.isArray(difficulty)) return 'Intermediate';
    if (difficulty.includes('beginner')) return 'Beginner';
    if (difficulty.includes('intermediate')) return 'Intermediate';
    if (difficulty.includes('advanced')) return 'Advanced';
    return 'Intermediate'; // default
  };

  // Map specialization to category
  const mapCategory = (specialization: string[] | null | undefined): string => {
    if (!specialization || !Array.isArray(specialization)) return 'Strength Training';
    if (specialization.some(s => s.toLowerCase().includes('strength'))) return 'Strength Training';
    if (specialization.some(s => s.toLowerCase().includes('cardio'))) return 'Cardio';
    if (specialization.some(s => s.toLowerCase().includes('yoga'))) return 'Yoga & Flexibility';
    if (specialization.some(s => s.toLowerCase().includes('athletic'))) return 'Athletic Training';
    if (specialization.some(s => s.toLowerCase().includes('powerlifting'))) return 'Powerlifting';
    return 'Strength Training'; // default
  };

  // Generate schedule from program details or create default
  const generateSchedule = (): Program['schedule'] => {
    if (programDetails?.schedule_workouts) {
      const weekSchedule = programDetails.schedule_workouts.map((workout: TScheduleWorkouts) => {
        const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const dayName = dayNames[workout.nthDay - 1] || 'Unknown';
        
        return {
          day: dayName,
          workout: workout.day_title || `Workout ${workout.nthDay}`,
          duration: program.workout_duration || 60
        };
      });

      // Fill in rest days if needed
      const weekScheduleWithRest = [];
      for (let i = 0; i < 7; i++) {
        const existingWorkout = weekSchedule.find((w: { day: string; workout: string; duration: number }) => {
          const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
          return w.day === dayNames[i];
        });
        
        if (existingWorkout) {
          weekScheduleWithRest.push(existingWorkout);
        } else {
          const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
          weekScheduleWithRest.push({
            day: dayNames[i],
            workout: i === 6 ? 'Rest' : 'Rest or Light Activity',
            duration: 0
          });
        }
      }

      return { week: weekScheduleWithRest };
    }

    // Default schedule if no program details
    return {
      week: [
        { day: 'Monday', workout: 'Workout 1', duration: program.workout_duration || 60 },
        { day: 'Tuesday', workout: 'Rest', duration: 0 },
        { day: 'Wednesday', workout: 'Workout 2', duration: program.workout_duration || 60 },
        { day: 'Thursday', workout: 'Rest', duration: 0 },
        { day: 'Friday', workout: 'Workout 3', duration: program.workout_duration || 60 },
        { day: 'Saturday', workout: 'Rest or Light Activity', duration: 0 },
        { day: 'Sunday', workout: 'Rest', duration: 0 }
      ]
    };
  };

  // Generate goals from specialization and difficulty
  const generateGoals = (): string[] => {
    const baseGoals = [
      'Build strength and muscle',
      'Improve fitness consistency',
      'Achieve personal goals'
    ];

    if (program.specialization && Array.isArray(program.specialization)) {
      if (program.specialization.some((s: string) => s.toLowerCase().includes('strength'))) {
        baseGoals[0] = 'Build muscle mass and strength';
      }
      if (program.specialization.some((s: string) => s.toLowerCase().includes('cardio'))) {
        baseGoals.push('Improve cardiovascular health');
      }
      if (program.specialization.some((s: string) => s.toLowerCase().includes('flexibility'))) {
        baseGoals.push('Improve flexibility and mobility');
      }
    }

    return baseGoals;
  };

  // Generate tags from specialization and difficulty
  const generateTags = (): string[] => {
    const tags = [];
    
    // Add specialization tags if they exist
    if (program.specialization && Array.isArray(program.specialization)) {
      tags.push(...program.specialization);
    }
    
    // Add difficulty tags if they exist
    if (program.difficulty && Array.isArray(program.difficulty)) {
      tags.push(...program.difficulty);
    }
    
    // Add common tags based on program length
    if (program.program_length <= 4) {
      tags.push('Short Program');
    } else if (program.program_length >= 12) {
      tags.push('Long Program');
    }

    return tags;
  };

  return {
    id: program.id,
    title: program.title,
    description: program.details,
    duration: `${program.program_length} weeks`,
    difficulty: mapDifficulty(program.difficulty),
    workoutsPerWeek: Math.ceil(programDetails?.schedule_workouts?.length || 3),
    estimatedTimePerWorkout: program.workout_duration,
    category: mapCategory(program.specialization),
    image: program.thumbnail ? `/programs/${program.id}.jpg` : '/programs/default.jpg',
    tags: generateTags(),
    isRecommended: program.saves > 100, // Assume popular programs are recommended
    isSaved: false, // This would be set based on user state
    rating: 4.5, // Default rating, could be calculated from actual data
    completedBy: program.saves * 10, // Estimate completions from saves
    overview: program.details,
    goals: generateGoals(),
    schedule: generateSchedule(),
    equipment: program.equipment ? [program.equipment] : ['Basic Equipment'],
    trainer: {
      name: 'Proxima AI',
      credentials: 'AI-Powered Training',
      experience: 'Advanced'
    }
  };
}

/**
 * Converts an array of TPrograms to dummyPrograms format
 * @param programs - Array of TPrograms to convert
 * @param programDetails - Optional array of TProgramDetails for schedule information
 * @returns Array of DummyPrograms
 */
export function convertTProgramsToDummyPrograms(
  programs: TProgram[],
  programDetails?: TProgramDetails[]
): Program[] {
  return programs.map((program, index) => {
    const details = programDetails?.[index];
    return convertTProgramToDummyProgram(program, details);
  });
}
