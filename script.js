const container = document.querySelector('.container');
const caixaMin = container.querySelector('#numMin');
const caixaMax = container.querySelector('#numMax');
const botao = container.querySelector('button');
const resultado = container.querySelector('#resultado');

function gerarNumeroAleatorio() {
    const min = Number(caixaMin.value);
    const max = Number(caixaMax.value);


    const numAleatorio = Math.floor(Math.random() * (max - min + 1) + min);

    resultado.innerHTML = numAleatorio;
}
