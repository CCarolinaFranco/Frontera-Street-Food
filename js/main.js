"use strict";



// slider de productos

const contenedor = document.querySelector('.js-slider');
const btnIzquierda = document.querySelector('.js-btn-izquierda');
const btnDerecha = document.querySelector('.js-btn-derecha');
const formulario = document.querySelector('.js-formulario');
const inputName = document.querySelector('.js-inputName');
const inputEmail = document.querySelector('.js-inputEmail');
const inputComments = document.querySelector('.js-inputComments');
const alertSuccess = document.querySelector('.js-alertSuccess');
const alertError = document.querySelector('.js-alertError');
const btnTop = document.querySelector('.js-btn-top');
const logoTop = document.querySelector('.js-logo');



//evento para el boton derecho y izquierda slider


function handleClickDerecha(){
    contenedor.scrollLeft += contenedor.offsetWidth;

}

btnDerecha.addEventListener("click", handleClickDerecha);


function handleClickIzquierda(){
    contenedor.scrollLeft -= contenedor.offsetWidth;
    
}

btnIzquierda.addEventListener("click", handleClickIzquierda);


//validacion de formulario

function mostrarAlerta(alerta) {
    alerta.classList.remove("hide");
    alerta.classList.add("show");

    setTimeout(function () {
        alerta.classList.remove("show");
        alerta.classList.add("hide");
    }, 3000);
}

async function validar(e) {
    e.preventDefault();

    const textoError = alertError.querySelector(".msg");

    // 1. revisar que no haya campos vacíos
    if (inputName.value === "" || inputEmail.value === "" || inputComments.value === "") {
        textoError.textContent = "Error: completa todos los campos.";
        mostrarAlerta(alertError);
        return;
    }

    // 2. enviar el mensaje a Formspree
    const botonEnviar = formulario.querySelector('input[type="submit"]');
    botonEnviar.disabled = true;
    botonEnviar.value = "Enviando...";

    try {
        const respuesta = await fetch(formulario.action, {
            method: "POST",
            body: new FormData(formulario),
            headers: { "Accept": "application/json" }
        });

        if (respuesta.ok) {
            mostrarAlerta(alertSuccess);
            formulario.reset();
        } else {
            textoError.textContent = "Error: no se pudo enviar. Intenta de nuevo.";
            mostrarAlerta(alertError);
        }
    } catch (error) {
        textoError.textContent = "Error: revisa tu conexión e intenta de nuevo.";
        mostrarAlerta(alertError);
    }

    botonEnviar.disabled = false;
    botonEnviar.value = "Enviar";
}



formulario.addEventListener("submit", validar);



// boton ir para arriba



window.addEventListener("scroll", function(){
    const scroll = document.documentElement.scrollTop;
    const fullSize = document.documentElement.scrollHeight; 
    const sizeVP = document.documentElement.clientHeight;

    if (scroll > 100) {
        btnTop.classList.add("show");
    } else {
        btnTop.classList.remove("show");
    }

    const bottomThreshold = 50; // Threshold to determine proximity to the bottom
    if (fullSize - (scroll + sizeVP) < bottomThreshold) {
        btnTop.classList.add("scrollFinal");
    } else {
        btnTop.classList.remove("scrollFinal");
    }
});

//evento click btnTop


function handleClickBtnTop(e){
    e.preventDefault();
    window.scrollTo(0,0);

}
btnTop.addEventListener("click", handleClickBtnTop);


//evento click in logo


function handleClickLogoTop(e){
    e.preventDefault();
    window.scrollTo(0,0);

}
logoTop.addEventListener("click", handleClickLogoTop);
// flechas del slider: ocultar la que no sirve

function actualizarFlechas() {
    const alPrincipio = contenedor.scrollLeft <= 5;
    const alFinal = contenedor.scrollLeft + contenedor.offsetWidth >= contenedor.scrollWidth - 5;

    btnIzquierda.classList.toggle("oculto", alPrincipio);
    btnDerecha.classList.toggle("oculto", alFinal);
}

contenedor.addEventListener("scroll", actualizarFlechas);
actualizarFlechas();


// menú del celular: abrir y cerrar

const menuBar = document.querySelector(".menu-bar");
const btnMenuAbrir = document.querySelector("#btnManuOpen");
const btnMenuCerrar = document.querySelector("#btnMenuClose");

btnMenuAbrir.addEventListener("click", function () {
    menuBar.classList.add("active");
});

btnMenuCerrar.addEventListener("click", function () {
    menuBar.classList.remove("active");
});

document.querySelectorAll(".enlaces a").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        menuBar.classList.remove("active");
    });
});