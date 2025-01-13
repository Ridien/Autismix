import { CaseStudy } from "~/server/models/case-study.model";

export default defineEventHandler(async (event) => {
    try {
        const studentId = event?.context?.params?.id;
        if(!studentId) {
            throw createError({
                statusCode: 400,
                message: "Student ID is required"
            })
        }
        const caseStudies = await CaseStudy.getCaseStudiesByStudentId(studentId);
        return {
            data: caseStudies
        }

    } catch (error) {
        console.error("Error getting case studies", error);
        throw createError({
            statusCode: 500,
            message: "Error getting case studies"
        })
    }
})
