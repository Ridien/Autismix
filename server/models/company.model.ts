import { db } from '../utils/db'


export class Company {
    nome: string;
    cnpj: string;
    endereco: {
        cep: string;
        logradouro: string;
        numero: string,
        complemento: string;
        bairro: string;
        localidade: string;
        uf: string;
    };
    telefone: string;
    email: string;
    responsavel: string;
    created_at: Date;
    updated_at: Date;
    id: string;

    constructor(id: string, nome: string, cnpj: string, endereco: { cep: string, logradouro: string, numero: string, complemento: string, bairro: string, localidade: string, uf: string }, telefone: string, email: string, responsavel: string, created_at: Date = new Date(), updated_at: Date = new Date) {
        this.id = id
        this.nome = nome;
        this.cnpj = cnpj;
        this.endereco = endereco;
        this.telefone = telefone;
        this.email = email;
        this.responsavel = responsavel;
        this.created_at = created_at
        this.updated_at = updated_at;
    }

    static createCompany = async (company: { nome: string; cnpj: string; endereco: {cep: string; logradouro: string; numero: string; complemento: string; bairro: string; localidade: string; uf: string }; telefone: string; email: string; responsavel: string; created_at: Date; updated_at: Date }) => {
        try {
            const companyDocument = {
                nome: company.nome,
                cnpj: company.cnpj,
                endereco: company.endereco,
                telefone: company.telefone,
                email: company.email,
                responsavel: company.responsavel,
                created_at: company.created_at,
                updated_at: company.updated_at
            }
            const docRef = await db.collection('companies').add(companyDocument);
            return new Company(docRef.id, companyDocument.nome, companyDocument.cnpj, companyDocument.endereco, companyDocument.telefone, companyDocument.email, companyDocument.responsavel, company.created_at, company.updated_at);
        } catch (e) {
            console.error("Error adding document: ", e);
            throw e;
        }
    };

    static getAllCompanies = async () => {
        try {
            const querySnapshot = await db.collection('companies').get()
            const companies = querySnapshot.docs.map((doc: any) => ({
                id: doc.id,
                ...doc.data(),
            }));
            return companies;
        } catch (e) {
            console.error("Error fetching companies: ", e);
            throw e;
        }
    };
    static getCompanyById = async (id: string) => {
        try {
            const docRef = await db.collection('companies').doc(id).get();
            if (!docRef.exists) {
                return null;
            }
            const companyData = docRef.data();
            if (companyData) {
                const company = new Company(docRef.id, companyData.nome, companyData.cnpj, companyData.endereco, companyData.telefone, companyData.email, companyData.responsavel, companyData.created_at, companyData.updated_at);
                return company;
            }
        } catch (e) {
            console.error("Error fetching company: ", e);
            throw e;
        }
    };
    static updateCompany = async (id: string, nome: string, cnpj: string, endereco: {cep: string; logradouro: string; numero: string; complemento: string; bairro: string; localidade: string; uf: string}, telefone: string, email: string, responsavel: string) => {
        try {
            await db.collection('companies').doc(id).update({
                nome: nome,
                cnpj: cnpj,
                endereco: endereco,
                telefone: telefone,
                email: email,
                responsavel: responsavel,
                updated_at: new Date()
            })
            return new Company(id, nome, cnpj, endereco, telefone, email, responsavel)
        } catch (e) {
            console.error("Error updating company: ", e);
            throw e;
        }
    };
    static deleteCompany = async (id: string) => {
        try {
            await db.collection('companies').doc(id).delete()
            return true
        } catch (e) {
            console.error("Error deleting company: ", e);
            throw e;
        }
    };

}