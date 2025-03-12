import { Prompt } from "~/server/models/prompt.model";
import { CaseStudy } from "~/server/models/case-study.model";
import { gemini } from "~/server/utils/gemini";


export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event);
        const prompt_type = body.prompt_type;
        const student_id = body.student_id;
        const { config } = await Prompt.getPromptByPromptType(prompt_type);
        console.log(config)
        if(!config) {
            throw createError({ statusCode: 400, message: 'prompt not found' })
        }
        let input = ''
        if(config.inputs) {
            for (const key of config.inputs) {
                if(key.type === 'case_study') {
                    const case_study = await CaseStudy.getCaseStudiesByStudentId(student_id)
                    if(case_study[0]) {
                        input = input + JSON.stringify(case_study[0]) + '\n'
                    }
                }
            }
        }
        let responses = ''
        if(config.processes.length > 0) {
            for (const process of config.processes) {
                const response = await gemini.sendMessage([], input + '\n' + process.prompt)
                responses = responses + response
            }
        }
        return {data:responses};
    } catch (error) {
        throw createError({ statusCode: 400, message: 'error while sending message' })

    }

});