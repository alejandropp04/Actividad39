// ===============================
// 1. Expresiones regulares
// ===============================
const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,}$/;
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ===============================
// 2. Funciones de validación puras (NO usan DOM)
// ===============================

function validarNombres(blancas, negras) {
    if (!regexNombre.test(blancas.trim())) return false;
    if (!regexNombre.test(negras.trim())) return false;
    if (blancas.trim() === negras.trim()) return false;
    return true;
}

function validarColor(color) {
    return color === "blancas" || color === "negras";
}

function validarResultado(resultado) {
    return resultado !== "";
}

function validarEmail(email) {
    return regexEmail.test(email.trim());
}

function validarFecha(fecha) {
    if (!fecha) return false;
    const hoy = new Date().setHours(0, 0, 0, 0);
    const fechaValor = new Date(fecha).setHours(0, 0, 0, 0);
    return fechaValor <= hoy;
}

function validarComentario(comentario) {
    return comentario.length <= 200;
}

// Valida todos los campos sin usar DOM
function validarFormulario(data) {
    return (
        validarNombres(data.jBlancas, data.jNegras) &&
        validarColor(data.color) &&
        validarResultado(data.resultado) &&
        validarEmail(data.email) &&
        validarFecha(data.fecha) &&
        validarComentario(data.comentario)
    );
}

// ===============================
// 3. CÓDIGO DEL DOM (solo si existe document)
// ===============================
if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {

        const form = document.getElementById("formTorneo");

        // Campos del formulario
        const jugadorBlancas = document.getElementById("jugadorBlancas");
        const jugadorNegras = document.getElementById("jugadorNegras");
        const colorRadios = document.getElementsByName("color");
        const resultado = document.getElementById("resultado");
        const email = document.getElementById("email");
        const fecha = document.getElementById("fecha");
        const comentario = document.getElementById("comentario");

        // Elementos para mensajes de error
        const errBlancas = document.getElementById("errBlancas");
        const errNegras = document.getElementById("errNegras");
        const errColor = document.getElementById("errColor");
        const errResultado = document.getElementById("errResultado");
        const errEmail = document.getElementById("errEmail");
        const errFecha = document.getElementById("errFecha");
        const errComentario = document.getElementById("errComentario");
        const mensajeFinal = document.getElementById("mensajeFinal");

        // Obtener color
        function getColor() {
            for (let r of colorRadios) if (r.checked) return r.value;
            return "";
        }

        // Guardar partida
        function guardarPartida() {
            const partidas = JSON.parse(localStorage.getItem("partidas")) || [];
            partidas.push({
                jugadorBlancas: jugadorBlancas.value.trim(),
                jugadorNegras: jugadorNegras.value.trim(),
                color: getColor(),
                resultado: resultado.value,
                email: email.value.trim(),
                fecha: fecha.value,
                comentario: comentario.value.trim()
            });
            localStorage.setItem("partidas", JSON.stringify(partidas));
        }

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const data = {
                jBlancas: jugadorBlancas.value,
                jNegras: jugadorNegras.value,
                color: getColor(),
                resultado: resultado.value,
                email: email.value,
                fecha: fecha.value,
                comentario: comentario.value
            };

            if (validarFormulario(data)) {
                guardarPartida();
                form.reset();
                mensajeFinal.textContent = "Partida registrada correctamente ✅";
            } else {
                mensajeFinal.textContent = "Hay errores en el formulario ❌";
            }
        });
    });
}

// ===============================
// 4. Exportación para pruebas (Jest)
// ===============================
if (typeof module !== "undefined") {
    module.exports = {
        regexNombre,
        regexEmail,
        validarNombres,
        validarColor,
        validarResultado,
        validarEmail,
        validarFecha,
        validarComentario,
        validarFormulario
    };
}
