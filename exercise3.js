//ex3a
//4
let classRoster = ["Alice", "Tom", "Charlie", "Diana", "Evan"];
console.log(classRoster);
//5
console.log(classRoster.toString());
//6
console.log(classRoster);
//7
classRoster.push("Fiona", "Nancy");

//8
classRoster.shift();
//9
console.log(classRoster);
//10
console.log(classRoster.length);

//ex3b
//1
let classInfo ={
  
    className: "ENSF381: Full-Stack Web Development",
    instructor: "Dr. Smith",
    students: classRoster,
    details: {
        semester: "Winter",
        year:2025
    }
  }
  //2
  classInfo.schedule = ["Monday", "Wednesday", "Friday"];
  console.log(classInfo);
  //3
classInfo.instructor = "Dr. Abdellatif";
//4
console.log(classInfo.className);
console.log(classInfo.instructor);
console.log(classInfo.students);
//5
console.log(classInfo.details.semester);
//6
console.log(classInfo);
//7
let className = classInfo.className;
let students = classInfo.students;
console.log(className);
console.log(students);
//8
let semester = classInfo.details.semester;
let year = classInfo.details.year;
console.log(semester);
console.log(year);
//9
let student1 = classInfo.students[0];
let student2 = classInfo.students[1];
//10
let remainingStudents = classInfo.students.slice(2);
//11
console.log(student1);
console.log(student2);
console.log(remainingStudents);