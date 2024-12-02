import { db } from "../utils/db";
import { Person } from "./person.model";
import { Plan } from "./plan.model";



interface PlanoSaude {
	nome_plano?: string;
	endereco?: string;
	telefone?: string;
	email?: string;
	responsavel_plano?: string;
	created_at?: Date;
	updated_at?: Date;
	id?: string;
}

interface Clinica {
	id?: string;
	nome: string;
	endereco: string;
}

export class Beneficiary extends Person {
	diagnostico: string;
	escola_id: string;
	beneficiario_created_at: Date;
	beneficiario_updated_at: Date;
	beneficiario_id: string;

	constructor(
		nome_completo: string,
		data_nascimento: Date,
		contato: string,
		diagnostico: string,
		escola_id: string,
		created_at: Date = new Date(),
		updated_at: Date = new Date(),
		user_id: string | null = null,
		person_id: string = "",
		beneficiario_created_at: Date = new Date(),
		beneficiario_updated_at: Date = new Date(),
		beneficiario_id: string = ""
	) {
		super(nome_completo, data_nascimento, contato, created_at, updated_at, user_id, person_id);
		this.diagnostico = diagnostico;
		this.escola_id = escola_id;
		this.beneficiario_created_at = beneficiario_created_at;
		this.beneficiario_updated_at = beneficiario_updated_at;
		this.beneficiario_id = beneficiario_id;
	}

	static createBeneficiary = async (beneficiary: {
		nome_completo: string;
		data_nascimento: Date;
		contato: string;
		diagnostico: string;
		escola_id: string;
		created_at: Date;
		updated_at: Date;
		user_id: string | null;
		planos_saude?: PlanoSaude[]; // Make optional initially
		// clinicas?: Clinica[];     // Make optional initially
	}) => {
		try {
			const { 
				planos_saude,
				// clinicas,
				...beneficiaryData
			} = beneficiary;

			const docRef = await db.collection("beneficiaries").add({
				...beneficiaryData,
				user_id: beneficiaryData.user_id || null,
			});

			const newBeneficiary = new Beneficiary(
				beneficiaryData.nome_completo,
				beneficiaryData.data_nascimento,
				beneficiaryData.contato,
				beneficiaryData.diagnostico,
				beneficiaryData.escola_id,
				beneficiaryData.created_at,
				beneficiaryData.updated_at,
				beneficiaryData.user_id,
				docRef.id,
				new Date(),
				new Date(),
				docRef.id
			);

			// Add planos_saude and clinicas as subcollections if provided
			if (planos_saude && planos_saude.length > 0) {
				await this.addPlanosSaudeByArrayofIds(docRef.id, planos_saude.map(ps => ps.id || ''));
			}
			// if (clinicas && clinicas.length > 0) {
			// 	await this.addClinicas(docRef.id, clinicas);
			// }

			return newBeneficiary;

		} catch (e) {
			console.error("Error adding document: ", e);
			throw e;
		}
	};

	static getAllBeneficiaries = async () => {
		try {
			const querySnapshot = await db.collection("beneficiaries").get();
			const beneficiaries = await Promise.all(querySnapshot.docs.map(async (doc) => {
				const planosSaude = await this.getPlanosSaude(doc.id);
				const clinicas = await this.getClinicas(doc.id);
				return {
					id: doc.id,
					...doc.data(),
					planos_saude: planosSaude,
					clinicas: clinicas
				};
			}));
			return beneficiaries;
		} catch (e) {
			console.error("Error fetching beneficiaries: ", e);
			throw e;
		}
	};

	static getBeneficiaryById = async (id: string) => {
		try {
			const docRef = await db.collection("beneficiaries").doc(id).get();
			if (!docRef.exists) {
				return null;
			}
			const beneficiaryData = docRef.data();
			if (beneficiaryData) {
				const planosSaude = await this.getPlanosSaude(id);
				const clinicas = await this.getClinicas(id);
				const beneficiary = new Beneficiary(
					beneficiaryData.nome_completo,
					beneficiaryData.data_nascimento,
					beneficiaryData.contato,
					beneficiaryData.diagnostico,
					beneficiaryData.escola_id,
					beneficiaryData.created_at,
					beneficiaryData.updated_at,
					beneficiaryData.user_id,
					docRef.id,
					beneficiaryData.beneficiario_created_at,
					beneficiaryData.beneficiario_updated_at,
					docRef.id
				);
				return {
					...beneficiary,
					planos_saude: planosSaude,
					clinicas: clinicas
				}
			}
			return null;
		} catch (e) {
			console.error("Error fetching beneficiary: ", e);
			throw e;
		}
	};

	static addPlanosSaudeByArrayofIds = async (beneficiaryId: string, planosSaudeIds: string[]) => {
		try {
			const batch = db.batch();
			planosSaudeIds.forEach(planId => {
				const planDocRef = db.collection('plans').doc(planId);
				const beneficiaryPlanosSaudeRef = db.collection('beneficiaries').doc(beneficiaryId).collection('planos_saude').doc(planId);
				batch.set(beneficiaryPlanosSaudeRef, { planRef: planDocRef });
			});
			await batch.commit();
			return true;
		} catch (e) {
			console.error("Error adding planos de saúde: ", e);
			throw e;
		}
	};

	static getPlanosSaude = async (beneficiaryId: string): Promise<Plan[]> => {		try {
			const beneficiaryRef = db.collection("beneficiaries").doc(beneficiaryId);
			const planosSaudeRef = beneficiaryRef.collection("planos_saude");
			const querySnapshot = await planosSaudeRef.get();
			const planosSaude: Plan[] = [];
			querySnapshot.forEach(async (doc) => {
				const planRef = doc.data().planRef;
				const planDoc = await planRef.get();
				planosSaude.push({
					id: planDoc.id,
					...planDoc.data()
				} as Plan);
			});
			return planosSaude;

		} catch (e) {
			console.error("Error fetching planos de saúde: ", e);
			throw e;
		}
	};
	static addClinicas = async (beneficiaryId: string, clinicas: Clinica[]) => {
		const clinicasRef = db
			.collection("beneficiaries")
			.doc(beneficiaryId)
			.collection("clinicas");
		const batch = db.batch();
		clinicas.forEach((clinica) => {
			const newClinicaRef = clinicasRef.doc();
			batch.set(newClinicaRef, clinica);
		});
		await batch.commit();
	};

	static getClinicas = async (beneficiaryId: string): Promise<Clinica[]> => {
		const clinicasRef = db
			.collection("beneficiaries")
			.doc(beneficiaryId)
			.collection("clinicas");
		const querySnapshot = await clinicasRef.get();
		return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Clinica));
	};
}