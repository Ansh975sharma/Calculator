const inputA = document.getElementById("inpA")
const inputB = document.getElementById("inpB")
const Result = document.getElementById("result")

function calculate(operation){
    let InputA = Number(inputA.value)
    let InputB = Number(inputB.value)

    if(InputA===0 || InputB===0){
        Result.innerHTML = "Please enter the number in the input field"
        return
    }

    if(operation === '/' && InputB === 0){
        Result.innerHTML = "Number is not divisible by 0"
        return
    }

    let answer
    if(operation === '+') answer = InputA + InputB
    else if(operation === '-') answer = InputA - InputB
    else if(operation === '*') answer = InputA * InputB
    else if(operation === '/') answer = InputA / InputB

    Result.innerHTML = `${answer}`
}

document.getElementById("btnAdd").addEventListener('click', () => calculate('+'))
document.getElementById("btnSub").addEventListener('click', () => calculate('-'))
document.getElementById("btnMul").addEventListener('click', () => calculate('*'))
document.getElementById("btnDiv").addEventListener('click', () => calculate('/'))