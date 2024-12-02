import { Clinic } from "~/server/models/clinic.model";

export default defineEventHandler(async (event) => {
	const body = await readBody(event);
	const clinic = await Clinic.createClinic(body);
	return {
		statusCode: 201,
		body: clinic
	}
})
