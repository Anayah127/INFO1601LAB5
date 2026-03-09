let bob = {
  fname: "bob",
  lname: "smith",
  age: 18,
  height: 6,
  transcript: [
    {
      course: 'INFO 1603',
      grades: [89, 34, 67]
    },
    {
      course: 'INFO 1601',
      grades: [89, 34, 67]
    }
  ]
};

let sally = {
  fname: "sally",
  lname: "smith",
  age: 18,
  height: 6,
  transcript: [
    {
      course: 'INFO 1601',
      grades: [100, 89, 79]
    }
  ]
};

let paul = {
  fname: "paul",
  lname: "smith",
  age: 18,
  height: 6,
  transcript: [
    {
      course: 'INFO 1600',
      grades: [89, 34, 67]
    }
  ]
};

const students = [bob, sally, paul];

function getAverageGrade(student, course) {
  const record = student.transcript.find(c => c.course === course);
  if (!record) return -1;
  const sum = record.grades.reduce((acc, grade) => acc + grade, 0);
  return sum / record.grades.length;
}

function getAssignmentMark(student, course, num) {
  const record = student.transcript.find(c => c.course === course);
  if (!record) return -1;
  if (num < 1 || num > record.grades.length) return -1;
  return record.grades[num - 1];
}

function averageAssessment(students, courseName, assignment) {
  let total = 0;
  let count = 0;

  students.forEach(student => {
    const record = student.transcript.find(c => c.course === courseName);
    if (record && assignment >= 1 && assignment <= record.grades.length) {
      total += record.grades[assignment - 1];
      count++;
    }
  });

  return count > 0 ? total / count : -1;
}

// Example calls
console.log(getAverageGrade(bob, "INFO 1603")); 
console.log(getAssignmentMark(sally, "INFO 1601", 2)); 
console.log(averageAssessment(students, "INFO 1601", 1));