// QUESTION 1
// Create an array called 'students' with at least 5 student objects. Each student should

let student = [
  {id:1, name: "Cathy Akeem", age: 25, grades:[85,92,78]},
  {id:2, name: "Loveday Efe", age: 30, grades:[90,85,95]},
  {id:3, name: "Bobo Yau", age: 24, grades:[76,82,89]},
  {id:4, name: "Paul Job", age: 27, grades:[83,91,87]},
  {id:5, name: "Prince Mike", age: 21, grades:[94,78,85]},
];
console.log(student)


// Question 2
// Calculating Averages 

function calculateAverage(grades){
  if(grades.length ===0){
    return 0.00
  };
}
const sum = grades.reduce((acc, curr) => acc + curr, 0);
const avg = sum/grades.length;
returnparseFloat(avg.toFixed(2)); //rounding up to 2 decimal places

// using MAP
const studentsWithAverage = student.map(student =>{
  return{
    student, average:
    calculateAverage(student.grades)
  }
});
console.log(studentsWithAverage);

// Question 3
function getPassingStudents(student){
  return student.filter(student =>student.average >= 60);

}
const passing = getPassingStudents(studentsWithAverage);
console.log(passing)

// question 4
function calculateClassAverage(student){
  // using reduce to sum students average
  const totalAverage = student.reduce((sum,student) => sum + student.average, 0); 
  const classAvg = totalAverage / student.length
  
  return Math.round(classAvg + 100) / 100

}
console.log(classAvg);


// question 5 
// finding by 
 function findStudentById (student,id) {
  return student.find(student => student.id ===id) || null
 }
 console.log(student,id);

