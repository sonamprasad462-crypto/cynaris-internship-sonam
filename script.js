// ======================================
// Task 1: Refactor ES5 to ES6+
// ======================================

// ES5
var oldName = "Sonam";
var oldAge = 21;

function greetOld(name, age) {
  return "Hello " + name + ", your age is " + age;
}

console.log("ES5:", greetOld(oldName, oldAge));

// ES6+
const name = "Sonam";
const age = 21;

const greet = (name, age) => {
  return `Hello ${name}, your age is ${age}`;
};

console.log("ES6:", greet(name, age));

// ======================================
// Task 2: Filter, Map and Reduce
// ======================================

const students = [
  { name: "Sonam", marks: 85 },
  { name: "Rahul", marks: 65 },
  { name: "Priya", marks: 92 },
  { name: "Aman", marks: 45 },
  { name: "Riya", marks: 78 },
];

// filter(): Students scoring above 70
const passedStudents = students.filter((student) => student.marks > 70);

console.log("Passed Students:", passedStudents);

// map(): Extract student names
const studentNames = students.map((student) => student.name);

console.log("Student Names:", studentNames);

// reduce(): Calculate total marks
const totalMarks = students.reduce(
  (total, student) => total + student.marks,
  0,
);

console.log("Total Marks:", totalMarks);

// ======================================
// Task 3: Object and Array Destructuring
// ======================================

// Object destructuring
const student = {
  name: "Sonam",
  age: 21,
  course: "BCA",
  college: "NMKRV College",
};

const { name: studentName, age: studentAge, course, college } = student;

console.log("Student Name:", studentName);
console.log("Age:", studentAge);
console.log("Course:", course);
console.log("College:", college);

// Array destructuring
const skills = ["HTML", "CSS", "JavaScript", "Python"];

const [first, second, third, fourth] = skills;

console.log("First Skill:", first);
console.log("Second Skill:", second);
console.log("Third Skill:", third);
console.log("Fourth Skill:", fourth);

// ======================================
// Task 4: Interactive Component
// Using Event Listeners
// ======================================

const showBtn = document.getElementById("showBtn");
const result = document.getElementById("result");

if (showBtn && result) {
  showBtn.addEventListener("click", () => {
    result.textContent = `Total Marks: ${totalMarks} | Students above 70: ${passedStudents.length}`;

    result.style.color = "green";
  });
}
