import { Prompt } from "~/server/models/prompt.model";

export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event)
        const prompt_config = body.config
        const prompt_type = body.prompt_type
        const prompt = await Prompt.createOrUpdatePrompt(prompt_config, prompt_type)
        return { data: prompt }

    } catch (error) {
        throw error
    }

})
