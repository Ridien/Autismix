import { db } from "../utils/db";


export class Person {  
    nome_completo: string;
    cpf: string;
    data_nascimento: Date;
    contato: string;
    created_at: Date;
    updated_at: Date;
    user_id: string | null;
    id: string;

    constructor(nome_completo: string, data_nascimento: Date, contato: string, created_at: Date = new Date(), updated_at: Date = new Date(), user_id: string | null = null, id: string = "", cpf: string = "") {
        this.nome_completo = nome_completo;
        this.data_nascimento = data_nascimento;
        this.contato = contato;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.user_id = user_id;
		this.id = id;
        this.cpf = cpf;
    }

    static createPerson = async (person: { nome_completo: string; data_nascimento: Date; contato: string; created_at: Date; updated_at: Date; user_id: string | null, cpf: string }) => {
        try {
            const personDocument = {
                nome_completo: person.nome_completo,
                data_nascimento: person.data_nascimento,
                contato: person.contato,
                created_at: person.created_at,
                updated_at: person.updated_at,
                user_id: person.user_id || null,
                cpf: person.cpf
            }
            const docRef = await db.collection('persons').add(personDocument);
            return new Person(personDocument.nome_completo, personDocument.data_nascimento, personDocument.contato, personDocument.created_at, personDocument.updated_at, personDocument.user_id, docRef.id, personDocument.cpf);
        } catch (e) {
            console.error("Error adding document: ", e);
            throw e;
        }
    };

    static getAllPersons = async () => {
        try {
            const querySnapshot = await db.collection('persons').get()
            const persons = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            return persons;
        } catch (e) {
            console.error("Error fetching persons: ", e);
            throw e;
        }
    };

    static getPersonById = async (id: string) => {
        try {
            console.log(id)
            const docRef = await db.collection('persons').doc(id).get();
            if (!docRef.exists) {
                return null;
            }
            const personData = docRef.data();
            if (personData) {
                const person = new Person(personData.nome_completo, personData.data_nascimento, personData.contato, personData.created_at, personData.updated_at, personData.user_id, docRef.id, personData.cpf);
                return person;
            }
            return null;

        } catch (e) {
            console.error("Error fetching person: ", e);
            throw e;
        }
    };

}
    