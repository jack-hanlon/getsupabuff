import { NextResponse } from "next/server";
import { postRoutineFolders } from "../hevy";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, apiKey } = body;

        // Validate required fields
        if (!title) {
            return NextResponse.json(
                { error: "Title is required" }, 
                { status: 400 }
            );
        }

        if (!apiKey) {
            return NextResponse.json(
                { error: "API key is required" }, 
                { status: 400 }
            );
        }

        // Call the Hevy API to create a new routine folder
        const result = await postRoutineFolders(title, apiKey);

        return NextResponse.json(result, { status: 201 });
    } catch (error) {
        console.error("Error creating routine folder:", error);
        return NextResponse.json(
            { error: "Failed to create routine folder" }, 
            { status: 500 }
        );
    }
}


