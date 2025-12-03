const display = document.getElementById("gaga");


function insertToDisplay(value) {
    display.innerHTML += value;
}


function clearDisplay() {
    display.innerHTML = "";
}


function backspace() {
    display.innerHTML = display.innerHTML.slice(0, -1);
}


function calculate() {
    let conta = display.innerHTML;

    
    conta = conta.replace(/x/g, "*");

   
    display.innerHTML = eval(conta);
}
