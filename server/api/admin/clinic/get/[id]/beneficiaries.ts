import { Clinic } from "~/server/models/clinic.model";

export default defineEventHandler(async (event) => {
    const id = event?.context?.params?.id;
    if(!id) {
        return {
            statusCode: 400,
            message: 'Clinic ID is required',
            data: null
        }
    }
    const beneficiaries = await Clinic.getBeneficiariesByClinicId(id);
    return {
        statusCode: 200,
        data: beneficiaries
    }
})
