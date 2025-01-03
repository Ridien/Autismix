import {School} from '~/server/models/school.model'

export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event);
        const school = await School.createSchool(body);
        return {
            statusCode: 201,
            body: school
        }
    } catch (error) {
        return {
            statusCode: 500,
            body: error
        }
    }
})
