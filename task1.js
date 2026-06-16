const students = [
  { name: 'Aarav', marks: 78, passed: true, subject: 'Math' },
  { name: 'Diya', marks: 42, passed: false, subject: 'Science' },
  { name: 'Kabir', marks: 88, passed: true, subject: 'Math' },
  { name: 'Meera', marks: 65, passed: true, subject: 'English' },
  { name: 'Rohan', marks: 38, passed: false, subject: 'Science' },
  { name: 'Isha', marks: 92, passed: true, subject: 'Math' },
  { name: 'Vivaan', marks: 75, passed: true, subject: 'English' },
  { name: 'Anaya', marks: 70, passed: true, subject: 'Science' }
]

const tps = students.filter(s => s.passed && s.marks >= 70);

const totalMarks = tps.reduce((sum, s) => sum + s.marks, 0);

const toppers = {};

tps.forEach(student => {
  const currentTopper = toppers[student.subject];
  
  if (!currentTopper || student.marks > currentTopper.marks) {
    toppers[student.subject] = student;
  }
});
-
console.log("1. Filtered Students:", tps);
console.log("2. Total Marks of Filtered Students:", totalMarks);
console.log("3. Toppers per Subject:", toppers);