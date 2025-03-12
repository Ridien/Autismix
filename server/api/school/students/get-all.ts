import { Student } from "~/server/models/student.model";
import jwt from 'jsonwebtoken'


export default defineEventHandler(async (event) => {
    // decode jwt from bearer token to get schoolid
    const authorizationHeader = event?.node?.req?.headers?.authorization
    if(!authorizationHeader) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized'
        })
    }
    const token = authorizationHeader.split(' ')[1]
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
        user: {
            schoolId: string
        }
    }
    



    const students = await Student.getStudentsFromSchool(payload.user.schoolId);
    return {data: students};
})
