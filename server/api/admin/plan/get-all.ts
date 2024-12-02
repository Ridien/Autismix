import { Plan } from "~/server/models/plan.model"
export default defineEventHandler(async (event) => {
	try {
		const plans = await Plan.getAll()
		return {data:plans}
	} catch (error) {
		throw error
	}

})
