import { Clinic } from "~/server/models/clinic.model"

export default defineEventHandler(async (event) => {
	const id = event?.context?.params?.id;
    if (!id) {
        throw createError({
            statusCode: 400,
            message: 'Clinic ID is required'
        })
    }
	const clinic = await Clinic.getClinicById(id);
	return {
		statusCode: 200,
		data: clinic
	}
})
