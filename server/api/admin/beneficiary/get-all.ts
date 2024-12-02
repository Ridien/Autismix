import { Beneficiary } from "~/server/models/beneficiary.model";

export default defineEventHandler(async (event) => {
	const beneficiaries = await Beneficiary.getAllBeneficiaries();
	return {
		statusCode: 200,
		data: beneficiaries
	}
})
