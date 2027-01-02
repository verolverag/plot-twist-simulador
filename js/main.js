// Información del taller

const nombreTaller = "Vision Board 2027";
const precioTaller = 420;
const precioPromocion = 790;
const porcentajeAnticipo = 0.50;
const cupoTotal = 20;
const maximoPorReserva = 4;

let lugaresDisponibles = cupoTotal;


// Bienvenida al usuario

alert("¡Bienvenid@ a Plot Twist Club! Taller: " + nombreTaller + ". Precio por persona: $" + precioTaller + ". Promoción de 2 personas por $" + precioPromocion + ". Reserva tu lugar con el 50% de anticipo.");


// Proceso de reservaciones

while (lugaresDisponibles > 0) {

    // Datos del cliente

    const nombreCliente = prompt("¿Cuál es tu nombre?");
    const correoCliente = prompt("¿Cuál es tu correo electrónico?");

    // Validación de participantes

    let participantes;
    let reservaValida = false;

    while (reservaValida === false) {

        const respuesta = prompt("Quedan " + lugaresDisponibles + " lugares disponibles. ¿Cuántos deseas reservar?");

        if (respuesta === null) {
            alert("Reservación cancelada.");
            break;
        }

        participantes = Number(respuesta);

        if (participantes < 1 || participantes % 1 !== 0) {
            alert("Ingresa una cantidad válida de participantes.");

        } else if (participantes > maximoPorReserva) {
            alert("Puedes reservar un máximo de 4 lugares.");

        } else if (participantes > lugaresDisponibles) {
            alert("No contamos con suficientes lugares disponibles.");

        } else {
            reservaValida = true;
        }
    }

    if (reservaValida === true) {


        console.log("Nombre: " + nombreCliente);
        console.log("Correo: " + correoCliente);
        console.log("Participantes: " + participantes);


        // Cálculos de la reservación

        const individuales = participantes % 2;
        const parejas = (participantes - individuales) / 2;
        const total = (parejas * precioPromocion) + (individuales * precioTaller);
        const anticipo = total * porcentajeAnticipo;
        const saldoPendiente = total - anticipo;

        // Resultados de la reservación

        console.log("Promociones aplicadas: " + parejas);
        console.log("Lugares individuales: " + individuales);
        console.log("Total: $" + total);
        console.log("Anticipo: $" + anticipo);
        console.log("Saldo pendiente: $" + saldoPendiente);


        // Resumen de la reservación

        const mensajeFinal = "¡Gracias, " + nombreCliente + "! Has solicitado " + participantes + " lugar(es) para el taller " + nombreTaller + ". El costo total es de $" + total + ", con un anticipo de $" + anticipo + " y un saldo pendiente de $" + saldoPendiente + ".";

        alert(mensajeFinal);

        // Actualización de lugares disponibles

        lugaresDisponibles -= participantes;

        console.log("Lugares disponibles: " + lugaresDisponibles);

        alert("Quedan " + lugaresDisponibles + " lugares disponibles.");

    }

    if (reservaValida === false) {
        break;
    }

    if (lugaresDisponibles === 0) {
        alert("¡Cupo lleno! Ya no quedan lugares disponibles.");
        break;
    }

    const continuar = prompt("¿Deseas realizar otra reservación?.");

    if (continuar !== "Sí" && continuar !== "sí" && continuar !== "Si" && continuar !== "si" && continuar !== "SÍ" && continuar !== "SI") {
        break;
    }
}
