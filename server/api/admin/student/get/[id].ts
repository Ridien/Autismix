import { Student } from "~/server/models/student.model";

export default defineEventHandler(async (event) => {
    if(!event.context.params) {
        throw createError({statusCode: 400, message: 'id is required'})
    }
    try {
        const id = event.context.params.id;
        const student = await Student.getStudentById(id);
        return {data: student}
    } catch (error) {
        throw error
    }

})