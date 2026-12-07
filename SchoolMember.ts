import { Person } from "./Person";

export class SchoolMember extends Person {
    displayInfo() {
        return `ID: ${this.id}, Name: ${this.name}, Age: ${this.age}`;
    }
}
