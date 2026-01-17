//const element = document.querySelector('input')
//element.onkeypress = () => {

//console.log('pressionei uma tecla')

//}

const input = document.querySelector('input')
const select = document.querySelector('select')
const button = document.querySelector('button')

input.addEventListener('focus', () => {
    console.log('dei um foco')
})

select.addEventListener('change', () => {
    console.log(select.value)
})

button.addEventListener('click', () => {
    console.log('o botao foi clicado')
})
