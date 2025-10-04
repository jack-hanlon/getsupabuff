import { NextResponse } from "next/server";
import { postRoutines, putRoutines } from "../hevy";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { routine, apiKey } = body;

        // Validate required fields
        if (!routine) {
            return NextResponse.json(
                { error: "Routine is required" }, 
                { status: 400 }
            );
        }

        if (!apiKey) {
            return NextResponse.json(
                { error: "API key is required" }, 
                { status: 400 }
            );
        }

        // Validate routine structure
        if (!routine.title) {
            return NextResponse.json(
                { error: "Routine title is required" }, 
                { status: 400 }
            );
        }

        if (!routine.exercises || !Array.isArray(routine.exercises)) {
            return NextResponse.json(
                { error: "Routine exercises array is required" }, 
                { status: 400 }
            );
        }

        // Call the Hevy API to create a new routine
        const result = await postRoutines(routine, apiKey);

        return NextResponse.json(result, { status: 201 });
    } catch (error) {
        console.error("Error creating routine:", error);
        return NextResponse.json(
            { error: "Failed to create routine" }, 
            { status: 500 }
        );
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const { routineId, routine, apiKey } = body;

        // Validate required fields
        if (!routineId) {
            return NextResponse.json(
                { error: "Routine ID is required" }, 
                { status: 400 }
            );
        }

        if (!routine) {
            return NextResponse.json(
                { error: "Routine is required" }, 
                { status: 400 }
            );
        }

        if (!apiKey) {
            return NextResponse.json(
                { error: "API key is required" }, 
                { status: 400 }
            );
        }

        // Validate routine structure
        if (!routine.title) {
            return NextResponse.json(
                { error: "Routine title is required" }, 
                { status: 400 }
            );
        }

        if (!routine.exercises || !Array.isArray(routine.exercises)) {
            return NextResponse.json(
                { error: "Routine exercises array is required" }, 
                { status: 400 }
            );
        }

        // Call the Hevy API to update the routine
        const result = await putRoutines(routineId, routine, apiKey);

        return NextResponse.json(result, { status: 200 });
    } catch (error) {
        console.error("Error updating routine:", error);
        return NextResponse.json(
            { error: "Failed to update routine" }, 
            { status: 500 }
        );
    }
}
