import { abrirMenu, mostrarDatosClima } from "./ui.js";
import { mostrarBuscador } from "./ui.js";
import { obtenerClimaPorCoordenada } from "./petitions.js";
import { ubicacionUsuario } from "./utils/utils.js";
import { limpiarNombreCiudad } from "./utils/utils.js";
import { ubicacionCiudades } from "./petitions.js";
import { renderizarBuscador } from "./ui.js";



abrirMenu();
mostrarBuscador();
let latitude = 0;
let longitude = 0;


const cargarUbicacion = async ()=>{
    let data = await ubicacionUsuario();
    latitude =data.latitude;
    longitude = data.longitude;
}

await cargarUbicacion()

const cargarDatosClima = async (latitude,longitude)=>{
    const data = await obtenerClimaPorCoordenada(latitude,longitude);
    const ciudad = limpiarNombreCiudad(data.timezone) ;
    const gradosClima = data.current.temperature_2m;
    const humedad = data.current.relative_humidity_2m;
    const velocidadViento = data.current.wind_speed_10m;
    const sensacionTermica = data?.current?.apparent_temperature;
     console.log(ciudad,gradosClima,humedad,velocidadViento,sensacionTermica)
    mostrarDatosClima(ciudad,gradosClima,humedad,velocidadViento,sensacionTermica)
   
   
    
}


renderizarBuscador()



cargarDatosClima(latitude,longitude)