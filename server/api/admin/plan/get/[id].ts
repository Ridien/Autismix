import { Plan } from "~/server/models/plan.model"
export default defineEventHandler(async (event) => {
	if(!event.context.params) {
		return
	}
	const id = event.context.params.id
	if (!id) {
		throw createError({ statusCode: 400, message: 'id is required' })
	}
	const plan = await Plan.getPlanById(id)
	if (!plan) {
		throw createError({ statusCode: 404, message: 'plan not found' })
	}
	return {data: {...plan}}
})
