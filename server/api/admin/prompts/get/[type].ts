import { Prompt } from "~/server/models/prompt.model";

export default defineEventHandler(async (event) => {
    try {
        if (!event.context.params) {
            return
        }
        const type = event.context.params.type
        if (!type) {
            throw createError({ statusCode: 400, message: 'type is required' })
        }
        const prompts = await Prompt.getPromptByPromptType(type)
        if (!prompts) {
            throw createError({ statusCode: 404, message: 'prompts not found' })
        }
        return { data: prompts }


    } catch (error) {
        throw error
    }
})
