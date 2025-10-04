import { convertHevyOutputIntoInput } from "../../utils/helpers";
import { supabase } from ".";

// Client side GET Request
export const defaultFetch = async <T>(url: string, apiKey: string): Promise<T> => {
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            accept: 'application/json',
            'api-key': apiKey,
        },
    });

    if (!response.ok) {
        console.error(`HTTP error! Status: ${response.status}`);
    }

    return (await response.json()) as T;
};

// Client side POST Request
export const defaultPost = async <T, U = unknown>(url: string, apiKey: string, body: U): Promise<T> => {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'api-key': apiKey,
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return (await response.json()) as T;
  };


// Client side PUT Request
export const defaultPut = async <T, U = unknown>(url: string, apiKey: string, body: U): Promise<T> => {
    const response = await fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'api-key': apiKey,
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return (await response.json()) as T;
};





/**
 * DELAYS FOR A SPECIFIC AMOUNT OF TIME
 * @param ms - The amount of time to delay
 * @returns The delayed time
 */
export const delay = (ms: number) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};



// Workouts

// GET /v1/workouts. Get a paginated list of workouts available on the account.
// https://api.hevyapp.com/docs/#/Workouts/get_v1_workouts
/**
 * GETS HEVY WORKOUTS FROM HEVY
 * @param apiKey - The hevy api key
 * @returns The workouts
 */
export const getHevyWorkouts = async (apiKey: string) => {

    const syncedWorkouts: THevyWorkouts[] = [];

    for (let i = 1; i <= 10; i++) {
        const url = `https://api.hevyapp.com/v1/routines?page=${i}&pageSize=10`;

        try {
            const result = await defaultFetch<{ workouts: THevyWorkouts[] }>(url, apiKey);
            const workouts = result.workouts;

            if ( !workouts || (workouts && workouts.length === 0) ) {
                break;
            }

            syncedWorkouts.push(...workouts);

            // If we get less than 10 routines, we've reached the last page
            if (workouts.length < 10) {
                break;
            }

        } catch (error) {
            console.error("Error fetching Hevy workouts:", error);
                break;
            }
        }

    return syncedWorkouts;

};

// POST /v1/workouts. Create a new workout
// https://api.hevyapp.com/docs/#/Routines/post_v1_routines
/**
 * POSTS A NEW WORKOUT TO HEVY
 * @param postWorkout - The workout to post
 * @param apiKey - The hevy api key
 * @returns The workout
 */
export const postWorkouts = async (postWorkout: THevyWorkouts, apiKey: string) => {
    const body: THevyWorkoutsObject = {
        workout: postWorkout,
    };

    const response = await defaultPost<THevyWorkouts, THevyWorkoutsObject>(
        'https://api.hevyapp.com/v1/workouts',
        apiKey,
        body,
    );

    return response;

};

// GET /v1/workouts/count. Get the total number of workouts available on the account.
// https://api.hevyapp.com/docs/#/Workouts/get_v1_workouts_count
/**
 * GETS THE TOTAL NUMBER OF WORKOUTS AVAILABLE ON THE ACCOUNT
 * @param apiKey - The hevy api key
 * @returns The total number of workouts
 */
export const getWorkoutsCount = async (apiKey: string) => {
    const response = await defaultFetch<{ count: number }>(`https://api.hevyapp.com/v1/workouts/count`, apiKey);
    return response.count;
};


// GET /v1/workouts/{workout_id}. Get a workout by its ID.
// https://api.hevyapp.com/docs/#/Workouts/get_v1_workouts__workout_id_
/**
 * GETS A WORKOUT BY ID
 * @param workoutId - The id of the workout
 * @param apiKey - The hevy api key
 * @returns The workout
 */
export const getWorkoutById = async (workoutId: string, apiKey: string) => {
    const response = await defaultFetch<THevyWorkouts>(`https://api.hevyapp.com/v1/workouts/${workoutId}`, apiKey);
    return response;
};


