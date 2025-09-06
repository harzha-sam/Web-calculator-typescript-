const number1 = document.getElementById("num1") as HTMLInputElement
const number2 = document.getElementById("num2") as HTMLInputElement

const addBtn = document.getElementById("add") as HTMLButtonElement
const subBtn = document.getElementById("sub") as HTMLButtonElement
const mulBtn = document.getElementById("mul") as HTMLButtonElement
const divBtn = document.getElementById("div") as HTMLButtonElement

const result = document.getElementById("output") as HTMLOutputElement

//..........Addition............

function addFunc(){
    let a =parseFloat(number1.value)
    let b =parseFloat(number2.value)

    let answer = a+b;
    result.textContent= answer.toString();
}

addBtn.addEventListener("click", addFunc);

//.......Substraction.........

function subdFunc(){
    let a =parseFloat(number1.value)
    let b =parseFloat(number2.value)

    let answer = a-b;
    result.textContent= answer.toString();
}

subBtn.addEventListener("click", subdFunc);

//.......Multification..........

function muldFunc(){
    let a =parseFloat(number1.value)
    let b =parseFloat(number2.value)

    let answer = a*b;
    result.textContent= answer.toString();
}

mulBtn.addEventListener("click", muldFunc);

//..........Division.............

function divFunc(){
    let a =parseFloat(number1.value)
    let b =parseFloat(number2.value)

    let answer = a/b;
    result.textContent= answer.toString();
}

divBtn.addEventListener("click", divFunc);

//..................................

const num1 = document.getElementById("1") as HTMLButtonElement
const num2 = document.getElementById("2") as HTMLButtonElement
const num3 = document.getElementById("3") as HTMLButtonElement
const num4 = document.getElementById("4") as HTMLButtonElement
const num5 = document.getElementById("5") as HTMLButtonElement
const num6 = document.getElementById("6") as HTMLButtonElement
const num7 = document.getElementById("7") as HTMLButtonElement
const num8 = document.getElementById("8") as HTMLButtonElement
const num9 = document.getElementById("9") as HTMLButtonElement
const num0 = document.getElementById("0") as HTMLButtonElement

const show = document.getElementById("output1") as HTMLOutputElement

function Display(){
    let x= [0,1,2,3,4,5,6,7,,8,9];
    show.textContent = x.toString();
}

num0.addEventListener("click", Display)