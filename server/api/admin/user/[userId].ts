import { User } from "~/server/models/user.model";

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
        const user = await User.setUserIsAdmin(userId, body.is_admin);
        return { statusCode: 200, data: user };
    } catch (error) {
        console.error("Error fetching user:", error);
        return {
            statusCode: 500,
            data: error
        }
    }
})
