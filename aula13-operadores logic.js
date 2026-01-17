/* OPERADORES LOGICOS

&&  -> E   // FILHO OBEDIENTE

true && true = true // so vai se o pai e a mae deixar
true && false = false // o pai deixou mais a mae nao deixou
false && false = false // nem o pai e nem a mae deixou

||  -> OU - apenas um precisa ser verdadeiro para ser true
  // FILHO ESPERTINHO

true || true = true // pai deixou e a mae deixou
true || false = true // pai deixou mas a mae nao deixou
false || false = false // pai nao deixou e nem a mae deixou

!  -> negação  // FILHO DO CONTRA / REBELDE

!true = false // mae deixou e o filho nao foi
1false = true // mae nao deixou e o filho foi
*/


// multiplicação

console.log(true && true) // true
console.log(true && false) // flase
console.log(false && false) // flase

// soma

console.log(true || true) // true
console.log(true || false) // true
console.log(false || false) // false

// negação

console.log(!true) // false
console.log(!false) // true


//console.log(!(!(true && true && true) && !(false && true || true)))
