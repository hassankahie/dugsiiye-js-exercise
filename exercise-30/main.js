// callback
//  multiple and division

function operate(a,b, callback){
    return callback(a, b)
}

function multiple(a , b){
    return a * b;
}

function divide(a, b){
    return a / b;
}

console.log("Multiplication: ", operate(20,10, multiple));
console.log("Division: ", operate(20,10, divide));
