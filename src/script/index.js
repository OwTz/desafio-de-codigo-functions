import { ranking } from './controller/rankeador.js'
import { calcularRanking } from './controller/rankeador.js';

let inputvitorias = document.getElementById('in_vitorias');
let inputDerrotas = document.getElementById('in_derrotas');
let resultado = document.getElementById('resultado');
const btnCalc = document.getElementById('btn_calc');

btnCalc.addEventListener('click', () => {
    var valor = ranking(inputvitorias.value, inputDerrotas.value)
    var rankatual = calcularRanking(valor)
    showInput(valor, rankatual);
})

function showInput(value, nivel){
    console.log(`O Herói tem de saldo de ${value} está no nível de ${nivel}`);
    resultado.innerText = "O Herói tem de saldo de "+value+ " está no nível de "+nivel;
}