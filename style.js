const inputEl =document.querySelector("#num1")
const errormessageEl =document.querySelector('#errormessage')

function addNumber(number){
    inputEl.value = inputEl.value + number
}
function calc(add){
    inputEl.value=inputEl.value +add
}
function Delete(del){
    inputEl.value = inputEl.value.slice(0,-1)
}
function result(equal){
    inputEl.value =eval(inputEl.value)
}
function Remove(rem){
    inputEl.value =inputEl.value.slice =""
}