let diaSemana = prompt ("Ingrese el dia de la semana:");
let tipoVehiculo = prompt ("Ingrese el tipo de Vehiculo (1: Motocicleta, 2: Auto, 3:Autobus): ");
if ( diaSemana === "domingo"){
    alert ("Hoy es domingo, el estacionamiento es totalmente gratis: $ 0");
} else {
    switch ( tipoVehiculo ) {
        case "1":
        alert ("El costo de la tarifa para Motocicleta es de $5."); 
        break;
        case "2": 
        alert("El costo de la tarifa para Auto es de $10.");
        break;
        case "3": 
        alert("El costo de la tarifa para Autobus es de $20. ");
        break;
        default: 
        alert ("Error: El tipo de vehiculo ingresado no es valido.");
        break;
    }
}