import { User } from "~/server/models/user.model";


export default defineEventHandler(async (event) => {
    try {
        const users = await User.getAllUsers();
        return { statusCode: 200, data: users };
    } catch (error) {
        console.error("Error fetching users:", error);
        return {
            statusCode: 500,
            data: error
        }
    }
})
