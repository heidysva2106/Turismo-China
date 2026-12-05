

/* ======================================
   CARRUSEL PRINCIPAL DEL PROYECTO
   ====================================== */

const trackPrincipal = document.querySelector(".carrusel-track");
const btnNextPrincipal = document.querySelector(".derecha");
const btnPrevPrincipal = document.querySelector(".izquierda");

if (trackPrincipal && btnNextPrincipal && btnPrevPrincipal) {

    let posicionPrincipal = 0;
    let temporizadorPrincipal;

    function obtenerPasoPrincipal() {
        const primeraCard = trackPrincipal.querySelector(".card-carrusel");

        if (!primeraCard) return 0;

        const estilos = window.getComputedStyle(trackPrincipal);
        const gap = parseFloat(estilos.gap) || 0;

        return primeraCard.getBoundingClientRect().width + gap;
    }

    function moverPrincipal() {
        const contenedor = trackPrincipal.parentElement;

        const maxScroll = Math.max(
            0,
            trackPrincipal.scrollWidth - contenedor.clientWidth
        );

        const paso = obtenerPasoPrincipal();

        const desplazamiento = Math.min(
            posicionPrincipal * paso,
            maxScroll
        );

        trackPrincipal.style.transform =
            `translateX(-${desplazamiento}px)`;
    }

    // Iniciar o reiniciar el temporizador
    function iniciarTemporizadorPrincipal() {

        clearInterval(temporizadorPrincipal);

        temporizadorPrincipal = setInterval(() => {

            const paso = obtenerPasoPrincipal();
            const contenedor = trackPrincipal.parentElement;

            const maxScroll = Math.max(
                0,
                trackPrincipal.scrollWidth - contenedor.clientWidth
            );

            if (paso <= 0 || maxScroll <= 0) {
                return;
            }

            if (posicionPrincipal * paso >= maxScroll - 1) {
                posicionPrincipal = 0;
            } else {
                posicionPrincipal++;
            }

            moverPrincipal();

        }, 4000);
    }

    // Avanzar manualmente
    btnNextPrincipal.addEventListener("click", () => {

        const paso = obtenerPasoPrincipal();
        const contenedor = trackPrincipal.parentElement;

        const maxScroll = Math.max(
            0,
            trackPrincipal.scrollWidth - contenedor.clientWidth
        );

        if (paso > 0 && posicionPrincipal * paso < maxScroll - 1) {
            posicionPrincipal++;
            moverPrincipal();
        }

        iniciarTemporizadorPrincipal();
    });

    // Retroceder manualmente
    btnPrevPrincipal.addEventListener("click", () => {

        if (posicionPrincipal > 0) {
            posicionPrincipal--;
            moverPrincipal();
        }

        iniciarTemporizadorPrincipal();
    });

    window.addEventListener("resize", moverPrincipal);

    // Iniciar el cambio automático cada 4 segundos
    iniciarTemporizadorPrincipal();
}



/* ======================================
   CARRUSELES DE LA PÁGINA "DÓNDE IR"
   ====================================== */

const carruselesDestinos = document.querySelectorAll(".carrusel_destinos");

