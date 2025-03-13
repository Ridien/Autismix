import { Student } from "~/server/models/student.model"
export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    if (!body.student_id) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing id',
        })
    }
    try {
        const student = await Student.updateStudent(body.student_id, body.student)
        return student
    } catch (error) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Error updating student',
        })
    }
})
