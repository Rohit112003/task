var marks = [73, 84, 75, 72, 76];
var students = ['R', 'O', 'P', 'H', 'M'];
for (var i = 0; i < marks.length; i++) {
    console.log(marks[i], '-', students[i]);
}
function findAvg(marks) {
    var average = 0;
    for (var i = 0; i < marks.length; i++) {
        average += marks[i];
    }
    return average / marks.length;
}
var ans = findAvg(marks);
// console.log(ans)
function findStudents(students, target) {
    for (var j = 0; j < students.length; j++) {
        if (students[j] === target)
            return j;
    }
    return -1;
}
var val = findStudents(students, 'P');
console.log(val);
