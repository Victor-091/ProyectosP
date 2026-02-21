// 1. Base de datos técnica
const especificacionesAceite = {
    "toyota-corolla-2020": { qts: 4.4 },
    "honda-civic-2018": { qts: 3.7 },
    "ford-f150-2021": { qts: 8.8 }
};

// 2. Función que detecta el cambio de vehículo (onchange)
function actualizarPrecio() {
    const selector = document.getElementById('selector-vehiculo');
    const modeloKey = selector.value;
    
    // Elementos donde mostramos la info técnica
    const inputCuartos = document.getElementById('cantidad-aceite');
    const spanCuartos = document.getElementById('display-cuartos');

    if (modeloKey && especificacionesAceite[modeloKey]) {
        const datos = especificacionesAceite[modeloKey];
        // Escribimos en el input y en el span
        if(inputCuartos) inputCuartos.value = datos.qts + " qts";
        if(spanCuartos) spanCuartos.innerText = datos.qts;
    } else {
        if(inputCuartos) inputCuartos.value = "";
        if(spanCuartos) spanCuartos.innerText = "0";
    }
}

// 3. Lógica del Botón de WhatsApp (submit)
document.getElementById('formCotizacion').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue
    
    const selectorVehiculo = document.getElementById('selector-vehiculo');
    const vehiculoNombre = selectorVehiculo.options[selectorVehiculo.selectedIndex].text;
    const tipoAceite = document.getElementById('aceite').value;
    const cantidadQts = document.getElementById('display-cuartos').innerText;
    
    // Filtros seleccionados
    let filtrosSeleccionados = [];
    const checkboxes = document.querySelectorAll('.cost-item:checked');
    checkboxes.forEach(chk => {
        filtrosSeleccionados.push(chk.nextElementSibling.innerText);
    });

    // Validar que haya seleccionado un aceite
    if (tipoAceite === "") {
        alert("Por favor, selecciona una marca de aceite.");
        return;
    }

    // Construcción del mensaje para Yann Racing Shop
    const mensaje = `Hola Yann Racing Shop! 👋%0A%0A` +
                  `Deseo consultar el precio de este servicio de mantenimiento:%0A%0A` +
                  `🚗 *Vehículo:* ${vehiculoNombre}%0A` +
                  `🛢️ *Aceite:* ${tipoAceite}%0A` +
                  `📊 *Capacidad motor:* ${cantidadQts} qts%0A` +
                  `🔍 *Filtros:* ${filtrosSeleccionados.length > 0 ? filtrosSeleccionados.join(", ") : "Solo cambio de aceite"}%0A%0A` +
                  `¿Cuál sería el costo total de este servicio?`;

    // Abrir WhatsApp
    window.open(`https://wa.me/18098077658?text=${mensaje}`, '_blank');
});