function calculate(operator) {

    var num1 = parseFloat(document.getElementById("number1").value);
    var num2 = parseFloat(document.getElementById("number2").value);
    var result;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("output").innerHTML = "Please enter valid numbers";
        return;
    }
    if (operator === "+") {
        result = num1 + num2;
    }
    else if (operator === "-") {
        result = num1 - num2;
    }
    else if (operator === "*") {
        result = num1 * num2;
    }
    else if (operator === "/") {
        if (num2 === 0) {
            document.getElementById("output").innerHTML = "Cannot divide by zero";
            return;
        }
        result = num1 / num2;
    }

    document.getElementById("output").innerHTML = "Result: " + result;
    showRandomImage();
}

function showRandomImage() {

    var images = [
        "mathematical.png",
        "mathematical2.gif",
        "mathematical3.gif"
    ];

    var randomIndex = Math.floor(Math.random() * images.length);

    document.getElementById("math-image").src = images[randomIndex];
}
