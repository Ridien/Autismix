import { Beneficiary } from "~/server/models/beneficiary.model";


export default defineEventHandler(async (event) => {
	const body = await readBody(event);
	const beneficiary = await Beneficiary.createBeneficiary(body);
	return {
		statusCode: 201,
		body: beneficiary
	}
})
