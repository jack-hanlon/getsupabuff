import { supabase, supabaseKey, supabaseUrl } from ".";

interface ISendEmailPayload {
    to: string;
    subject: string;
    emailType: EEmailType;
}

export const enum EEmailType {
    WELCOME = "welcome_email",
    PROGRAMS_PRODUCT_EDUCATION = "programs_product_education_email",
    HEVY = "hevy_product_education_email",
    VALUE_ADD = "value_add_content_email",
    FEEDBACK = "feedback_email",
    BTS = "behind_the_scenes_email",
    CUSTOMER_STORIES = "customer_stories_email",
    PROMOTIONS = "promotions_offers_email",
    WORKOUT_TODAY="workout_today"
}

const send_email = "/functions/v1/resend-send-email";


// GET THE PROGRAMS DISPLAYED ON THE EXPLORE PAGE
export const getExplorePagePrograms = async (filters?: TProgramFilters, limit?: number, offset?: number): Promise<TProgram[]> => {
    try {
        let query = supabase
            .from('programs')
            .select(
                'id, title, details, program_length, workout_duration, equipment, specialization, difficulty, user_id, saves',
            )
            .eq('explore', true)
            .order('saves', { ascending: false });

        if (filters) {
            for (const [key, value] of Object.entries(filters)) {
                if (value) {
                    query = query.contains(key, value);
                }
            }
        }

        if (limit !== undefined) {
            query = query.limit(limit);
        }

        if (offset !== undefined) {
            query = query.range(offset, offset + (limit ?? 10) - 1);
        }

        const { data: programs, error } = await query;

        if (error) {
            console.error('Error fetching explore page programs:', error.message);
            return [];
        } else if (programs && programs.length > 0 ) {

            const programsWithThumbnails = await Promise.all(
                programs.map( async (program) => {
                    const thumbnail = await getProgramThumbnailByID(program.id);
                    return {...program, thumbnail};
                }),
            );

            return programsWithThumbnails as unknown as TProgram[];
        }

        return [];
    } catch (error: unknown) {
        console.error('Unexpected error fetching explore page programs:', error);
        return [];
    }
};


// CHECK IF A PROGRAM THUMBNAIL EXISTS IN USERS S3 STORAGE FOLDER (PROGRAM Exists ?)
export const getProgramThumbnailStatus = async (id?: string) => {

    try {
        const { data, error } = await supabase.storage.from('programs').list(id , {
            limit: 100,
            offset: 0,
            sortBy: { column: 'name', order: 'asc' },
        });
        if (error) {
            console.error('Error checking program thumbnail exists:', error);
            return null;
        } else {
            if (data[0]?.name === ".emptyFolderPlaceholder") {
                return data[1]?.name;
            } else {
                return data[0]?.name || null;
            }
        }
    } catch ( error: unknown) {
        console.error('Error checking program thumbnail exists',error);
        return [];
    }
};



// GET PROGRAM THUMBNAIL FOR A PROGRAM VIA UUID
export const getProgramThumbnailByID = async (id: string) => {
    try {
            const fileName = await getProgramThumbnailStatus(id);
            if (fileName !== null  && fileName.length > 0) {
                const { data, error } = await supabase.storage.from('programs').download(id + "/" + fileName);
                if (error) {
                    console.error('Error fetching program thumbnail:', error);
                } else {
                    return data;
                }
            }
    } catch (error: unknown) {
        console.error('Error fetching program thumbnail:', error);
    }
};


/**
 * Send Emails via Resend
 * @param to - The to
 * @param subject - The subject
 * @param emailType - The email type
 * @returns The send email
 */
export const postSendEmail = async (to: string, subject: string, emailType: EEmailType) => {

    const url = supabaseUrl + send_email;
    const payload: ISendEmailPayload = { to, subject, emailType};

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${ supabaseKey }`,
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

      const data = await response.json();
      return data;

    } catch (error) {
        console.error('Error posting data:', error);
    }
};
