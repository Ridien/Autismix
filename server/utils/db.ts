import { initializeApp, applicationDefault, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const key = JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS)

const app = initializeApp({
    credential: cert(key),
});


export const db = getFirestore(app);



