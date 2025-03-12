import { id } from "vuetify/locale";
import { db } from "../utils/db";
import { Person } from "./person.model";
import { Student } from "./student.model";




export class Teacher extends Person {
    school_id: string;
    teacher_id: string;
    students:  Student[];
    teacher_created_at: Date;
    teacher_updated_at: Date;

    constructor(nome_completo: string, data_nascimento: Date, contato: string, created_at: Date = new Date(), updated_at: Date = new Date(), user_id: string | null = null, person_id: string = "", cpf: string = "", school_id: string = "", teacher_id: string = "", teacher_created_at: Date = new Date(), teacher_updated_at: Date = new Date(), students: Student[] = []) {
        super(nome_completo, data_nascimento, contato, created_at, updated_at, user_id, person_id, cpf);
        this.students = students;
        this.school_id = school_id;
        this.teacher_id = teacher_id;
        this.teacher_created_at = teacher_created_at;
        this.teacher_updated_at = teacher_updated_at;
    }

    static createTeacher = async (teacher: {
        nome_completo: string;
        cpf: string;
        data_nascimento: Date;
        contato: string;
        created_at: Date;
        updated_at: Date;
        user_id: string | null;
        school_id: string;
        students: Student[];
    }) => {
        try {
            const teacherData = teacher;
            const person = await Person.createPerson({
                nome_completo: teacherData.nome_completo,
                data_nascimento: teacherData.data_nascimento,
                contato: teacherData.contato,
                created_at: new Date(),
                updated_at: new Date(),
                user_id: teacherData.user_id,
                cpf: teacherData.cpf || ""
            });
            const docRef = await db.collection("teachers").add({
                school_id: teacherData.school_id,
                created_at: new Date(),
                updated_at: new Date(),
                person_id: person.id
            });
            const newTeacher = new Teacher(
                teacherData.nome_completo,
                teacherData.data_nascimento,
                teacherData.contato,
                teacherData.created_at,
                teacherData.updated_at,
                teacherData.user_id,
                person.id,
                teacherData.cpf,
                teacherData.school_id,
                docRef.id,
                new Date(),
                new Date(),
                []
            );
            return newTeacher;

        } catch (e) {
            console.error("Error adding document: ", e);
            throw e;
        }
    };

    static getTeachersBySchoolId = async (schoolId: string) => {
        try {
            const querySnapshot = await db.collection("teachers").where("school_id", "==", schoolId).get();
            const teachers = await Promise.all(querySnapshot.docs.map(async (doc) => {
                const person = await Person.getPersonById(doc.data().person_id);
                const students = await this.getStudents(doc.id);
                return {
                    id: doc.id,
                    ...doc.data(),
                    person: person,
                    students: students
                };
            }));

            return teachers;
        } catch (e) {
            console.error("Error fetching teachers: ", e);
            throw e;
        }
    };

    static getStudents = async (teacherId: string): Promise<Student[]> => {
        try {
            const teacherRef = db.collection("teachers").doc(teacherId);
            const studentsRef = teacherRef.collection("students");
            const querySnapshot = await studentsRef.get();
            const students: Student[] = [];
            querySnapshot.forEach(async (doc) => {
                const studentRef = doc.data().studentRef;
                const studentDoc = await studentRef.get();
                students.push({
                    id: studentDoc.id,
                    ...studentDoc.data()
                } as Student);
            });
            return students;
        } catch (e) {
            console.error("Error fetching students: ", e);
            throw e;
        }

    }

    static linkStudentToTeacher = async (studentId: string, teacherId: string, teacher_type: string) => {
        try {
            const studentRef = db.collection("students").doc(studentId);
            const teacherRef = db.collection("teachers").doc(teacherId);
            const studentTeacherRef = teacherRef.collection("students").doc(studentId);
            await studentTeacherRef.set({ studentRef: studentRef, teacher_type: teacher_type });
            return db.collection("teachers").doc(teacherId).collection("students").doc(studentId).get();
        } catch (e) {
            console.error("Error linking student to teacher: ", e);
            throw e;
        }
    }

}