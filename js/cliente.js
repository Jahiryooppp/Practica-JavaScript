function saludoCliente(){
    alert("Bienvenido al sistema");
}

saludoCliente();

let persona = {
    nombre: "Kevin",
    apellido: "Jahir",
    edad: 20,
    cedula: "1723188452",
    direccion: "Quitumbe",
    correo: "kllomitoa@gmail.com"
};

function mostrarCliente(nombre, correo){
    alert(
        "Cliente: " + nombre +
        "\nCorreo: " + correo
    );
}

mostrarCliente(
    persona.nombre,
    persona.correo
);