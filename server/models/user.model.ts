import { db } from "../utils/db";
import { Coordinator } from "./coordinator.model";
import bcrypt from 'bcrypt-nodejs'

export class User {
    email: string;
    password: string;
    is_admin: boolean;
    created_at: Date;
    updated_at: Date;
    id: string;

	

    constructor(email: string, password: string, is_admin: boolean = false, created_at: Date = new Date(), updated_at: Date = new Date(), id: string = "") {
        this.email = email;
        this.password = password;
        this.is_admin = is_admin;
        this.created_at = new Date()
        this.updated_at = new Date();
		this.id = id || ''
    }
	validatePassword = (password: String) => {
		const valid = bcrypt.compareSync(password, this.password);
		if (valid) {
			return true;
		}
		throw new Error("Invalid password");
	}

	static createUser:Function = async (user: { email: string, password: string, is_admin: boolean, created_at: Date, updated_at: Date }) => {
		try {
			const userDocument = {
				email: user.email,
				password: user.password,
				is_admin: user.is_admin,
				created_at: user.created_at,
				updated_at: user.updated_at
			}
			const docRef = await db.collection('users').add(userDocument);
			console.log(docRef)
			return new User(userDocument.email, userDocument.password, userDocument.is_admin, userDocument.created_at, userDocument.updated_at, docRef.id);
		} catch (e) {
			console.error("Error adding document: ", e);
			throw e;
		}
	};

	static findUserByEmail = async (email: string) => {
		try {
			const usersRef = db.collection('users');
			const q = usersRef.where('email', '==', email);
			const querySnapshot = await q.get();
			if (querySnapshot.empty) {
				return null;
			}
			const userDoc = querySnapshot.docs[0];
			const userData = userDoc.data();
			const user = new User(userData.email, userData.password, userData.is_admin, userData.created_at, userData.updated_at, userDoc.id);
			return user;
		}
		catch (e) {
			console.error("Error fetching users: ", e);
			throw e;
		}
	}

	static getAllUsers = async () => {
		try {
			const querySnapshot = await db.collection('users').get();
			const users: any[] = [];
			for(const doc of querySnapshot.docs) {
				const isCoordinator = await Coordinator.getCoordinatorByUserId(doc.id)
				console.log(isCoordinator)
				users.push({
					id: doc.id,
					is_coordinator: isCoordinator || false,
					...doc.data()
				})
			}
			return users
		} catch (error) {
			console.error("Error fetching users: ", error);
			throw error;
		}
	}

	static setUserIsAdmin = async (id: string, is_admin: boolean) => {
		try {
			const userRef = db.collection('users').doc(id);
			await userRef.update({
				is_admin: is_admin,
				updated_at: new Date()
			});
			const userDoc = await userRef.get();
			const userData = userDoc.data();
			const user = new User(userData!.email, userData!.password, userData!.is_admin, userData!.created_at, userData!.updated_at, userDoc.id);
			return user;
		} catch (e) {
			console.error("Error updating user: ", e);
			throw e;
		}
	}
}
		
export const generateHash = (password: String) => {
	return bcrypt.hashSync(password, bcrypt.genSaltSync(8));
}
// export const findAllUsers = async () => {
// 	try {
// 		const querySnapshot = await getDocs(collection(db, "users"));
// 		const users = querySnapshot.docs.map((doc) => ({
// 			id: doc.id,
// 			...doc.data(),
// 		}));
// 		return users;
// 	} catch (e) {
// 		console.error("Error fetching users: ", e);
// 		throw e;
// 	}
// };




