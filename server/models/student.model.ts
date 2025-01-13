import { db } from "../utils/db";
import { Person } from "./person.model";
import { Teacher } from "./teacher.model";


export class Student extends Person{
    school_id: string;
    student_id: string;
    student_created_at: Date;
    student_updated_at: Date;
    diagnostic: string;
    student_description: string;
    school_grade: string;
    teachers: Teacher[];

    constructor(nome_completo: string, data_nascimento: Date, contato: string, created_at: Date = new Date(), updated_at: Date = new Date(), user_id: string | null = null, person_id: string = "", cpf: string = "", school_id: string = "", student_id: string = "", student_created_at: Date = new Date(), student_updated_at: Date = new Date(), diagnostic: string = "", student_description: string = "", school_grade: string = "", teachers: Teacher[] = []) {
        super(nome_completo, data_nascimento, contato, created_at, updated_at, user_id, person_id, cpf);
        this.school_id = school_id;
        this.student_id = student_id;
        this.student_created_at = student_created_at;
        this.student_updated_at = student_updated_at;
        this.diagnostic = diagnostic;
        this.student_description = student_description;
        this.school_grade = school_grade;
        this.teachers = teachers;
    }
    static createStudent = async (student: {
        nome_completo: string;
        cpf: string;
        data_nascimento: Date;
        contato: string;
        created_at: Date;
        updated_at: Date;
        user_id: string | null;
        school_id: string;
        diagnostic: string;
        student_description: string;
        school_grade: string;
        teachers: [];
    }) => {
        try {
            const { teachers, ...studentData } = student;
            const person = await Person.createPerson({
                nome_completo: studentData.nome_completo,
                data_nascimento: studentData.data_nascimento,
                contato: studentData.contato,
                created_at: new Date(),
                updated_at: new Date(),
                user_id: studentData.user_id,
                cpf: studentData.cpf || ""
            });
            const batch = db.batch();
            const docRef = await db.collection("students").add({
                diagnostic: studentData.diagnostic,
                student_description: studentData.student_description,
                school_grade: studentData.school_grade,
                school_id: studentData.school_id,
                created_at: new Date(),
                updated_at: new Date(),
                person_id: person.id
            });
            const newStudent = new Student(
                studentData.nome_completo,
                studentData.data_nascimento,
                studentData.contato,
                studentData.created_at,
                studentData.updated_at,
                studentData.user_id,
                person.id,
                studentData.cpf,
                studentData.school_id,
                person.id,
                new Date(),
                new Date(),
                studentData.diagnostic,
                studentData.student_description,
                studentData.school_grade,
                teachers
            );
            if (teachers && teachers.length > 0) {
                await this.addTeachers(docRef.id, teachers);
            }
            await batch.commit();
            return newStudent;

        } catch (e) {
            console.error("Error adding document: ", e);
            throw e;
        }
    };

    static addTeachers = async (studentId: string, teachers: []) => {
        try {
            const batch = db.batch();
            console.log(teachers)
            teachers.forEach((teacher) => {
                Student.linkTeacherToStudent(teacher, studentId)
                Teacher.linkStudentToTeacher(teacher, studentId);
            });
            await batch.commit();
            return true;
        } catch (e) {
            console.error("Error adding teachers: ", e);
            throw e;
        }
    };

    static getStudentsFromSchool = async (schoolId: string) => {
        try {
            const querySnapshot = await db.collection("students").where("school_id", "==", schoolId).get();
            const students = await Promise.all(querySnapshot.docs.map(async (doc) => {
                const person = await Person.getPersonById(doc.data().person_id);
                console.log(person)
                const teachers = await this.getTeachers(doc.id);
                return {
                    id: doc.id,
                    ...doc.data(),
                    person: person,
                    teachers: teachers
                };
            }));
            
            return students;
        } catch (e) {
            console.error("Error fetching students: ", e);
            throw e;
        }
    };

    static getStudentById = async (id: string) => {
        try {
            const docRef = await db.collection("students").doc(id).get();
            if (!docRef.exists) {
                return null;
            }
            const person = await Person.getPersonById(docRef?.data()?.person_id);

            const studentData = docRef.data();
            if(!studentData) {
                return null;
            }
            studentData.person = person;
            if (studentData) {
                const teachers = await this.getTeachers(id);
                const student = new Student(
                    studentData.person.nome_completo,
                    studentData.person.data_nascimento,
                    studentData.person.contato,
                    studentData.created_at,
                    studentData.updated_at,
                    studentData.person.user_id,
                    studentData.person_id,
                    studentData.person.cpf,
                    studentData.school_id,
                    studentData.person_id,
                    studentData.created_at,
                    studentData.updated_at,
                    studentData.diagnostic,
                    studentData.student_description,
                    studentData.school_grade,
                    teachers
                );
                return { ...student, teachers: teachers };
            }
            return null;
        } catch (e) {
            console.error("Error fetching student: ", e);
            throw e;
        }
    };

    static getTeachers = async (studentId: string): Promise<Teacher[]> => {
        try {
            const studentRef = db.collection("students").doc(studentId);
            const teachersRef = studentRef.collection("teachers");
            const querySnapshot = await teachersRef.get();
            const teachers: Teacher[] = [];
            querySnapshot.forEach(async (doc) => {
                const teacherRef = doc.data().teacherRef;
                const teacherDoc = await teacherRef.get();
                teachers.push({
                    id: teacherDoc.id,
                    ...teacherDoc.data()
                } as Teacher);
            });
            return teachers;
        } catch (e) {
            console.error("Error fetching teachers: ", e);
            throw e;
        }
    };

    static linkTeacherToStudent = async (teacherId: string, studentId: string) => {
        try {
            console.log(teacherId, studentId)
            const teacherRef = db.collection("teachers").doc(teacherId);
            const studentRef = db.collection("students").doc(studentId);
            const teacherStudentRef = studentRef.collection("teachers").doc(teacherId);
            await teacherStudentRef.set({ teacherRef: teacherRef });
            return db.collection("students").doc(studentId).collection("teachers").doc(teacherId).get();
        } catch (e) {
            console.error("Error linking teacher to student: ", e);
            throw e;
        }
    }

}