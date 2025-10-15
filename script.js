function greet(name) {
    return "Hello " + name;
}
console.log(greet("Keziah"));

function addNumbers(num1, num2){
    return num1 + num2;
}
console.log(addNumbers(7, 3));

let x = 10;
 
function changeValue() {
    let x = 5;
    return x;
}
console.log(changeValue(x));

function outerFunction() {
    let count = 0;
    return function() {
        count++;
        return count;
    }
 }

let counter = outerFunction();
console.log(counter());
console.log(counter());