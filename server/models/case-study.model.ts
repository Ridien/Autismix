import { db } from '../utils/db'


export class CaseStudy {
    title: string;
    created_at: Date;
    updated_at: Date;
    student_id: string;
    student_data: Object;
    id: string;
    case_study_data:Object;

    constructor(id: string, title: string, created_at: Date = new Date(), updated_at: Date = new Date(), case_study_data: Object = {}, student_id: string = "", student_data: Object = {}) {
        this.id = id;
        this.title = title;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.case_study_data = case_study_data;
        this.student_data = student_data;
        this.student_id = student_id;
    }
    static createCaseStudy = async (caseStudy: { title: string; case_study_data: Object; student_id: string, student_data: Object }) => {
        try {
            const caseStudyDocument = {
                title: caseStudy.title,
                created_at: new Date(),
                updated_at: new Date(),
                case_study_data: caseStudy.case_study_data,
                student_id: caseStudy.student_id,
                student_data: caseStudy.student_data
            }
            const docRef = await db.collection('case_studies').add(caseStudyDocument);
            return new CaseStudy(docRef.id, caseStudyDocument.title, caseStudyDocument.created_at, caseStudyDocument.updated_at, caseStudyDocument.case_study_data, caseStudyDocument.student_id);
        } catch (e) {
            console.error("Error adding document: ", e);
            throw e;
        }
    };
    static updateCaseStudy = async (case_study_id: string, caseStudy: { title: string; case_study_data: Object; student_id: string, student_data: Object }) => {
        try {
            const caseStudyDocument = {
                title: caseStudy.title,
                updated_at: new Date(),
                case_study_data: caseStudy.case_study_data,
                student_id: caseStudy.student_id,
                student_data: caseStudy.student_data
            }
            const docRef = await db.collection('case_studies').doc(case_study_id).update(caseStudyDocument);
            return new CaseStudy(case_study_id, caseStudyDocument.title, new Date(), caseStudyDocument.updated_at, caseStudyDocument.case_study_data, caseStudyDocument.student_id);
        } catch (e) {
            console.error("Error updating document: ", e);
            throw e;
        }

    }

    static getCaseStudiesByStudentId = async (studentId: string) => {
        try {
            const querySnapshot = await db.collection('case_studies').where('student_id', '==', studentId).get()
            const caseStudies = querySnapshot.docs.map((doc: any) => ({
                id: doc.id,
                ...doc.data(),
            }));
            return caseStudies;
        } catch (e) {
            console.error("Error fetching case studies: ", e);
            throw e;
        }
    };
}