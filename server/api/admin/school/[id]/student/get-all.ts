import { Student } from "~/server/models/student.model";
export default defineEventHandler(async (event) => {
    if(!event.context.params) {
        throw createError({statusCode: 400, message: 'id is required'})
    }
    const id = event.context.params.id;
    try {
        const students = await Student.getStudentsFromSchool(id);
        return { data: students };
    } catch (error) {
        throw error;
    }
});
