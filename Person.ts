export interface PersonData {
    id: number;
    name: string;
    age: number;
}

export class Person implements PersonData {
    private personId: number;
    private personName: string;
    private personAge: number;

    constructor(id: number, name: string, age: number) {
        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("ID must be a positive number.");
        }
        if (!name.trim()) {
            throw new Error("Name cannot be empty.");
        }
        if (!Number.isFinite(age) || age < 0) {
            throw new Error("Age cannot be negative.");
        }

        this.personId = id;
        this.personName = name;
        this.personAge = age;
    }

    get id() {
        return this.personId;
    }

    set id(id: number) {
        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("ID must be a positive number.");
        }
        this.personId = id;
    }

    get name() {
        return this.personName;
    }

    set name(name: string) {
        if (!name.trim()) {
            throw new Error("Name cannot be empty.");
        }
        this.personName = name;
    }

    get age() {
        return this.personAge;
    }

    set age(age: number) {
        if (!Number.isFinite(age) || age < 0) {
            throw new Error("Age cannot be negative.");
        }
        this.personAge = age;
    }
}
