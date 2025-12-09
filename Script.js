let acabouDeCalcular = false; // NOVO
const historicoLista = document.querySelector(".operacoes"); // NOVO

function displaynum(n1){
    // Se acabou de calcular e o usuário digitou um número ou "."
    if (acabouDeCalcular && (!isNaN(n1) || n1 === ".")) {
        Calculator.text1.value = ""; 
        acabouDeCalcular = false;
    }

    Calculator.text1.value += n1;
}

function calcular() {
    const expressao = Calculator.text1.value;
    const resultado = eval(expressao);

    Calculator.text1.value = resultado;
    acabouDeCalcular = true; // NOVO

    // ADICIONAR AO HISTÓRICO (NOVA PARTE PEQUENA)
    const li = document.createElement("li");
    li.textContent = `${expressao} = ${resultado}`;
    historicoLista.appendChild(li);
}
