// Converts THevyRoutine into THevyRoutineRequest
export const convertHevyOutputIntoInput = (routine: THevyRoutine, folderId: number): THevyRoutineRequest => {

    // TODO: This is a temporary fix to avoid duplicate exercise_template_ids in the Hevy routine. Add better handling in landing page.
    const uniqueExercises = routine?.exercises?.filter((exercise, index, self) =>
        index === self.findIndex((e) => e.exercise_template_id === exercise.exercise_template_id),
    ) || [];

    return {
        title: routine?.title?.length > 0 ? routine.title : "Proxima AI Routine",
        folder_id: folderId,
        notes: routine?.notes?.length > 0 ? routine.notes : "Built with Proxima AI",
        exercises: uniqueExercises.map((exercise) => ({
            exercise_template_id: exercise?.exercise_template_id,
            superset_id: exercise?.supersets_id,
            rest_seconds: 90,
            notes: exercise?.notes?.length > 0 ? exercise?.notes : "...",
            sets: exercise?.sets?.map((set) => ({
                type: set?.type?.length > 0 ? set?.type : "normal",
                weight_kg: set?.weight_kg ?? null,
                reps: set?.reps ?? null,
                distance_meters: set?.distance_meters ?? null,
                duration_seconds: set?.duration_seconds ?? null,
                custom_metric: set?.custom_metric ?? null,
            })),
        })),
    };
};