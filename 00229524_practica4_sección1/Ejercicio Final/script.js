function mostrarActividad() {
    const dia = document.getElementById("dia").value.trim().toLowerCase();
    const mensaje = document.getElementById("mensaje").value.trim();
    let actividad = "";

    switch(dia) {
        case "lunes":
            actividad = "Debo atender un cliente específico.";
        break;
        case "martes":
            actividad = "Visito una agencia fuera de la ciudad.";
        break;
        case "miércoles":
        case "miercoles":
            actividad = "Debo llevar a mi hija al ballet.";
        break;
        case "jueves":
            actividad = "Debo priorizar entregas de desarrollo.";
        break;
        case "viernes":
            actividad = "Debo atender problemas de manera remota.";
        break;
        case "sábado":
        case "sabado":
            actividad = "Debo hacer lo que mi esposa quiera.";
        break;
        case "domingo":
            actividad = "Sin problemas.";
        break;
        default:
            actividad = "Coloque un día correcto.";
    }

    document.getElementById("resultado").innerText = `${mensaje ? mensaje + " - " : ""}${actividad}`;
}