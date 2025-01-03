import { School } from "~/server/models/school.model";

export default defineEventHandler(async (event) => {
    try {
        const schools = await School.getAllSchools();
        return {
            statusCode: 200,
            data: schools
        }
    } catch (error) {
        return {
            statusCode: 500,
            data: error
        }
    }
})
