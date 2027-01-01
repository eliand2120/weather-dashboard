

const URL_FORECAST =  "https://api.open-meteo.com/v1/forecast";
export const obtenerClimaPorCoordenada =async (latitude,longitude)=>{
    try {
            const {data} = await axios.get(URL_FORECAST,{
        params: {
            latitude,
            longitude,
            current: "temperature_2m,apparent_temperature,relative_humidity_2m,is_day,wind_speed_10m",
            timezone: "auto"
        },
    })
    return data;

    }catch(err){
        console.log(err)
    }


}


export const ubicacionCiudades = async (nombreCiudad)=>{

    const params = new URLSearchParams({
        name: nombreCiudad,
        count: '5',
        language: "es",
        format: "json"



    })
    try {
         const URL_GEOLOCATION = `https://geocoding-api.open-meteo.com/v1/search?${params}` ;

    const {data} = await axios.get(URL_GEOLOCATION)

    return data.results;

    } catch(err){
        console.log(err)
    }
   
};