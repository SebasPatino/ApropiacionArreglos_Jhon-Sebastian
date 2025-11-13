// ARREGLO DE OBJETOS (INTEGRACION)
console.log("====== ARREGLO DE OBJETOS (INTEGRACION) ======")


// a. Construyan un arreglo llamado inventario que contenga al menos 3 objetos,
// cada uno representando un elemento diferente (por ejemplo, cuadernos,
// teclados, audífonos, etc.).

console.log("a. Construya un arreglo que contenga 3 objetos")
let inventario = [
    {
        marca: "Dell",
        memoria: "8GB",
        precio: 1800000,
        stock: 12
    },
    {
        marca: "HP",
        memoria: "16GB",
        precio: 2500000,
        stock: 7
    },
    {
        marca: "Lenovo",
        memoria: "32GB",
        precio: 3200000,
        stock: 5
    }
];

console.log(inventario);


// b. Cada objeto debe tener mínimo 3 propiedades.


// c. Recorra el arreglo usando for...of e imprima una propiedad específica de cada
// objeto, por ejemplo, su nombre o su uso principal.
console.log("\nb. Marcas de los computadores que estan en el inventario:");
for (let computador of inventario) {
    console.log(computador.marca);
}






