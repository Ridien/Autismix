import { Teacher } from "~/server/models/teacher.model";


export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event);
        const teacher = await Teacher.createTeacher(body);
        return {
            statusCode: 201,
            body: teacher
        }

    } catch (error) {
        console.error("Error creating teacher:", error);
        return {
            statusCode: 500,
            body: { message: "Error creating teacher" }
        }
    }
})
