import { School } from "~/server/models/school.model";

export default defineEventHandler(async (event) => {
    const id = event?.context?.params?.id;
    try {
        if(!id) {
            return {
                statusCode: 400,
                data: 'Invalid id'
            }
        }
        const school = await School.getSchoolById(id);
        return {
            statusCode: 200,
            data: school
        }
    } catch (error) {
        return {
            statusCode: 500,
            data: error
        }
    }
})
