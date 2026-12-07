import type { Course } from "./Course";
import { SchoolMember } from "./SchoolMember";
import { Student } from "./Student";
import { Teacher } from "./Teacher";

export class School {
    private readonly schoolName: string;
    private readonly members: SchoolMember[];
    private readonly students: Student[];
    private readonly teachers: Teacher[];
    private readonly courses: Course[];

    private constructor(name: string) {
        if (!name.trim()) {
            throw new Error("School name cannot be empty.");
        }
        this.schoolName = name;
        this.members = [];
        this.students = [];
        this.teachers = [];
        this.courses = [];
    }

    addMember(member: SchoolMember) {
        for (const existingMember of this.members) {
            if (existingMember.id === member.id) {
                throw new Error(`Member with ID ${member.id} already exists.`);
            }
        }
        this.members.push(member);
    }

    addStudent(student: Student) {
        this.addMember(student);
        this.students.push(student);
    }

    addTeacher(...teachers: Teacher[]) {
        for (const teacher of teachers) {
            this.addMember(teacher);
            this.teachers.push(teacher);
        }
    }

    addCourse(...courses: Course[]) {
        this.courses.push(...courses);
    }

    getStudents() {
        return [...this.students];
    }

    getTeachers() {
        return [...this.teachers];
    }

    getCourses() {
        return [...this.courses];
    }

    getMembers() {
        return [...this.members];
    }

    getName() {
        return this.schoolName;
    }

    private getItemById<T extends { id: number }>(items: T[], id: number) {
        for (const item of items) {
            if (item.id === id) {
                return item;
            }
        }
        return undefined;
    }

    findStudent(id: number) {
        
        return this.getItemById(this.students, id);
    }

    removeStudent(id: number) {
        for (let index = 0; index < this.students.length; index += 1) {
            if (this.students[index].id === id) {
                const [student] = this.students.splice(index, 1);
                this.members.splice(this.members.indexOf(student), 1);
                return;
            }
        }
        throw new Error(`Student with ID ${id} not found.`);
    }

    updateStudentGrades(id: number, grades: number[]) {
        const student = this.findStudent(id);
        if (!student) {
            throw new Error(`Student with ID ${id} not found.`);
        }
        student.grades = grades;
    }

    calculateAverageGrade(student: Student) {
        return student.getAverageGrade();
    }

    displayStudents(students: Student[] = this.students) {
        for (const student of students) {
            const average = this.calculateAverageGrade(student);
            const status = average >= 50 ? "Passed" : "Failed";
            console.log(
                `Student: ${student.name}, Age: ${student.age}, Grades: ${student.grades.join(", ")}, Average: ${average.toFixed(2)}, Status: ${status}`
            );
        }
    }

    getTopStudent() {
        let topStudent: Student | undefined;
        for (const student of this.students) {
            if (!topStudent || this.calculateAverageGrade(student) > this.calculateAverageGrade(topStudent)) {
                topStudent = student;
            }
        }
        return topStudent;
    }

    getPassedStudents() {
        const passedStudents: Student[] = [];
        for (const student of this.students) {
            if (this.calculateAverageGrade(student) >= 50) {
                passedStudents.push(student);
            }
        }
        return passedStudents;
    }

    getFailedStudents() {
        const failedStudents: Student[] = [];
        for (const student of this.students) {
            if (this.calculateAverageGrade(student) < 50) {
                failedStudents.push(student);
            }
        }
        return failedStudents;
    }

    displayPassedStudents() {
        console.log("Passed Students:");
        this.displayStudents(this.getPassedStudents());
    }

    displayFailedStudents() {
        console.log("Failed Students:");
        this.displayStudents(this.getFailedStudents());
    }

    private delay(milliseconds: number) {
        return new Promise<void>(function (resolve) {
            setTimeout(resolve, milliseconds);
        });
    }

    async fetchStudents() {
        await this.delay(2000);
        return this.getStudents();
    }

    async fetchStudentById(id: number) {
        await this.delay(2000);
        const student = this.findStudent(id);
        if (!student) {
            throw new Error(`Student with ID ${id} not found.`);
        }
        return student;
    }

    async addStudentAsync(student: Student) {
        await this.delay(2000);
        this.addStudent(student);
        return `Student ${student.name} added successfully.`;
    }

    async getStudentAverage(id: number) {
        const student = await this.fetchStudentById(id);
        return this.calculateAverageGrade(student);
    }
    static createSchool(name: string) {
    return new School(name);
}

}



