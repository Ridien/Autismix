import { Student } from "~/server/models/student.model";

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const student = await Student.createStudent(body);
    return {
        statusCode: 201,
        body: student
    }
})
