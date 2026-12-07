import { Student } from "./Student";
import { Teacher } from "./Teacher";
import {School} from "./School";

function getErrorMessage(error: unknown) {
    if (error instanceof Error) {
        return error.message;
    }
    return String(error);
}

async function main() {
    try {
        const school = School.createSchool("pioneer international school");
        const firstStudents: Student[] = [
            new Student(1, "Ahmad", 20, [85, 90, 75], [1, 2]),
            new Student(2, "Sara", 19, [95, 95, 95], [1, 3]),
            new Student(3, "Omar", 21, [45, 50, 40], [2]),
            new Student(4, "Lina", 18, [70, 80, 75], [1, 3]),
            new Student(5, "Khalid", 22, [30, 40, 35], [2, 3])
        ];

        for (const student of firstStudents) {
            school.addStudent(student);
        }

        school.addTeacher(
            new Teacher(101, "Maya", 35, "Mathematics"),
            new Teacher(102, "deab", 42, "Science")
        );

        school.addCourse(
            { id: 1, name: "Algebra", teacherId: 101, studentIds: [1, 2, 4] },
            { id: 2, name: "Physics", teacherId: 102, studentIds: [1, 3, 5] },
            { id: 3, name: "Biology", teacherId: 102, studentIds: [2, 4, 5] }
        );

        console.log("===== SCHOOL MANAGEMENT SYSTEM =====");
        console.log("Fetching students from server...");
        const loadedStudents = await school.fetchStudents();
        console.log("Students loaded successfully!");
        console.log("1. Add Student");
        console.log("2. Remove Student");
        console.log("3. Search Student");
        console.log("4. Display All Students");
        console.log("5. Update Student Grades");
        console.log("6. Display Top Student");
        console.log("7. Display Passed Students");
        console.log("8. Display Failed Students");
        console.log("9. Get Student Average");

        school.displayStudents(loadedStudents);

        console.log("Fetching student...");
        const ahmad = await school.fetchStudentById(1);
        console.log("Student found successfully!");

        console.log(`Student: ${ahmad.name}`);
        console.log(`Age: ${ahmad.age}`);
        console.log(`Grades: ${ahmad.grades.join(", ")}`);
        console.log(`Average: ${school.calculateAverageGrade(ahmad).toFixed(2)}`);
        console.log(`Status: ${school.calculateAverageGrade(ahmad) >= 50 ? "Passed" : "Failed"}`);

        const topStudent = school.getTopStudent();
        if (topStudent) {
            console.log(`Top Student: ${topStudent.name}`);
            console.log(`Average Grade: ${school.calculateAverageGrade(topStudent).toFixed(0)}`);
        }

        school.displayPassedStudents();
        school.displayFailedStudents();

        const average = await school.getStudentAverage(1);
        console.log(`Ahmad's average: ${average.toFixed(2)}`);

        school.updateStudentGrades(4, [75, 80, 85]);
        console.log("Lina's grades updated.");

        const newStudent = new Student(6, "Yasmin", 20, [80, 85, 90], [1, 3]);
        console.log(await school.addStudentAsync(newStudent));

        await school.addStudentAsync(newStudent);

        await school.fetchStudentById(10);
    } catch (error) {
        console.error(`Application failed: ${getErrorMessage(error)}`);
    }
}

main();
