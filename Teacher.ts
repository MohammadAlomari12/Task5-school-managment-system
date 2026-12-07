import { SchoolMember } from "./SchoolMember";

export class Teacher extends SchoolMember {
    private teacherSubject: string;

    constructor(
        id: number,
        name: string,
        age: number,
        subject: string
    ) {
        super(id, name, age);
        if (!subject.trim()) {
            throw new Error("Subject cannot be empty.");
        }
        this.teacherSubject = subject;
    }

    get subject() {
        return this.teacherSubject;
    }

    set subject(subject: string) {
        if (!subject.trim()) {
            throw new Error("Subject cannot be empty.");
        }
        this.teacherSubject = subject;
    }

    displayInfo() {
        return `${super.displayInfo()}, Subject: ${this.subject}`;
    }
}
