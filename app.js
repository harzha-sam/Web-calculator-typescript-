var number1 = document.getElementById("num1");
var number2 = document.getElementById("num2");
var addBtn = document.getElementById("add");
var subBtn = document.getElementById("sub");
var mulBtn = document.getElementById("mul");
var divBtn = document.getElementById("div");
var result = document.getElementById("output");
//..........Addition............
function addFunc() {
    var a = parseFloat(number1.value);
    var b = parseFloat(number2.value);
    var answer = a + b;
    result.textContent = answer.toString();
}
addBtn.addEventListener("click", addFunc);
//.......Substraction.........
function subdFunc() {
    var a = parseFloat(number1.value);
    var b = parseFloat(number2.value);
    var answer = a - b;
    result.textContent = answer.toString();
}
subBtn.addEventListener("click", subdFunc);
//.......Multification..........
function muldFunc() {
    var a = parseFloat(number1.value);
    var b = parseFloat(number2.value);
    var answer = a * b;
    result.textContent = answer.toString();
}
mulBtn.addEventListener("click", muldFunc);
//..........Division.............
function divFunc() {
    var a = parseFloat(number1.value);
    var b = parseFloat(number2.value);
    var answer = a / b;
    result.textContent = answer.toString();
}
divBtn.addEventListener("click", divFunc);
//..................................
var num1 = document.getElementById("1");
var num2 = document.getElementById("2");
var num3 = document.getElementById("3");
var num4 = document.getElementById("4");
var num5 = document.getElementById("5");
var num6 = document.getElementById("6");
var num7 = document.getElementById("7");
var num8 = document.getElementById("8");
var num9 = document.getElementById("9");
var num0 = document.getElementById("0");
var show = document.getElementById("output1");
function Display() {
    var x = [0, 1, 2, 3, 4, 5, 6, 7, , 8, 9];
    show.textContent = x.toString();
}
num0.addEventListener("click", Display);
