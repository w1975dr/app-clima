let apikey ='5a18c5b16eba7e9b1a17d91dc9dfcf90'
let url = 'https://api.openweathermap.org/data/2.5/weather'
let difKelvin = '273.15'

document.getElementById('botonBusqueda').addEventListener('click',()=>{
    const ciudad=document.getElementById('ciudadEntrada').value

    if (ciudad){
        fetchDatosClima(ciudad)
    }
})

function fetchDatosClima(ciudad){

fetch (`${url}?q=${ciudad}&appid=${apikey}&lang=es`)

    .then(data=>data.json())
    .then(data=>mostrarDatosClima(data))

}

function mostrarDatosClima(data){

    
    const divDatosClima = document.getElementById('datosClima')
    divDatosClima.innerHTML=''
    const ciudadNombre=data.name 
    const paisNombre=data.sys.country
    const temperatura=data.main.temp 
    const humedad=data.main.humidity
    const icono=data.weather[0].icon
    const descripcion=data.weather[0].description 
    

    const ciudadTitulo=document.createElement('h1')
    ciudadTitulo.textContent=`${ciudadNombre}, ${paisNombre}`

    const temperaturaInfo=document.createElement('h2')
    temperaturaInfo.textContent=`La Temperatura es: ${Math.floor(temperatura-difKelvin)} °C`

    const humedadInfo=document.createElement('h2')
    humedadInfo.textContent=`La Humedad es: ${(humedad)} %`

    const iconInfo=document.createElement('img')
    iconInfo.src=`https://openweathermap.org/img/wn/${icono}@2x.png`

    const descripcionInfo=document.createElement('h2')
    descripcionInfo.textContent=`La descripcion meteorologica es: ${descripcion}`

    divDatosClima.appendChild(ciudadTitulo)
    divDatosClima.appendChild(temperaturaInfo)
    divDatosClima.appendChild(humedadInfo)
    divDatosClima.appendChild(iconInfo)
    divDatosClima.appendChild(descripcionInfo)
}

const musica = document.getElementById("musicaFondo");
const btnMusica = document.getElementById("btnMusica");

// Intenta reproducir apenas carga la página
window.addEventListener("DOMContentLoaded", () => {
    musica.play().then(() => {
    btnMusica.textContent = "⏸ Pausar música";
    }).catch(() => {
    // Si el navegador bloquea el autoplay, arranca con el primer clic del usuario en la página
    const iniciarConInteraccion = () => {
    musica.play();
    btnMusica.textContent = "⏸ Pausar música";
    document.removeEventListener("click", iniciarConInteraccion);
    document.removeEventListener("keydown", iniciarConInteraccion);
    };

    document.addEventListener("click", iniciarConInteraccion);
    document.addEventListener("keydown", iniciarConInteraccion);
    });
});

// Función de tu botón (corregida para que coincida con tu HTML)
function alternarMusical() {
    if (musica.paused) {
    musica.play();
    btnMusica.textContent = "⏸ Pausar música";
    } else {
    musica.pause();
    btnMusica.textContent = "♫ Activar música";
    }
}