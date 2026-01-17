/*
- FUNCTIONS 
- calculadora
*/

const calculate = (number1, number2, operation) => {
    let resull

    switch (operation){
        case "+":
            resull = number1 + number2

            break;
        case "-":
            resull = number1 - number2

            break
        case "*":
            resull = number1 * number2

            break
        case "/":
            resull = number1 / number2

            break
        default:
            resull = number1 + number2

            break;
    }
    return resull

}
console.log(calculate(2,4,'/'))
console.log(calculate(2,4,'x'))