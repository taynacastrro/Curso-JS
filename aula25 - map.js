/*

MAP


*/
/*
//              *2 *2 *2 *2
const numbers = [1, 2, 3, 4]
const estudantes = [

];
const newArray = numbers.map((number) => {
    return number * 2
})

console.log(numbers)
console.log(newArray)
*/
// map - da item por item do array
const estudantes = [
    {name: "rodolfo", age: 25},
    {name: "maria", age: 43},
    {name: "joao", age: 21},
    {name: "bruno", age: 43},
    {name: "carla", age: 13},
    {name: "ana", age: 20},
    {name: "julio", age: 26},
];

const newStudents = estudantes.map((estudantes) => {
    const newStudents = { // variavel do novo array
        name: estudantes.name + 'da silva', // pegar o nome original e add um novo
        age: estudantes.age - 5 // pegar a idade original e add uma nova
    }
    return newStudents // fim 

})
console.log(newStudents) // chamar a variavel nova atribuida