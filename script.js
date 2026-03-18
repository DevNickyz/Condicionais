// EXERCÍCIOS DE CONDICIONAIS

// Nível Básico

// 1.

let idade1 = prompt("Digite a sua idade:")
console.log(idade1)

if (idade1 >=18) {
    alert("Você é maior de idade.")
}
else {
    alert("Você é menor de idade.")
}

// 2.
let numero = Number(prompt("Digite um número:"))

if (numero > 0) {
    console.log("O número " + numero + " é positivo.")
} else {
    console.log("O número " + numero + " é negativo.")
}

// 3.
let nota = prompt("Digite a nota do aluno.")

if (nota >=60) {
    alert("Você foi aprovado.")
    console.log("Aprovado.")
} else {
    alert("Você foi reprovado.")
    console.log("Reprovado.")
}



// 4.
let numero1 = Number(prompt("Digite um número:"))

if (numero1 > 0) {
    console.log("O número é positivo.")
    alert("O número é positivo.")
} else if (numero1 < 0) {
    console.log("O número é negativo.")
    alert("O número é negativo.")
} else {
    console.log("O número é zero.")
    alert("O número é zero.")
}

// 5.
let idade2 = Number(prompt("Digite a sua idade:"));

if (idade2 >= 0 && idade2 <= 12) {
    console.log("Você é uma Criança.");
    alert("Você é uma Criança.");
} else if (idade2 >= 13 && idade2 <= 17) {
    console.log("Você é um Adolescente.");
    alert("Você é um Adolescente.");
} else if (idade2 >= 18) {
    console.log("Você é um Adulto.");
    alert("Você é um Adulto.");
} else {
    console.log("Idade inválida.");
}

// 6.
let entrada = prompt("Digite um número:");

let numero2 = parseInt(entrada);

if (numero2 % 2 === 0) {
    alert(numero2 + " é um número par.");
} else {
    alert(numero2 + " é um número ímpar.");
}


// Nível Intermediário

// 1. 
let num1 = parseFloat(prompt("Digite o primeiro número:"));
let operacao = prompt("Digite a operação (+, -, *, /):");
let num2 = parseFloat(prompt("Digite o segundo número:"));

let resultado;

if (operacao === "+") {
    resultado = num1 + num2;
} else if (operacao === "-") {
    resultado = num1 - num2;
} else if (operacao === "*") {
    resultado = num1 * num2;
} else if (operacao === "/") {
    if (num2 !== 0) {
        resultado = num1 / num2;
    } else {
        resultado = "Erro (divisão por zero)";
    }
} else {
    resultado = "Operação inválida";
}

console.log("Resultado: " + resultado);
alert("O resultado é: " + resultado);

// 2.
let n1 = parseFloat(prompt("Digite o primeiro número:"));
let n2 = parseFloat(prompt("Digite o segundo número:"));
let n3 = parseFloat(prompt("Digite o terceiro número:"));

let maior;

if (n1 >= n2 && n1 >= n3) {
    maior = n1;
} else if (n2 >= n1 && n2 >= n3) {
    maior = n2;
} else {
    maior = n3;
}

console.log("O maior número inserido foi: " + maior);
alert("O maior número é: " + maior);