// PUT /v1/workouts/{workout_id}. Update an existing workout.
// https://api.hevyapp.com/docs/#/Workouts/put_v1_workouts__workout_id_
/**
 * UPDATES A WORKOUT
 * @param workoutId - The id of the workout
 * @param workout - The workout to update
 * @param apiKey - The hevy api key
 * @returns The workout
 */
export const putWorkouts = async (workoutId: string, workout: THevyWorkouts, apiKey: string) => {
    const body: THevyWorkoutsObject = {
        workout: workout,
    };

    const response = await defaultPut<THevyWorkouts, THevyWorkoutsObject>(`https://api.hevyapp.com/v1/workouts/${workoutId}`, apiKey, body);
    return response;
};

// Routines

// GET /v1/routines. Get a paginated list of routines available on the account.
// GETS HEVY ROUTINES FROM HEVY
export const getHevyRoutines = async (apiKey: string) => {

    const syncedRoutines: THevyRoutine[] = [];

    for (let i = 1; i <= 10; i++) {
        const url = `https://api.hevyapp.com/v1/routines?page=${i}&pageSize=10`;

        try {
            const result = await defaultFetch<{ routines: THevyRoutine[] }>(url, apiKey);
            const routines = result.routines;

            if ( !routines || (routines && routines.length === 0) ) {
                break;
            }

            syncedRoutines.push(...routines);

            // If we get less than 10 routines, we've reached the last page
            if (routines.length < 10) {
                break;
            }

        } catch (error) {
            console.error("Error fetching Hevy routines:", error);
                break;
            }
        }

    return syncedRoutines;
};


// GETS HEVY ROUTINE BY ID
export const getHevyRoutineById = async (routineId: string, apiKey: string) => {
    const response = await defaultFetch<THevyRoutine>(`https://api.hevyapp.com/v1/routines/${routineId}`, apiKey);
    return response;
};


// POST /v1/routines. Create a new routine
// https://api.hevyapp.com/docs/#/Routines/post_v1_routines
/**
 * POSTS A NEW ROUTINE TO HEVY
 * @param postRoutine - The routine to post
 * @param apiKey - The hevy api key
 * @returns The routine
 */
export const postRoutines = async (postRoutine: THevyRoutineRequest, apiKey: string) => {
    const body: THevyRoutineRequestObject = {
        routine: postRoutine,
    };

    const response = await defaultPost<THevyRoutineRequest, THevyRoutineRequestObject>(
        'https://api.hevyapp.com/v1/routines',
        apiKey,
        body,
    );

    return response;

};


// PUT /v1/routines/{routine_id}. Update an existing routine.
// https://api.hevyapp.com/docs/#/Routines/put_v1_routines__routine_id_

export const putRoutines = async (routineId: string, routine: THevyRoutineRequest, apiKey: string) => {

    const body: THevyRoutineRequestObject = {
        routine: routine,
    };

    const response = await defaultPut<THevyRoutineRequest, THevyRoutineRequestObject>(`https://api.hevyapp.com/v1/routines/${routineId}`, apiKey, body);
    return response;
};


/**
 * POSTS A NEW ROUTINE PROGRAM TO HEVY
 * @param routineProgram - The routine program to post
 * @param apiKey - The hevy api key
 * @returns The routine program
 */
export const postProgramToHevy = async (routineProgram: THevyRoutine[], apiKey: string) => {

    try {
        await postRoutineFolders(`Week 1`, apiKey);
        const pageOneRoutineFolders = await getRoutineFolders(apiKey, 1);
        let rateLimited = 0;

        for (let i = 0; i < routineProgram.length; i++) {
            const folderId = pageOneRoutineFolders?.routine_folders.find((folder) => folder.title === `Week 1`);
            if (folderId) {
                try {
                    await postRoutines(convertHevyOutputIntoInput(routineProgram[i], folderId?.id) , apiKey);
                } catch (error: unknown) {
                    console.warn(`Rate limited at index ${i}. Retrying in ${(160000 + rateLimited) / 1000} s...`, error);
                    await delay(160000 + rateLimited);
                    rateLimited += 40000;
                    i--;
                }
            }
        }

        return { success: true, data: []};
    } catch (error: unknown) {
        console.error("Error saving Routine program to Hevy", error);
        return { success: false, data: error };
    }
};




