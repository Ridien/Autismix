
import { Coordinator } from "~/server/models/coordinator.model";

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    try {
        const coordinator = await Coordinator.createCoordinator(body);
        return { statusCode: 200, data: coordinator };
    } catch (error) {
        console.error("Error creating coordinator:", error);
        return {
            statusCode: 500,
            data: error
        }
    }
})
