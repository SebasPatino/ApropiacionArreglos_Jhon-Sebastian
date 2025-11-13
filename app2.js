// B. RECORRIDOS DE ARREGLOS
console.log("\n====== B. RECORRIDOS DE ARREGLOS ======");
let verdura = ['lechuga', 'tomate', 'cebolla', 'zanahoria'];

// a. Recorra el arreglo utilizando for mostrando posición y valor.
console.log("a. Recorrido utilizando for:");
for(let i = 0; i < verdura.length; i++) {
    console.log(`Para la posicion ${i}, Equivale el valor: ${verdura[i]}`);
}


// b. Luego, recórrelo utilizando for...of, mostrando únicamente los valores.
console.log("\nb. Recorrido utilizando for...of:");
for(let valor of verdura) {
    console.log(`La verdura es: ${valor}`);
}


// c. En pareja, discutan y escriban una conclusión breve:
// i. ¿Cuándo es más útil for?
console.log("\nc. Conclusión del for y for...of:");
console.log("¿Cuándo es más útil for? \nSe usa 'for' cuando queremos ver cada cosa en la lista y también saber en qué lugar está.");

// ii. ¿Cuándo es más útil for...of?
console.log("¿Cuándo es más útil for...of? \nSe usa 'for of' cuando queremos revisar cada cosa en la lista, sin preocuparnos por el lugar donde está.");





















