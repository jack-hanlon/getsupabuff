import { NextResponse } from "next/server";
import { postWorkouts, putWorkouts } from "../hevy";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { workout, apiKey } = body;

        // Validate required fields
        if (!workout) {
            return NextResponse.json(
                { error: "Workout is required" }, 
                { status: 400 }
            );
        }

        if (!apiKey) {
            return NextResponse.json(
                { error: "API key is required" }, 
                { status: 400 }
            );
        }

        // Validate workout structure
        if (!workout.title) {
            return NextResponse.json(
                { error: "Workout title is required" }, 
                { status: 400 }
            );
        }

        if (!workout.routine_id) {
            return NextResponse.json(
                { error: "Routine ID is required" }, 
                { status: 400 }
            );
        }

        if (!workout.start_time) {
            return NextResponse.json(
                { error: "Start time is required" }, 
                { status: 400 }
            );
        }

        if (!workout.end_time) {
            return NextResponse.json(
                { error: "End time is required" }, 
                { status: 400 }
            );
        }

        if (!workout.exercises || !Array.isArray(workout.exercises)) {
            return NextResponse.json(
                { error: "Workout exercises array is required" }, 
                { status: 400 }
            );
        }

        // Call the Hevy API to create a new workout
        const result = await postWorkouts(workout, apiKey);

        return NextResponse.json(result, { status: 201 });
    } catch (error) {
        console.error("Error creating workout:", error);
        return NextResponse.json(
            { error: "Failed to create workout" }, 
            { status: 500 }
        );
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const { workout, workoutId, apiKey } = body;

        // Validate required fields
        if (!workout) {
            return NextResponse.json(
                { error: "Workout is required" }, 
                { status: 400 }
            );
        }

        if (!workoutId) {
            return NextResponse.json(
                { error: "Workout ID is required" }, 
                { status: 400 }
            );
        }

        if (!apiKey) {
            return NextResponse.json(
                { error: "API key is required" }, 
                { status: 400 }
            );
        }

        // Validate workout structure
        if (!workout.title) {
            return NextResponse.json(
                { error: "Workout title is required" }, 
                { status: 400 }
            );
        }

        if (!workout.routine_id) {
            return NextResponse.json(
                { error: "Routine ID is required" }, 
                { status: 400 }
            );
        }

        if (!workout.start_time) {
            return NextResponse.json(
                { error: "Start time is required" }, 
                { status: 400 }
            );
        }

        if (!workout.end_time) {
            return NextResponse.json(
                { error: "End time is required" }, 
                { status: 400 }
            );
        }

        if (!workout.exercises || !Array.isArray(workout.exercises)) {
            return NextResponse.json(
                { error: "Workout exercises array is required" }, 
                { status: 400 }
            );
        }

        // Call the Hevy API to update the workout
        const result = await putWorkouts(workoutId, workout, apiKey);

        return NextResponse.json(result, { status: 200 });
    } catch (error) {
        console.error("Error updating workout:", error);
        return NextResponse.json(
            { error: "Failed to update workout" }, 
            { status: 500 }
        );
    }
}

