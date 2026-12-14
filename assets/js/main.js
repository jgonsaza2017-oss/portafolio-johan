
document.addEventListener("DOMContentLoaded", function () {

    // Información de los proyectos

    const proyectos = [

        {
            nombre: "HTE AuditPro",
            enlace: "https://jgonsaza2017-oss.github.io/comite-htc/"
        },

        {
            nombre: "Planificador de Tareas - Empresa",
            enlace: "https://jgonsaza2017-oss.github.io/planificador-tareas/"
        },

        {
            nombre: "Planificador de Tareas - Personal",
            enlace: "https://jgonsaza2017-oss.github.io/planificador-tareas/"
        },

        {
            nombre: "BoronVino",
            enlace: "https://boronvino.netlify.app/"
        },

        {
            nombre: "Colombia Viajera",
            enlace: "https://angiefuentes2909.github.io/BlogDeAgenciaDeViajes/"
        },

        {
            nombre: "CHO!BURGUER",
            enlace: "https://github.com/SantiagoLopez630/hackathon-1-landingpage"
        }

    ];

    // Seleccionar elementos del DOM

    const elementoCarrusel = document.getElementById("carruselProyectos");

    const nombreProyecto = document.getElementById("nombreProyecto");

    const contadorProyecto = document.getElementById("contadorProyecto");

    const enlaceProyecto = document.getElementById("enlaceProyecto");

    const botonCarrusel = document.getElementById("controlCarrusel");

    const anio = document.getElementById("anio");

    // Mostrar el año actual

    anio.textContent = new Date().getFullYear();

    // Verificar que Bootstrap esté disponible

    if (typeof bootstrap === "undefined") {

        console.error("No se pudo cargar Bootstrap");

        return;

    }

    // Configuración del carrusel

    const carrusel = new bootstrap.Carousel(elementoCarrusel, {

        interval: 5000,

        wrap: true,

        pause: false,

        ride: false

    });

    // Estado de reproducción

    let reproduciendo = false;

    // Función para actualizar la información

    function actualizarProyecto(indice) {

        nombreProyecto.textContent = proyectos[indice].nombre;

        enlaceProyecto.href = proyectos[indice].enlace;

        contadorProyecto.textContent =
            (indice + 1) + " / " + proyectos.length;

    }

    // Escuchar cambios de imagen

    elementoCarrusel.addEventListener(
        "slid.bs.carousel",

        function (evento) {

            actualizarProyecto(evento.to);

        }

    );

    // Función para reproducir la pasarela

    function reproducirCarrusel() {

        carrusel.cycle();

        reproduciendo = true;

        botonCarrusel.textContent = "Pausar pasarela";

    }

    // Función para pausar la pasarela

    function pausarCarrusel() {

        carrusel.pause();

        reproduciendo = false;

        botonCarrusel.textContent = "Reproducir pasarela";

    }

    // Evento del botón de reproducción

    botonCarrusel.addEventListener("click", function () {

        if (reproduciendo) {

            pausarCarrusel();

        } else {

            reproducirCarrusel();

        }

    });

    // Revisar preferencias de movimiento

    const movimientoReducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    // Iniciar automáticamente si el usuario permite animaciones

    if (!movimientoReducido.matches) {

        reproducirCarrusel();

    }

    // Respetar cambios en la preferencia de movimiento

    movimientoReducido.addEventListener("change", function (evento) {

        if (evento.matches) {

            pausarCarrusel();

        }

    });

    // Pausar al interactuar con el carrusel

    elementoCarrusel.addEventListener("focusin", pausarCarrusel);

    elementoCarrusel.addEventListener("mouseenter", pausarCarrusel);

    // Mostrar información del primer proyecto

    actualizarProyecto(0);

    // Cerrar menú móvil al elegir una sección

    const enlacesMenu = document.querySelectorAll(".nav-link");

    const menu = document.getElementById("menuPrincipal");

    enlacesMenu.forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            if (menu.classList.contains("show")) {

                const menuBootstrap = bootstrap.Collapse.getOrCreateInstance(

                    menu,

                    { toggle: false }

                );

                menuBootstrap.hide();

            }

        });

    });

});
