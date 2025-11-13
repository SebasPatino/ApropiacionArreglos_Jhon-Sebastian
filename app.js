// A. MANIPULACION DE ARREGLOS
console.log(" ====== A.MANIPULACION DE ARREGLOS ======")
// a. Cree un arreglo llamado verduras con al menos 4 elementos.
let verduras = ['lechuga', 'tomate', 'cebolla', 'zanahoria'];


// b. Realice las siguientes operaciones y muestre el resultado en consola después
// de cada una:

// Se agrega un nuevo elemento al final del arreglo
console.log("Aplica .push");
verduras.push('pepino');
console.log(verduras);

// Aplica .pop
console.log("\nAplica .pop");
verduras.pop();
console.log(verduras);

// Agrega .unshift
console.log("\nAplica .unshift");
verduras.unshift('espinaca');
console.log(verduras);

// Aplica .shift
console.log("\nAplica .shift");
verduras.shift();
console.log(verduras);

// c. Finalmente, muestre cuántos elementos contiene el arreglo usando length.
console.log("\nCantidad de elementos en el arreglo:");
console.log(verduras.length);