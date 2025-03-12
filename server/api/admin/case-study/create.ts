import { CaseStudy } from "~/server/models/case-study.model";

export default defineEventHandler(async (event) => {


	const body = await readBody(event);
	const  student_id = body.student_id

    const caseStudyExists = await CaseStudy.getCaseStudiesByStudentId(student_id);
    if (caseStudyExists.length > 0) {
		const caseStudy = await CaseStudy.updateCaseStudy(caseStudyExists[0].id, {
			title: body.title,
			case_study_data: body.formFields,
			student_data: body.studentData,
			student_id: body.student_id
		});
		return {
			statusCode: 200,
			data: caseStudy
		}
    } else {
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
	}


})
