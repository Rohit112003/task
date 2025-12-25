const marks:number[] = [73,84,75,72,76]
const students:string[] = ['R','O','P','H','M']


for(let i:number=0; i<marks.length;i++){
    console.log(marks[i] ,'-' ,students[i])
}

function findAvg(marks:number[]):number{
let average:number=0
    for(let i:number=0; i<marks.length;i++){
        average+=marks[i]
    }
    return average/marks.length
}
const ans:number = findAvg(marks)
// console.log(ans)


function findStudents(students:string[],target:string):number{
    for(let j:number=0;j<students.length;j++){
        if(students[j]===target) return j;
    }
    return -1
}

const val:number=findStudents(students,'P')
console.log(val)