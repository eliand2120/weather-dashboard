import { abrirMenu } from "./ui.js";
import { mostrarBuscador } from "./ui.js";
import { obtenerCLimaPorCoordenada } from "./petitions.js";
import { ubicacionUsuario } from "./utils/utils.js";



abrirMenu();
mostrarBuscador();
let latitude = 0;
let longitude = 0;


const cargarUbicacion = async ()=>{
    let data = await ubicacionUsuario();
    latitude =data.latitude;
    longitude = data.longitude;
}

cargarUbicacion()


obtenerCLimaPorCoordenada(latitude,longitude)

