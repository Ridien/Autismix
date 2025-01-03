import { db } from '../utils/db'
import { Company } from './company.model';


export class School extends Company {
    companyRef: string;

    constructor(id: string, nome: string, cnpj: string, endereco: { cep: string; logradouro: string; numero: string; complemento: string; bairro: string; localidade: string; uf: string }, telefone: string, email: string, responsavel: string, created_at: Date, updated_at: Date, companyRef: string = "") {
        super(id, nome, cnpj, endereco, telefone, email, responsavel, created_at, updated_at);
        this.companyRef = companyRef;
    }

    static createSchool = async (school: { nome: string; cnpj: string; endereco: { cep: string; logradouro: string; numero: string; complemento: string; bairro: string; localidade: string; uf: string }; telefone: string; email: string; responsavel: string; }) => {
        try {
            const companyDocument = {
                nome: school.nome,
                cnpj: school.cnpj,
                endereco: school.endereco,
                telefone: school.telefone,
                email: school.email,
                responsavel: school.responsavel,
                created_at: new Date(),
                updated_at: new Date()
            }
            const company = await Company.createCompany(companyDocument);
            await db.collection('schools').doc(company.id).set({
                companyRef: company.id
            })
            const schoolDocument = new School(company.id, companyDocument.nome, companyDocument.cnpj, companyDocument.endereco, companyDocument.telefone, companyDocument.email, companyDocument.responsavel, company.created_at, company.updated_at, company.id);
            return schoolDocument;

        } catch (e) {
            console.error("Error adding document: ", e);
            throw e;
        }
    }

    static getAllSchools = async () => {
        try {
            const querySnapshot = await db.collection('schools').get()
            const schools = querySnapshot.docs.map(async (doc: any) => {
                const company = await Company.getCompanyById(doc.data().companyRef)
                return {
                    id: doc.id,
                    ...company
                }
            })
            return Promise.all(schools)
        } catch (e) {
            console.error("Error fetching schools: ", e);
            throw e;
        }
    };
    static getSchoolById = async (id: string) => {
        try {
            const docRef = await db.collection('schools').doc(id).get();
            if (!docRef.exists) {
                return null;
            }
            const schoolData = docRef.data();
            const company = await Company.getCompanyById(schoolData?.companyRef)
            if (company) {
                const school = new School(company.id, company.nome, company.cnpj, company.endereco, company.telefone, company.email, company.responsavel, company.created_at, company.updated_at, company.id);
                return school;
            }
        } catch (e) {
            console.error("Error fetching school: ", e);
            throw e;
        }
    };
    static updateSchool = async (id: string, nome: string, cnpj: string, endereco: {cep: string; logradouro: string; numero: string; complemento: string; bairro: string; localidade: string; uf: string}, telefone: string, email: string, responsavel: string) => {
        try {
            await Company.updateCompany(id, nome, cnpj, endereco, telefone, email, responsavel)
            return new School(id, nome, cnpj, endereco, telefone, email, responsavel, new Date(), new Date(), id)
        } catch (e) {
            console.error("Error updating school: ", e);
            throw e;
        }
    };
    static deleteSchool = async (id: string) => {
        try {
            await db.collection('schools').doc(id).delete()
            await Company.deleteCompany(id)
            return true
        } catch (e) {
            console.error("Error deleting school: ", e);
            throw e;
        }
    };
}