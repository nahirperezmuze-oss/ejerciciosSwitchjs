let esMiembro = prompt("Indique con 'verdadero' o 'falso' si es miembro del club:").toLowerCase();
let tipoMascota = prompt("Indica qué mascota tienes (perro, gato, ave):").toLowerCase();
if (esMiembro === "falso") {
    alert("No eres miembro por lo tanto no tienes descuento (0%).");
} else if (esMiembro === "verdadero") {
    switch (tipoMascota) {
        case "perro":
            alert("Porcentaje de descuento obtenido: 15%");
            break;
        case "gato":
            alert("Porcentaje de descuento obtenido: 10%");
            break;
        case "ave":
            alert("Porcentaje de descuento obtenido: 5%");
            break;
        default:
            alert("Porcentaje de descuento obtenido: 0%");
            break;
    }
} else {
    alert("Error: Debes ingresar la palabra 'verdadero' o 'falso'.");
}