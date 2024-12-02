import { Plan } from "~/server/models/plan.model"
export default defineEventHandler(async (event) => {
	const body = await readBody(event)
	const plan = await Plan.save(body.nome_plano, body.endereco, body.telefone, body.email, body.responsavel_plano)
	return {message: 'success', id: plan.id}
})