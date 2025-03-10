import { db } from '../utils/db'

export class Prompt {
    prompt_id: String;
    config: String;
    prompt_type: String;
    created_at: Date;
    updated_at: Date;


    constructor(id: String, config: String, prompt_type: String, created_at: Date, updated_at: Date) {
        this.prompt_id = id;
        this.config = config;
        this.prompt_type = prompt_type;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    static getPromptByPromptType = async (prompt_type: String) => {
        try {
            const querySnapshot = await db.collection('prompts').where('prompt_type', '==', prompt_type).get()
            const prompts = querySnapshot.docs.map((doc: any) => {
                return {
                    id: doc.id,
                    ...doc.data()
                }
            })
            return prompts[0]
        } catch (e) {
            console.error("Error fetching prompts: ", e);
            throw e;
        }
    }

    static async createOrUpdatePrompt(prompt_config: Object, prompt_type: String) {
        try {
            const querySnapshot = await db.collection('prompts').where('prompt_type', '==', prompt_type).get()
            if (querySnapshot.empty) {
                const docRef = await db.collection('prompts').add({
                    config: prompt_config,
                    prompt_type: prompt_type,
                    created_at: new Date(),
                    updated_at: new Date()
                })
                return docRef.id
            } else {
                const doc = querySnapshot.docs[0]
                await db.collection('prompts').doc(doc.id).update({
                    config: prompt_config,
                    updated_at: new Date()
                })
                return doc.id
            }
        } catch (e) {
            console.error("Error creating or updating prompt: ", e);
            throw e;
        }

    }

}
