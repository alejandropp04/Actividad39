/**
 * Pruebas automáticas para la Actividad 38
 * Requiere Jest
 */

const { regexNombre, regexEmail } = require("../Actividad39.js");

describe("Pruebas de expresiones regulares", () => {

    test("Nombre válido debe pasar", () => {
        expect(regexNombre.test("Carlos Lopez")).toBe(true);
    });

    test("Nombre demasiado corto debe fallar", () => {
        expect(regexNombre.test("Jo")).toBe(false);
    });

    test("Nombre con números debe fallar", () => {
        expect(regexNombre.test("J0rge")).toBe(false);
    });

    test("Email válido debe pasar", () => {
        expect(regexEmail.test("usuario@test.com")).toBe(true);
    });

    test("Email sin @ debe fallar", () => {
        expect(regexEmail.test("usuario.test.com")).toBe(false);
    });

    test("Email sin dominio debe fallar", () => {
        expect(regexEmail.test("usuario@correo")).toBe(false);
    });
});