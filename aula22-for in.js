/*
ESTRUTURA DE REPETIÇAÕ - FOR IN

*/

const estudantes = {
    nome: "analice",
    idade: 26,
    genre: "male",
}


for(let property in estudantes){
    console.log(`${property} : ${estudantes[property]}`)
}
//console.log(estudantes["nome"])
/*
for(let property in estudantes){
    console.log(property)
}
*/