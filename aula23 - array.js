// array - metodos

// push
const estudantes = ['joao', 'maria', 'pedro', 'carla', 'bia', 'taina']
estudantes.push('analice') // add
estudantes.push('luana')
console.log(estudantes)

// length
const estudantes1 = ['joao', 'maria', 'pedro', 'carla', 'bia', 'taina']
console.log(estudantes1.length) // conta os arrays

// sort
const estudantes2 = ['joao', 'maria', 'pedro', 'carla', 'bia', 'taina']
console.log(estudantes2.sort())

// delete - deletar uma string
const estudantes3 = ['joao', 'maria', 'pedro', 'carla', 'bia', 'taina']
delete estudantes3[1]
console.log(estudantes3)

// splice - modifica a formula original
//                     0        1        2        3       4       5
const estudantes4 = ['joao', 'maria', 'pedro', 'carla', 'bia', 'taina']
//estudantes4.splice(1,2)
//estudantes4.splice(1,1)
//estudantes4.splice(1,0,'analice')
estudantes4.splice(1,2,'analice')

console.log(estudantes4)

// slice
const estudantes5 = ['joao', 'maria', 'pedro', 'carla', 'bia', 'taina']
const newStudents = estudantes5.slice(1,3) // pegar apenas o que eu quero
console.log(newStudents)

// pop - tira o ultimo item do array
const estudantes6 = ['joao', 'maria', 'pedro', 'carla', 'bia', 'taina']
estudantes6.pop()
console.log(estudantes6)

// shift - tira o primeiro item do array
const estudantes7 = ['joao', 'maria', 'pedro', 'carla', 'bia', 'taina']
estudantes7.shift()
console.log(estudantes7)


