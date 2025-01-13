import { CaseStudy } from "~/server/models/case-study.model";

export default defineEventHandler(async (event) => {
	const body = await readBody(event);
	const caseStudy = await CaseStudy.createCaseStudy({
        title: body.title,
        case_study_data: body.formFields,
        student_data: body.studentData,
        student_id: body.student_id
    });
	return {
		statusCode: 201,
		data: caseStudy
	}
})
