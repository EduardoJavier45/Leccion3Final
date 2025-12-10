// JavaScript para la página de detalle

// Datos simulados de las ciudades
const ciudadesData = {
    santiago: {
        nombre: 'Santiago',
        temperatura: 22,
        descripcion: 'Soleado',
        icono: 'fa-sun',
        color: '#f39c12',
        sensacion: 20,
        humedad: 45,
        viento: 12,
        presion: 1013,
        visibilidad: 10,
        uv: '7 (Alto)'
    },
    valparaiso: {
        nombre: 'Valparaíso',
        temperatura: 18,
        descripcion: 'Nublado',
        icono: 'fa-cloud',
        color: '#95a5a6',
        sensacion: 17,
        humedad: 65,
        viento: 18,
        presion: 1011,
        visibilidad: 8,
        uv: '5 (Moderado)'
    },
    concepcion: {
        nombre: 'Concepción',
        temperatura: 15,
        descripcion: 'Lluvioso',
        icono: 'fa-cloud-rain',
        color: '#3498db',
        sensacion: 13,
        humedad: 85,
        viento: 22,
        presion: 1008,
        visibilidad: 5,
        uv: '2 (Bajo)'
    },
    laserena: {
        nombre: 'La Serena',
        temperatura: 20,
        descripcion: 'Despejado',
        icono: 'fa-sun',
        color: '#f39c12',
        sensacion: 19,
        humedad: 40,
        viento: 15,
        presion: 1015,
        visibilidad: 12,
        uv: '8 (Muy Alto)'
    },
    temuco: {
        nombre: 'Temuco',
        temperatura: 14,
        descripcion: 'Parcialmente nublado',
        icono: 'fa-cloud-sun',
        color: '#95a5a6',
        sensacion: 12,
        humedad: 70,
        viento: 20,
        presion: 1010,
        visibilidad: 9,
        uv: '4 (Moderado)'
    },
    puntaarenas: {
        nombre: 'Punta Arenas',
        temperatura: 5,
        descripcion: 'Nevando',
        icono: 'fa-snowflake',
        color: '#ecf0f1',
        sensacion: 2,
        humedad: 90,
        viento: 35,
        presion: 1005,
        visibilidad: 3,
        uv: '1 (Bajo)'
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Obtener el parámetro de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const ciudad = urlParams.get('ciudad');
    
    // Si hay una ciudad en la URL, cargar sus datos
    if (ciudad && ciudadesData[ciudad]) {
        cargarDatosCiudad(ciudadesData[ciudad]);
    }
    
    // Actualizar la fecha actual
    actualizarFecha();
});

function cargarDatosCiudad(datos) {
    // Actualizar nombre de la ciudad
    document.getElementById('cityName').textContent = datos.nombre;
    
    // Actualizar icono del clima
    const iconoElemento = document.getElementById('mainWeatherIcon');
    iconoElemento.className = `fas ${datos.icono} weather-icon`;
    iconoElemento.style.color = datos.color;
    
    // Actualizar temperatura y descripción
    document.getElementById('mainTemperature').textContent = `${datos.temperatura}°C`;
    document.getElementById('mainDescription').textContent = datos.descripcion;
    
    // Actualizar detalles
    document.getElementById('feelsLike').textContent = `${datos.sensacion}°C`;
    document.getElementById('humidity').textContent = `${datos.humedad}%`;
    document.getElementById('windSpeed').textContent = `${datos.viento} km/h`;
    document.getElementById('pressure').textContent = `${datos.presion} hPa`;
    document.getElementById('visibility').textContent = `${datos.visibilidad} km`;
    document.getElementById('uvIndex').textContent = datos.uv;
}

function actualizarFecha() {
    const opciones = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const fecha = new Date().toLocaleDateString('es-ES', opciones);
    const fechaCapitalizada = fecha.charAt(0).toUpperCase() + fecha.slice(1);
    document.getElementById('currentDate').textContent = fechaCapitalizada;
}
