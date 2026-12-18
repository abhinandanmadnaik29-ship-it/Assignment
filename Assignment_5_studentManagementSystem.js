
const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];

console.log("1. All Student Records");
console.log(students);


console.log("2. Student Name, Email and Course");

const studentDetails = students.map((s) => {
    return {
        name: s.name,
        email: s.email,
        course: s.course
    };
});

console.log(studentDetails);


console.log("3. MERN Stack Students");

const mernStudents = students.filter((s) => {
    return s.course === "MERN Stack";
});

console.log(mernStudents);


console.log("4. Students Scored More Than 75");

const highMarks = students.filter((s) => {
    return s.marks > 75;
});

console.log(highMarks);


console.log("5. Student With ID 3");

const student = students.find((s) => {
    return s.id === 3;
});

console.log(student);


console.log("6. Students Sorted By Marks");

const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
});

console.log(sortedStudents);


console.log("7. Student Names In Uppercase");

const upperNames = students.map((s) => {
    return s.name.toUpperCase();
});

console.log(upperNames);
