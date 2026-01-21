// enum to take only fixed student status value
enum studentStatus {
    Active = "ACTIVE",
    Inactive = "INACTIVE"
}

// interface for Student
interface Student {
    readonly id: number,
    name: string,
    age: number,
    course: string,
    status: studentStatus
}

// student list array
let StudentList: Student[] = []

// Add new student
function addStudent(id: number, name: string, age: number, course: string) {
    // object
    let newStudent : Student = {
        id: id,
        name: name,
        age: age,
        course: course,
        status: studentStatus.Active
    }
    StudentList.push(newStudent);
    console.log("New Student Added.");
    
}

// function to list all students
function listStudents(): void {
    console.log("Student List:");

    StudentList.forEach(student => {
        console.log(`Student Id: ${student.id}, Student Name: ${student.name}, Student Age: ${student.age}, Student Course: ${student.course}, Student Status: ${student.status}`);
        
    });
}

// update student status without findStudentById function
function updateStudentStatus(id: number, status: studentStatus): void {
    let student = StudentList.find(student=> student.id === id)
    if(!student){
        console.log(`Student with Id: ${id} not Found`);
        return;
    }

    console.log("Updating Student Status: (Without Helper function)");
    student.status = status;
    console.log(`Student Status of Id: ${id} updated to Status: ${status}`);
    listStudents()
}

// fetch student id (used for update student status later)
// function findStudentById(id: number): Student | undefined {
//     return StudentList.find(student => student.id === id);
// }

// function to update student status
// function updateStudentStatus(id: number, status: studentStatus): void {
//     let student = findStudentById(id);
//     if(!student){
//         console.log(`Student with Id: ${id} not Found`);
//         return;
//     }

//     console.log("Updating Student Status: (With Helper function)");
//     student.status = status;
//     console.log(`Student Status of Id: ${id} updated to Status: ${status}`);
// }

// usage of this mini project
addStudent(1,"Stud1",23,"MCA")
addStudent(2,"Stud2",22,"MCA")
addStudent(3,"Stud3",20,"BCA")

listStudents()

updateStudentStatus(2, studentStatus.Inactive)