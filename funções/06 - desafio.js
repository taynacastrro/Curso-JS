// questao 1 - contar de 1 a 10

const numbers = (number) =>{
    for (i = 1; i < number; i++){
        console.log('contando...', i)
    }
}
numbers(11)

// questao 2 - tabuada

const table = (number) =>{
    if(number > 10 || number < 1){
        console.log("aceitamos somente numeros de 1 a 10")
        return
    }
    for(let i = 1; i<= 10; i++){
        console.log(`${i} x ${number} = ${i * number}`)
    }
}
table(4)

// questao 3 - data e hora

console.log(new Date().toLocaleDateString('pt-BR')) // data
console.log(new Date().toLocaleTimeString('pt-BR')) // hora

// questao 4 - numero maior e menor

const number = (number1, number2) => {
    if(number1 > number2) 
    console.log('o primeiro é maior')
    else
    console.log('o segundo é maior')
}

number(2, 3)