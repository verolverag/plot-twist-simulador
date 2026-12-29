// Información del taller

const nombreTaller = "Vision Board 2027";
const precioTaller = 420;
const porcentajeAnticipo = 0.50;


// Bienvenida al usuario

alert("¡Bienvenid@ a Plot Twist Club! Taller: " + nombreTaller + ". Precio por persona: $" + precioTaller + ". Reserva tu lugar con el 50% de anticipo.");


// Datos del cliente

const nombreCliente = prompt("¿Cuál es tu nombre?");
const correoCliente = prompt("¿Cuál es tu correo electrónico?");
let participantes = prompt("¿Cuántos lugares deseas reservar?");


participantes = parseInt(participantes);

console.log("Nombre: " + nombreCliente);
console.log("Correo: " + correoCliente);
console.log("Participantes: " + participantes);


// Cálculos de la reservación

const total = precioTaller * participantes;
const anticipo = total * porcentajeAnticipo;
const saldoPendiente = total - anticipo;

// Resultados de la reservación

console.log("Total: $" + total);
console.log("Anticipo: $" + anticipo);
console.log("Saldo pendiente: $" + saldoPendiente);


// Resumen de la reservación

const mensajeFinal = "¡Gracias, " + nombreCliente + "! Has solicitado " + participantes + " lugar(es) para el taller " + nombreTaller + ". El costo total es de $" + total + ", con un anticipo de $" + anticipo + " y un saldo pendiente de $" + saldoPendiente + ".";

alert(mensajeFinal);