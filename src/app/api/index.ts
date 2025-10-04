import { createClient as createClientLocal } from "@/utils/supabase/client";

if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    console.error('Supabase url is missing. Check your environment variables.');
    throw new Error('Supabase url is missing. Check your environment variables.');
}

if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('Supabase key is missing. Check your environment variables.');
    throw Error('Supabase key is missing. Check your environment variables.');
}

if (!process.env.NEXT_PUBLIC_APPLICATION_ID) {
    console.error('Application id is missing. Check your environment variables.');
    throw Error('Application id is missing. Check your environment variables.');
}

if (!process.env.NEXT_PUBLIC_SEARCH_API_KEY) {
    console.error('Search api key is missing. Check your environment variables.');
    throw Error('Search api key is missing. Check your environment variables.');
}

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";


export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const applicationId = process.env.NEXT_PUBLIC_APPLICATION_ID ?? "";

export const searchApiKey = process.env.NEXT_PUBLIC_SEARCH_API_KEY ?? "";

// export const hevyApiKey = process.env.NEXT_PUBLIC_REACT_APP_HEVY_API_KEY;

export const supabase = createClientLocal();

