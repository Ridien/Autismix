import { Clinic } from "~/server/models/clinic.model"

export default defineEventHandler(async (event) => {
	const clinics = await Clinic.getAllClinics();
	return {
		statusCode: 200,
		data: clinics
	}
})
