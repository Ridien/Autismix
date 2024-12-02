import { db } from "../utils/db";

export class Plan {
	nome_plano: string;
	endereco: string;
	telefone: string;
	email: string;
	responsavel_plano: string;
	created_at: Date;
	updated_at: Date;
	id: string;

	constructor(id: string, nome_plano: string, endereco: string, telefone: string, email: string, responsavel_plano: string, created_at: Date = new Date(), updated_at: Date = new Date()) {
		this.id = id
		this.nome_plano = nome_plano;
		this.endereco = endereco;
		this.telefone = telefone;
		this.email = email;
		this.responsavel_plano = responsavel_plano;
		this.created_at = created_at
		this.updated_at = updated_at;
	}
	static save = async (nome_plano: string, endereco: string, telefone: string, email: string, responsavel_plano: string, created_at: Date = new Date(), updated_at: Date = new Date()) => {
		try {
			const planDocument = {
				nome_plano: nome_plano,
				endereco: endereco,
				telefone: telefone,
				email: email,
				responsavel_plano: responsavel_plano,
				created_at: created_at,
				updated_at: updated_at
			}
			const docRef = await db.collection('plans').add(planDocument);
			return new Plan(docRef.id, planDocument.nome_plano, planDocument.endereco, planDocument.telefone, planDocument.email, planDocument.responsavel_plano, created_at, updated_at);
		} catch (e) {
			console.error("Error adding document: ", e);
			throw e;
		}
	};

	static getAll = async () => {
		try {
			const querySnapshot = await db.collection('plans').get()
			const plans = querySnapshot.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			}));
			return plans;
		} catch (e) {
			console.error("Error fetching plans: ", e);
			throw e;
		}
	};

	static getPlanById = async (id: string) => {
		try {
			const docRef = await db.collection('plans').doc(id).get();
			if (!docRef.exists) {
				return null;
			}
			const planData = docRef.data();
			if (planData) {
				const plan = new Plan(docRef.id, planData.nome_plano, planData.endereco, planData.telefone, planData.email, planData.responsavel_plano, planData.created_at, planData.updated_at);
				return plan;
			}
		} catch (e) {
			console.error("Error fetching plan: ", e);
			throw e;
		}
	};

	static updatePlan = async (id: string, nome_plano: string, endereco: string, telefone: string, email: string, responsavel_plano: string) => {
		try {
			await db.collection('plans').doc(id).update({
				nome_plano: nome_plano,
				endereco: endereco,
				telefone: telefone,
				email: email,
				responsavel_plano: responsavel_plano,
				updated_at: new Date()
			})
			return new Plan(id, nome_plano, endereco, telefone, email, responsavel_plano)
		} catch (e) {
			console.error("Error updating plan: ", e);
			throw e;
		}
	};

	static deletePlan = async (id: string) => {
		try {
			await db.collection('plans').doc(id).delete()
			return true
		} catch (e) {
			console.error("Error deleting plan: ", e);
			throw e;
		}
	};
}