let fecha = new Date();
let hora = fecha.getHours();
let mensaje = "";

if(hora < 12){
    mensaje = "Buenos días";
}
else if(hora < 18){
    mensaje = "Buenas tardes";
}
else{
    mensaje = "Buenas noches";
}

document.getElementById("saludo").textContent = mensaje;

console.log(fecha);
console.log(mensaje);