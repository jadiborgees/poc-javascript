// exemplo-avancado.js

// Função que soma dois números com validação
function soma(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    return null; // retorno precoce se inválido
  }
  return a + b;
}

// Função que aplica uma função em cada item do array
function aplicarEmArray(arr, fn) {
  if (!Array.isArray(arr) || typeof fn !== 'function') return null;

  var resultado = [];

  for (var i = 0; i < arr.length; i++) {
    resultado.push(fn(arr[i]));
  }

  return resultado;
}

// Callback usada no exemplo
function dobrar(x) {
  return x * 2;
}

var numeros = [1, 2, 3, 4];

console.log("Soma:", soma(2, 3));
console.log("Dobrar array:", aplicarEmArray(numeros, dobrar));

// IIFE - função tradicional executada automaticamente
(function () {
  function mensagemInterna() {
    console.log("IIFE executada dentro de um escopo isolado!");
  }
  mensagemInterna();
})();
