import { Plan } from "~/server/models/plan.model"
export default defineEventHandler(async (event) => {
	if(!event.context.params) {
		return
	}
	const id = event.context.params.id
	const body = await readBody(event)
	if (!id) {
		throw createError({ statusCode: 400, message: 'id is required' })
	}
	const plan = await Plan.updatePlan(id, body.nome_plano, body.endereco, body.telefone, body.email, body.responsavel_plano)
	return {message: 'success', id: plan.id}
})
