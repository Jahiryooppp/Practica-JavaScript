let producto = "Botellas PET";
let cantidad = 10;
let precio = 2.5;

let total = cantidad * precio;

document.getElementById("cost").textContent =
"Producto: " + producto + " | Total: $" + total;

console.log(producto);
console.log(cantidad);
console.log(precio);
console.log(total);

let productos = [
    "Botellas PET",
    "Envases",
    "Vasos",
    "Baldes",
    "Tapas"
];

for(let i = 0; i < productos.length; i++){
    console.log(productos[i]);
}