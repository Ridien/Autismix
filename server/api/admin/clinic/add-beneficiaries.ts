import { Clinic } from "~/server/models/clinic.model"

export default defineEventHandler(async (event) => {
	const body = await readBody(event);
	const clinicId = body.clinicId;
	const beneficiaries = body.beneficiaries;
    if(!clinicId) {
		return {
			statusCode: 400,
			data: "Clinic ID is required"
		}
    }
	const result = await Clinic.addBeneficiariesToClinic(clinicId, beneficiaries);
	return {
		statusCode: 200,
		data: result
	}
})
