// exemplo-basico.js
var contadorGlobal = 0;

function incrementarContador(step) {
  var contadorLocal = 0;
  contadorLocal += step;
  contadorGlobal += contadorLocal;
  return contadorLocal;
}

console.log("Antes, contadorGlobal =", contadorGlobal);
var resultado = incrementarContador(3);
console.log("Retorno de incrementarContador(3) =", resultado);
console.log("Depois, contadorGlobal =", contadorGlobal);
