import { gemini } from "~/server/utils/gemini";

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    const {prompt, history} = body;
    if(!prompt) {
        throw createError({statusCode: 400, message: 'prompt is required'})
    }
    try {
        const message = await gemini.sendMessage(history, prompt);
        return {data: message}
    } catch (error) {
        throw error
    }
})