carruselesDestinos.forEach((carrusel) => {

    const track = carrusel.querySelector(".slider_track");
    const btnNext = carrusel.querySelector(".flecha_donde_ir.derecha");
    const btnPrev = carrusel.querySelector(".flecha_donde_ir.izquierda");
    const container = carrusel.querySelector(".slider_container");

    if (!track || !btnNext || !btnPrev || !container) {
        return;
    }

    let posicion = 0;
    let temporizador;

    function obtenerPaso() {
        const card = track.querySelector(".card_pequena");

        if (!card) {
            return 0;
        }

        const estiloTrack = window.getComputedStyle(track);
        const gap = parseFloat(estiloTrack.gap) || 0;

        return card.getBoundingClientRect().width + gap;
    }

    function moverCarrusel() {

        const maxScroll = Math.max(
            0,
            track.scrollWidth - container.clientWidth
        );

        const paso = obtenerPaso();

        if (paso <= 0) {
            return;
        }

        const desplazamiento = Math.min(posicion * paso, maxScroll);

        track.style.transform = `translateX(-${desplazamiento}px)`;
    }

    // Iniciar o reiniciar el temporizador
    function iniciarTemporizador() {

        clearInterval(temporizador);

        temporizador = setInterval(() => {

            const paso = obtenerPaso();

            if (paso <= 0) {
                return;
            }

            const maxScroll = Math.max(
                0,
                track.scrollWidth - container.clientWidth
            );

            if (maxScroll <= 0) {
                return;
            }

            if (posicion * paso >= maxScroll - 1) {
                posicion = 0;
            } else {
                posicion++;
            }

            moverCarrusel();

        }, 4000);
    }

    // Avanzar manualmente
    btnNext.addEventListener("click", () => {

        const paso = obtenerPaso();

        if (paso <= 0) {
            return;
        }

        const maxScroll = Math.max(
            0,
            track.scrollWidth - container.clientWidth
        );

        if ((posicion + 1) * paso < maxScroll) {
            posicion++;
        } else if (posicion * paso < maxScroll - 1) {
            posicion++;
        }

        moverCarrusel();
        iniciarTemporizador();
    });

    // Retroceder manualmente
    btnPrev.addEventListener("click", () => {

        if (posicion > 0) {
            posicion--;
        }

        moverCarrusel();
        iniciarTemporizador();
    });

    window.addEventListener("resize", moverCarrusel);

    // Iniciar el cambio automático cada 4 segundos
    iniciarTemporizador();

});

/* ======================================
   MENÚ DESPLEGABLE RESPONSIVE
   ====================================== */

const menuResponsive = window.matchMedia("(max-width: 1024px), (hover: none) and (pointer: coarse)");

const botonMenu = document.querySelector(".menu-toggle");
const menuPrincipal = document.querySelector("#menu-principal");

const opcionesMenu = document.querySelectorAll(
    "header nav > ul > li.menu-item"
);

// Abrir y cerrar el menú hamburguesa
if (botonMenu && menuPrincipal) {

    botonMenu.addEventListener("click", () => {

        const menuAbierto = menuPrincipal.classList.toggle("activo");

        botonMenu.setAttribute("aria-expanded", menuAbierto);
        botonMenu.setAttribute(
            "aria-label",
            menuAbierto ? "Cerrar menú" : "Abrir menú"
        );

    });

}

// Configurar los submenús
opcionesMenu.forEach((opcion) => {

    const enlace = opcion.querySelector(":scope > a");
    const submenu = opcion.querySelector(":scope > .submenu");

    if (!enlace || !submenu) {
        return;
    }

    enlace.setAttribute("aria-haspopup", "true");
    enlace.setAttribute("aria-expanded", "false");

    // Abrir el submenú al pasar el cursor (escritorio)
    opcion.addEventListener("mouseover", (evento) => {

        if (menuResponsive.matches) {
            return;
        }

        if (evento.relatedTarget && opcion.contains(evento.relatedTarget)) {
            return;
        }

        submenu.classList.add("abierto");
        enlace.setAttribute("aria-expanded", "true");

    });

    // Cerrar el submenú al retirar el cursor (escritorio)
    opcion.addEventListener("mouseout", (evento) => {

        if (menuResponsive.matches) {
            return;
        }

        if (evento.relatedTarget && opcion.contains(evento.relatedTarget)) {
            return;
        }

        submenu.classList.remove("abierto");
        enlace.setAttribute("aria-expanded", "false");

    });

    enlace.addEventListener("click", (evento) => {

        if (!menuResponsive.matches) {
            return;
        }

        if (!submenu.classList.contains("abierto")) {

            evento.preventDefault();

            opcionesMenu.forEach((otraOpcion) => {

                const otroSubmenu = otraOpcion.querySelector(":scope > .submenu");
                const otroEnlace = otraOpcion.querySelector(":scope > a");

                if (otroSubmenu && otroEnlace) {
                    otroSubmenu.classList.remove("abierto");
                    otroEnlace.setAttribute("aria-expanded", "false");
                }

            });

            submenu.classList.add("abierto");
            enlace.setAttribute("aria-expanded", "true");

        } else {

            submenu.classList.remove("abierto");
            enlace.setAttribute("aria-expanded", "false");

        }

    });

});

