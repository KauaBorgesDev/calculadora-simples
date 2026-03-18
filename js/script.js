const previousOperationText = document.querySelector("#previous-operation");
const previousOperationText = document.querySelector("#current-operation");
const buttons = document.querySelectorAll("#buttons-container button");

class Calculator {
constructor(previousOperationText, currentOperationText) {
    this.previousOperationText = previousOperationText;
    this.currentOperationText = currentOperationText;
    this.currentOperation = "";
    }
    addDigital(digit) {
       
        this.currentOperation = digit;
        this.updateScreen();
    }
    updateScreen() {
        this.currentOperationText.innerText += this.currentOperation;
}
const calc = new Calculator(previousOperationText, currentOperationText);

buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        const value = e.target.innerText;

        if(+value >=0 || value === ".") {
            console.addDigit(value);
           }   else {
            console.log("Op: " + value);
           }

    });
     });