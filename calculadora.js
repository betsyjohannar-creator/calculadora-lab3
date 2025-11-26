function realizarOperacion(num1, num2, operacion) {
  if (operacion === "suma") {
    return num1 + num2;
  } else if (operacion === "resta") {
    return num1 - num2;
  } else if (operacion === "multiplicacion") {
    return num1 * num2;
  } else if (operacion === "division") {
    if (num2 === 0) return "Error: No se puede dividir por cero.";
    return num1 / num2;
  } else {
    return "Error: Operación no válida.";
  }
}

(function calculadoraInteractiva() {
  let continuar = true;

  while (continuar) {
    // Pide al usuario los datos
    let entrada1 = prompt("Ingrese el primer número (o deje vacío para cancelar):");
    if (entrada1 === null) { // Usuario canceló el prompt
      alert("Operación cancelada. Saliendo.");
      break;
    }
    let num1 = parseFloat(entrada1);

    let entrada2 = prompt("Ingrese el segundo número (o deje vacío para cancelar):");
    if (entrada2 === null) {
      alert("Operación cancelada. Saliendo.");
      break;
    }
    let num2 = parseFloat(entrada2);

    let operacion = prompt("Ingrese la operación: 'suma', 'resta', 'multiplicacion', 'division' o 'salir':");
    if (!operacion) {
      alert("No ingresaste una operación. Intenta de nuevo.");
      continue;
    }

    if (operacion.toLowerCase() === "salir") {
      alert("Saliendo de la calculadora. ¡Hasta luego!");
      break;
    }

    if (isNaN(num1) || isNaN(num2)) {
      alert("Error: Debes ingresar números válidos.");
      continue;
    }

    let resultado = realizarOperacion(num1, num2, operacion.toLowerCase());
    alert("Resultado: " + resultado);

    let seguir = prompt("¿Deseas hacer otra operación? (sí / no)");
    if (!seguir || seguir.toLowerCase().startsWith("n")) {
      alert("Gracias por usar la calculadora. ¡Hasta pronto!");
      continuar = false;
    }
  }
})();