// Cerrar el menú al tocar fuera
document.addEventListener("click", (evento) => {

    if (
        menuPrincipal &&
        botonMenu &&
        !evento.target.closest("header")
    ) {

        menuPrincipal.classList.remove("activo");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");

        cerrarSubmenus();

    }

});

// Cerrar con la tecla Escape
document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        if (menuPrincipal) {
            menuPrincipal.classList.remove("activo");
        }

        if (botonMenu) {
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú");
        }

        cerrarSubmenus();

    }

});

// Función para cerrar todos los submenús
function cerrarSubmenus() {

    opcionesMenu.forEach((opcion) => {

        const submenu = opcion.querySelector(":scope > .submenu");
        const enlace = opcion.querySelector(":scope > a");

        if (submenu && enlace) {
            submenu.classList.remove("abierto");
            enlace.setAttribute("aria-expanded", "false");
        }

    });

}

// Cerrar el menú al cambiar a escritorio
menuResponsive.addEventListener("change", () => {

    if (!menuResponsive.matches) {

        if (menuPrincipal) {
            menuPrincipal.classList.remove("activo");
        }

        if (botonMenu) {
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú");
        }

        cerrarSubmenus();

    }

});

/* ======================================
   MENSAJE DE BIENVENIDA Y SALUDO POR HORA
   ====================================== */

const selectorIdioma = document.querySelector("#idioma");
const mensajeBienvenida = document.querySelector("#mensaje-bienvenida");

const saludoHora = document.querySelector("#saludo-hora");
const etiquetaSaludo = document.querySelector(".etiqueta-saludo");
const tituloSaludo = document.querySelector(".titulo-saludo");
const fraseSaludo = document.querySelector(".frase-saludo");

if (selectorIdioma && mensajeBienvenida) {

    const mensajes = {
        es: "Bienvenido a China, donde cada destino guarda una historia y cada experiencia se convierte en un recuerdo inolvidable.",

        en: "Welcome to China, where every destination tells a story and every experience becomes an unforgettable memory."
    };

    function actualizarMensaje() {

        const idiomaSeleccionado = selectorIdioma.value;

        mensajeBienvenida.textContent =
            mensajes[idiomaSeleccionado] || mensajes.es;

        document.documentElement.lang = idiomaSeleccionado;

        actualizarSaludo();
    }

    function actualizarSaludo() {

        if (!saludoHora || !tituloSaludo || !fraseSaludo) {
            return;
        }

        const hora = new Date().getHours();
        const idioma = selectorIdioma.value;

        let saludoES = "";
        let saludoEN = "";

        if (hora >= 5 && hora < 12) {
            saludoES = "¡Buenos días!";
            saludoEN = "Good morning!";

        } else if (hora >= 12 && hora < 19) {
            saludoES = "¡Buenas tardes!";
            saludoEN = "Good afternoon!";

        } else {
            saludoES = "¡Buenas noches!";
            saludoEN = "Good evening!";
        }

        tituloSaludo.textContent =
            idioma === "en" ? saludoEN : saludoES;

        fraseSaludo.textContent =
            idioma === "en"
                ? "Let yourself be inspired by Chinese culture."
                : "Déjate inspirar por la cultura de China.";

        if (etiquetaSaludo) {
            etiquetaSaludo.textContent =
                idioma === "en"
                    ? "A GREETING FOR YOU"
                    : "UN SALUDO PARA TI";
        }
    }

    selectorIdioma.addEventListener("change", actualizarMensaje);

    actualizarMensaje();
}