// RoutineFolders

// GET /v1/routine_folders. Get a paginated list of routien folders available on the account.
// https://api.hevyapp.com/docs/#/RoutineFolders/get_v1_routine_folders
/**
 * GETS A PAGINATED LIST OF ROUTINE FOLDERS AVAILABLE ON THE ACCOUNT
 * @param apiKey - The hevy api key
 * @param page - The page number
 * @returns The routine folders
 */
export const getRoutineFolders = async (apiKey: string, page: number) => {
    try {
        const response = await defaultFetch<THevyRoutineFolderResponse>(`https://api.hevyapp.com/v1/routine_folders?page=${page}&pageSize=10`, apiKey);
        if (response) {
            return response;
        }
    } catch (error: unknown) {
        console.error("Error fetching routine folders", error);
        return undefined;
    }
};


/**
 * GETS A ROUTINE FOLDER BY ID
 * @param folderId - The id of the routine folder
 * @param apiKey - The hevy api key
 * @returns The routine folder
 */
export const getRoutineFolderById = async (folderId: number, apiKey: string) => {
    const response = await defaultFetch<THevyRoutineFolder>(`https://api.hevyapp.com/v1/routine_folders/${folderId}`, apiKey);
    return response;
};


// POST /v1/routine_folders. Create a new routine folder. The folder will be created at index 0, and all other folders will have their indexes incremented.
// https://api.hevyapp.com/docs/#/RoutineFolders/post_v1_routine_folders
/**
 * POSTS A NEW ROUTINE FOLDER TO HEVY
 * @param title - The title of the routine folder
 * @param apiKey - The hevy api key
 * @returns The routine folder
 */
export const postRoutineFolders = async (title: string, apiKey: string) => {
    const body: TRoutineFolderRequest = {
        routine_folder: {
            title,
        },
    };

    const response = await defaultPost<TRoutineFolderResponse, TRoutineFolderRequest>(
        'https://api.hevyapp.com/v1/routine_folders',
        apiKey,
        body,
    );

    return response;
};


// GET Hevy EXERCISES STORED BY PROXIMA FITNESS (CACHES IN LOCALSTORAGE)
export const getHevyExercises = async () => {
    const cacheKey = 'hevy-exercises';

    try {
            const cachedData = localStorage.getItem(cacheKey);

            if (cachedData && cachedData.length > 0) {
                const { exercises, timestamp } = JSON.parse(cachedData);

                // Check if cache is still valid (1 hour)
                if (Date.now() - timestamp < 3600000) {
                    return exercises as THevyExerciseTemplate[];
                }
            }

            const { data: hevyExercises, error: hevyExercisesError } = await supabase
                .from('hevy_exercise_templates')
                .select('id, title, type, primary_muscle_group, secondary_muscle_groups, is_custom, equipment, normalized_title')
                .order("title", { ascending: true});

            if (hevyExercisesError) {
                console.error('Error fetching existing exercises:', hevyExercisesError);
                return [];
            }

            // TODO: USE THIS CODE IN THE PROXIMA APP TO FETCH CUSTOM EXERCISES FOR USERS
            // const requests = Array.from({ length: 5}, (_, i) => {
            //     const page = i + 1;
            //     return defaultFetch<THevyExerciseTemplates>(`https://api.hevyapp.com/v1/exercise_templates?page=${page}&pageSize=100`, hevyApiKey);
            // });

            // const results = await Promise.all(requests);
            // const exercises = results.flatMap((res) => res.exercise_templates);

            localStorage.setItem(
                cacheKey,
                JSON.stringify({ exercises: hevyExercises, timestamp: Date.now() }),
            );

            return hevyExercises as THevyExerciseTemplate[];
    } catch (error) {
        console.error('Error fetching hevy exercises:', error);
        return [];
    }
};
