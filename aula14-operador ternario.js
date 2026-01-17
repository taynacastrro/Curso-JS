/* OPERADORES TERNARIO OU CONDICIONAL
? se
: senao
*/

/*
const rain = false
const unbrela = rain ? 'levar guarda chuva' : 'deixar o guarda chuva'

console.log(unbrela)
*/
// PRECISO TRANSFERIR MEU DINHEIRO

const balance = true
const isNotBlocked = true
const accountExist = true

const transferOk = balance && isNotBlocked && accountExist ? 'TRANSFERENCIA REALIZADA' : 'TRANSFERENCIA NEGADA'
console.log(transferOk)


const rain = false
const unbrela = rain ? 'levar o livro' : 'deixar o livro'
console.log(unbrela)