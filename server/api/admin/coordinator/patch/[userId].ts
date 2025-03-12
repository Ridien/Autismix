import { Coordinator } from "~/server/models/coordinator.model";


export default defineEventHandler(async (event) => {
    const userId = getRouterParam(event, 'userId')
    const body = await readBody(event);
    if (!userId) {
        throw createError({
            statusCode: 400,
            statusMessage: 'User ID is required'
        })
    }
    try {
        const coordinator = await Coordinator.patchSchoolFromCoordinatorByUserId(userId, body.school_id);
        return { statusCode: 200, data: coordinator };
    } catch (error) {
        console.error("Error fetching coordinator:", error);
        return {
            statusCode: 500,
            data: error
        }
    }
})
