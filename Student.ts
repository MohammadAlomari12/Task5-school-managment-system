import type { PersonData } from "./Person";
import { SchoolMember } from "./SchoolMember";

export interface StudentData extends PersonData {
    grades: number[];
    courseIds: number[];
}

export class Student extends SchoolMember implements StudentData {
    private gradesList: number[];
    private courseIdList: number[];

    constructor(id: number, name: string, age: number, grades: number[], courseIds: number[]) {
        super(id, name, age);
        this.gradesList = [];
        this.courseIdList = [...courseIds];
        this.grades = [...grades];
    }

    get grades() {
        return [...this.gradesList];
    }

    set grades(grades: number[]) {
        for (const grade of grades) {
            if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
                throw new Error("Grades must be between 0 and 100.");
            }
        }
        this.gradesList = [...grades];
    }

    get courseIds() {
        return [...this.courseIdList];
    }

    set courseIds(courseIds: number[]) {
        this.courseIdList = [...courseIds];
    }

    getAverageGrade() {
        if (this.gradesList.length === 0) {
            return 0;
        }
        let total = 0;
        for (const grade of this.gradesList) {
            total += grade;
        }
        return total / this.gradesList.length;
    }

    displayInfo() {
        return `${super.displayInfo()}, Grades: ${this.gradesList.join(", ")}, Course IDs: ${this.courseIdList.join(", ")}`;
    }
}
