import { db } from '../utils/db'
import { Company } from './company.model';

interface Beneficiary {
    nome_completo: string,
    data_nascimento: Date,
    contato: string,
    diagnostico: string,
    escola_id: string,
    created_at: Date,
    updated_at: Date,
    user_id: string | null,
    person_id: string,
    beneficiario_created_at: Date,
    beneficiario_updated_at: Date,
    beneficiario_id: string
}

export class Clinic extends Company {
    companyRef: string;
    beneficiaries: Beneficiary[];

    constructor(id: string, nome: string, cnpj: string, endereco: {cep: string; logradouro: string; numero: string; complemento: string; bairro: string; localidade: string; uf: string}, telefone: string, email: string, responsavel: string, created_at: Date, updated_at: Date, beneficiaries: Beneficiary[] = [], companyRef: string = "") {
        super(id, nome, cnpj, endereco, telefone, email, responsavel, created_at, updated_at);
        this.companyRef = companyRef;
        this.beneficiaries = beneficiaries;
    }

    static createClinic = async (clinic: { nome: string; cnpj: string; endereco: {cep: string; logradouro: string; numero: string; complemento: string; bairro: string; localidade: string; uf: string}; telefone: string; email: string; responsavel: string;}) => {
        try {
            const companyDocument = {
                nome: clinic.nome,
                cnpj: clinic.cnpj,
                endereco: clinic.endereco,
                telefone: clinic.telefone,
                email: clinic.email,
                responsavel: clinic.responsavel,
                created_at: new Date(),
                updated_at: new Date()
            }
            const company = await Company.createCompany(companyDocument);
            await db.collection('clinics').doc(company.id).set({
                companyRef: company.id
            })
            const clinicDocument = new Clinic(company.id, companyDocument.nome, companyDocument.cnpj, companyDocument.endereco, companyDocument.telefone, companyDocument.email, companyDocument.responsavel, company.created_at, company.updated_at, [], company.id);
            return clinicDocument;

        } catch (e) {
            console.error("Error adding document: ", e);
            throw e;
        }
    }

    static getAllClinics = async () => {
        try {
            const querySnapshot = await db.collection('clinics').get()
            const clinics = querySnapshot.docs.map(async (doc: any) => {
                const company = await Company.getCompanyById(doc.data().companyRef)
                return {
                    id: doc.id,
                    ...company
                }
            })
            return Promise.all(clinics)
        } catch (e) {
            console.error("Error fetching clinics: ", e);
            throw e;
        }
    };
    static getClinicById = async (id: string) => {
        try {
            const docRef = await db.collection('clinics').doc(id).get();
            if (!docRef.exists) {
                return null;
            }
            const clinicData = docRef.data();
            const company = await Company.getCompanyById(clinicData?.companyRef)
            if (company) {
                const clinic = new Clinic(company.id, company.nome, company.cnpj, company.endereco, company.telefone, company.email, company.responsavel, company.created_at, company.updated_at, [], company.id);
                return clinic;
            }
        } catch (e) {
            console.error("Error fetching clinic: ", e);
            throw e;
        }
    };
    static updateClinic = async (id: string, nome: string, cnpj: string, endereco: {cep: string; logradouro: string; numero: string; complemento: string; bairro: string; localidade: string; uf: string}, telefone: string, email: string, responsavel: string) => {
        try {
            await Company.updateCompany(id, nome, cnpj, endereco, telefone, email, responsavel)
            return new Clinic(id, nome, cnpj, endereco, telefone, email, responsavel, new Date(), new Date(), [], id)
        } catch (e) {
            console.error("Error updating clinic: ", e);
            throw e;
        }
    };
    static deleteClinic = async (id: string) => {
        try {
            await db.collection('clinics').doc(id).delete()
            await Company.deleteCompany(id)
            return true
        } catch (e) {
            console.error("Error deleting clinic: ", e);
            throw e;
        }
    };

    static addBeneficiariesToClinic = async (clinicId: string, beneficiaries: []) => {
        try {
            console.log(beneficiaries, clinicId)
            const batch = db.batch();
            beneficiaries.forEach(beneficiary => {
                console.log(beneficiary)
                const beneficiaryRef = db.collection('beneficiaries').doc(beneficiary);
                console.log(beneficiaryRef)
                const clinicBeneficiariesRef = db.collection('clinics').doc(clinicId).collection('beneficiaries').doc(beneficiary);
                console.log(clinicBeneficiariesRef)
                batch.set(clinicBeneficiariesRef, { beneficiaryRef: beneficiaryRef });
                
            });
            await batch.commit();
            return true;
        } catch (e) {
            console.error("Error adding beneficiaries to clinic: ", e);
            throw e;
        }
    }

    static getBeneficiariesByClinicId = async (clinicId: string) => {
        try {
            const clinicRef = await db.collection("clinics").doc(clinicId);
            const beneficiariesRef = clinicRef.collection("beneficiaries");
            const querySnapshot = await beneficiariesRef.get();
            const beneficiary_list = await querySnapshot.docs.map(async (doc) => {
                const data = doc.data();
                const beneficiaryDoc = await data.beneficiaryRef.get()
                console.log(beneficiaryDoc.data())
                return {
                    ...beneficiaryDoc.data(),
                    id: data.beneficiaryRef.id
                }
            })
            return Promise.all(beneficiary_list)
        } catch (e) {
            console.error("Error fetching beneficiaries by clinic ID: ", e);
            throw e;
        }
    };
}
