const URL_GEOLOCATION = "https://geocoding-api.open-meteo.com/v1/search" ;

const URL_FORECAST =  "https://api.open-meteo.com/v1/forecast";
export const obtenerClimaPorCoordenada =async (latitude,longitude)=>{
    const {data} = await axios.get(URL_FORECAST,{
        params: {
            latitude,
            longitude,
            current: "temperature_2m,apparent_temperature,relative_humidity_2m,is_day",
            timezone: "auto"
        },
    })
    return data;

}