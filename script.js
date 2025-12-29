let firstNumber = prompt("Enter first number");
let secondNumber = prompt("Enter second number (optional)");

// Convert to numbers
firstNumber = Number(firstNumber);
secondNumber = Number(secondNumber);

// Agar second number na diya ho ya invalid ho
if (!secondNumber) {
    secondNumber = 10;
}

for (let i = 1; i <= secondNumber; i++) {
    console.log(firstNumber + " x " + i + " = " + (firstNumber * i));
}
