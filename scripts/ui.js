

export const abrirMenu = ()=>{
    let btnMenu = document.querySelector(".btn_menu");
    let containerMenu = document.querySelector(".container_nav-links");
    if(!btnMenu || !containerMenu) return console.log("una de las clases no existen");
    btnMenu.addEventListener("click",(e)=>{
        e.stopPropagation();
        containerMenu.classList.toggle("oculto")

    })

    window.addEventListener("click",(e)=>{

        const tocoDentro = containerMenu.contains(e.target) || btnMenu.contains(e.target);

        if(!tocoDentro){
            containerMenu.classList.add("oculto")
        }
        
    })
}


export const mostrarBuscador = ()=>{
    let inputBuscadorContainer = document.querySelector(".buscador_ciudades")
    let btnBuscador = document.querySelector("#btn_revelar-buscador")
    let containerBuscador = document.querySelector(".opciones_buscador");
    let nombreCiudad = document.querySelector(".nombre_ciudad")
    let inputBuscador = document.querySelector("#input_nombre-ciudad");
    let btnDispararBusqueda = document.querySelector("#buscar-ciudad")

    btnBuscador.addEventListener("click",(e)=>{
        e.stopPropagation();
        containerBuscador.classList.toggle("oculto")
        nombreCiudad.classList.toggle("oculto");
        btnBuscador.classList.toggle("oculto")
        inputBuscador.classList.remove("oculto")
        inputBuscadorContainer.classList.toggle("expandir")
      

    })

   

    window.addEventListener("click",(e)=>{
        const istocando = containerBuscador.contains(e.target) || inputBuscador.contains(e.target) || btnDispararBusqueda.contains(e.target) || inputBuscadorContainer.contains(e.target);
        if(!istocando){
            containerBuscador.classList.add("oculto")
            nombreCiudad.classList.remove("oculto")
            btnBuscador.classList.remove("oculto");
            inputBuscador.classList.add("oculto")
            inputBuscadorContainer.classList.remove("expandir")
        }

    })
}


export const mostrarDatosClima = (nombreCiudad,temperatura,humedad,viento,sensTermica)=>{

    const ciudad = document.querySelector(".nombre_ciudad");
    const gradosClima = document.querySelector(".grados_clima")
    const velocidadViento = document.querySelector("#velocidad_viento")
    const porcentajePrecipitaciones = document.querySelector("#porcentaje_precipitaciones")
    const sensacionTermica = document.querySelector("#sensacion_termica")
    gradosClima.textContent = `${temperatura}C°`;
    ciudad.textContent = `${nombreCiudad}`;
    velocidadViento.textContent = `${viento}K/H`;
    porcentajePrecipitaciones.textContent = `${humedad}%`
    sensacionTermica.textContent = `${sensTermica}`

}





