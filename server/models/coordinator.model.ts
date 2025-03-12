import { db } from "../utils/db";

export class Coordinator {
    coordinator_id: string;
    user_id: string;
    school_id: string;
    created_at: Date;
    updated_at: Date;
    
    constructor(coordinator_id: string, user_id: string, school_id: string, created_at: Date = new Date(), updated_at: Date = new Date()) {
        this.coordinator_id = coordinator_id;
        this.user_id = user_id;
        this.school_id = school_id;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    static getCoordinatorByUserId = async (user_id: string) => {
        try {
            const querySnapshot = await db.collection('coordinators').where('user_id', '==', user_id).get();
            if (querySnapshot.empty) {
                return null;
            }
            const coordinatorDoc = querySnapshot.docs[0];
            const coordinatorData = coordinatorDoc.data();
            const coordinator = new Coordinator(coordinatorDoc.id, coordinatorData.user_id, coordinatorData.school_id, coordinatorData.created_at, coordinatorData.updated_at);
            return coordinator;
        } catch (e) {
            console.error("Error fetching coordinator: ", e);
            throw e;
        }
    };

    static createCoordinator = async ( coordinator: {
        user_id: string,
        school_id: string,
    }) => {
        try {
            const docRef = await db.collection('coordinators').add({
                user_id: coordinator.user_id,
                school_id: coordinator.school_id,
                created_at: new Date(),
                updated_at: new Date()
            });
            const newCoordinator = new Coordinator(docRef.id, coordinator.user_id, coordinator.school_id, new Date(), new Date());
            return newCoordinator;
        } catch (e) {
            console.error("Error adding coordinator: ", e);
            throw e;
        }
    };

    static patchSchoolFromCoordinatorByUserId = async (user_id: string, school_id: string) => {
        try {
            const querySnapshot = await db.collection('coordinators').where('user_id', '==', user_id).get();
            if (querySnapshot.empty) {
                return null;
            }
            const coordinatorDoc = querySnapshot.docs[0];
            await coordinatorDoc.ref.update({
                school_id: school_id,
                updated_at: new Date()
            });
            const coordinatorData = coordinatorDoc.data();
            const coordinator = new Coordinator(coordinatorDoc.id, coordinatorData.user_id, school_id, coordinatorData.created_at, new Date());
            return coordinator;
        } catch (e) {
            console.error("Error updating coordinator: ", e);
            throw e;
        }
    }

    

}