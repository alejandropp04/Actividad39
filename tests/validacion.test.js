/**
 * Pruebas del validador usando solo funciones puras
 */
const { validarFormulario } = require("../Actividad39.js");

describe("Validación del formulario", () => {

    test("Debe fallar si los nombres son iguales", () => {
        const data = {
            jBlancas: "Ana",
            jNegras: "Ana",
            color: "blancas",
            resultado: "1-0",
            email: "ana@example.com",
            fecha: "2023-01-01",
            comentario: "Comentario válido"
        };

        expect(validarFormulario(data)).toBe(false);
    });

    test("Debe fallar si el email es incorrecto", () => {
        const data = {
            jBlancas: "Carlos",
            jNegras: "Luis",
            color: "blancas",
            resultado: "1-0",
            email: "correo_malo",
            fecha: "2023-01-01",
            comentario: "Comentario válido"
        };

        expect(validarFormulario(data)).toBe(false);
    });

    test("Debe pasar con todos los datos correctos", () => {
        const data = {
            jBlancas: "Carlos",
            jNegras: "Luis",
            color: "negras",
            resultado: "1-0",
            email: "correo@example.com",
            fecha: "2023-01-01",
            comentario: "Todo bien"
        };

        expect(validarFormulario(data)).toBe(true);
    });

});
