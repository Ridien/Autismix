import { Teacher } from "~/server/models/teacher.model";

export default defineEventHandler(async (event) => {
    const id = event?.context?.params?.id;
    if(!id) {
        throw createError({statusCode: 400, message: 'id is required'})
    }
    try {
        const teachers = await Teacher.getTeachersBySchoolId(id);
        return {
            statusCode: 200,
            data: teachers
        }
    } catch (error) {
        console.error("Error fetching teachers:", error);
        throw error;
    }
})
