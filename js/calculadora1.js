const VerificarMaior = () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    let resultado = "";
    if (num1 > num2) {
        resultado = `O primeiro número (${num1}) é maior que o segundo número (${num2}).`;
    } else {
        resultado = `O segundo número (${num2}) é maior que o primeiro número (${num1}).`;
    }
    document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
}
const VerificarMultiplo = () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    let resultado = ""; 
    if (num1 % num2 === 0) {
        resultado = `O primeiro número (${num1}) é múltiplo do segundo número (${num2}).`;
    } else {
        resultado = `O primeiro número (${num1}) não é múltiplo do segundo número (${num2}).`;
    }
    document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
}
const VerificarIgualdade = () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    let resultado = "";
    if (num1 === num2) {
        resultado = `Os dois números (${num1} e ${num2}) são iguais.`;
    } else {
        resultado = `Os dois números (${num1} e ${num2}) não são iguais.`;
    }
    document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
}
const VerificarSomaParImpar = () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value); 
    const soma = num1 + num2;
    let resultado = "";
    if (soma % 2 === 0) {
        resultado = `A soma dos dois números (${soma}) é par.`;
    } else {
        resultado = `A soma dos dois números (${soma}) é ímpar.`;
    }
    document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
}
const VerificarSomaMaiorQue10 = () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const soma = num1 + num2;
    let resultado = "";
    if (soma > 10) {
        resultado = `A soma dos dois números (${soma}) é maior que 10.`;
    } else {
        resultado = `A soma dos dois números (${soma}) não é maior que 10.`;
    }
    document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
}
const VerificarImparPar = () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    let resultado = "";
    if (num1 % 2 !== 0 && num2 % 2 === 0) {
        resultado = `O primeiro número (${num1}) é ímpar e o segundo número (${num2}) é par.`;
    } else {
        resultado = `O primeiro número (${num1}) não é ímpar e o segundo número (${num2}) não é par.`;
    }
    document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
}
const VerificarNegativo = () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    let resultado = "";
    if (num1 < 0) {
        resultado = `O primeiro número (${num1}) é negativo.`;
    } else {
        resultado = `O primeiro número (${num1}) não é negativo.`;
    }
    document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
}
const VerificarSomaImparPar = () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const soma = num1 + num2;
    let resultado = "";
    if (soma % 2 !== 0 && num2 % 2 === 0) {
        resultado = `A soma dos dois números (${soma}) é ímpar e o segundo número (${num2}) é par.`;
    } else {
        resultado = `A soma dos dois números (${soma}) não é ímpar e o segundo número (${num2}) não é par.`;
    }
    document.getElementById("resultado").textContent = `Resultado: ${resultado}`;
}
const limpar = () => {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultado").textContent = "";
}
