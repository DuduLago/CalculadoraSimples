function soma() {
    let numero1 = Number(document.getElementById("num1").value);
    let numero2 = Number(document.getElementById("num2").value);
    let soma = numero1 + numero2;
    document.getElementById("resultado").innerHTML = "Resultado: " + soma;
}
function subtracao() {
    let numero1 = Number(document.getElementById("num1").value);
    let numero2 = Number(document.getElementById("num2").value);
    let subtracao = numero1 - numero2;
    document.getElementById("resultado").innerHTML = "Resultado: " + subtracao;
}
function multiplicacao() {
    let numero1 = Number(document.getElementById("num1").value);
    let numero2 = Number(document.getElementById("num2").value);
    let multiplicacao = numero1 * numero2;
    document.getElementById("resultado").innerHTML = "Resultado: " + multiplicacao;
}
function divisao() {
    let numero1 = Number(document.getElementById("num1").value);
    let numero2 = Number(document.getElementById("num2").value);
    let divisao = numero1 / numero2;
    document.getElementById("resultado").innerHTML = "Resultado: " + divisao;
}