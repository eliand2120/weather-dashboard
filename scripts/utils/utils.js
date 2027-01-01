export const ubicacionUsuario = ()=>{
    return new Promise((resolve, reject) => {
        if(!("geolocation" in navigator)){
            reject( new Error("el navegador no soporta la geolocalizacion"))
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (pos)=>{
                resolve({
                    latitude: pos.coords.latitude,
                    longitude: pos.coords.longitude
                })
            },(err)=>{
                reject(err)

            }
        )
    })
}

export const limpiarNombreCiudad = (nombre)=>{
    

    return nombre
    .split("/")
    .at(-1)
    .replace("_"," ")
    .trim();
}