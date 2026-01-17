// for each
/*
const estudantes = [
    {name: "rodolfo", age: 25},
    {name: "maria", age: 43},
    {name: "joao", age: 21},
    {name: "bruno", age: 43},
    {name: "carla", age: 13},
    {name: "ana", age: 20},
    {name: "julio", age: 26},
];
estudantes.forEach((estudantes, index, array) => {
    //console.log(estudantes, index)
    console.log(array)
})
*/

const estudantes = [
    {name: "rodolfo", age: 25},
    {name: "maria", age: 43},
    {name: "joao", age: 21},
    {name: "bruno", age: 43},
    {name: "carla", age: 13},
    {name: "ana", age: 20},
    {name: "julio", age: 26},
];
let allStudentsAge = 0

estudantes.forEach((estudantes, index) => {
    //allStudentsAge = allStudentsAge + estudantes.age
    console.log(`o aluno chama-se ${estudantes.name}, tem ${estudantes.age} anos e esta na posição ${index} do array`)
})

//const averageAge = allStudentsAge / estudantes.length

//console.log(`a media dos alunos é de ${averageAge.toFixed(0)}`)