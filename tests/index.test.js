import { calculateTotal, updateQuantityLogic } from '../src/logic.js';

describe('Pruebas de Lógica de Negocio - Carrito ADSO', () => {
    
    const mockCart = [
        { id: 1, name: "Camiseta", price: 100, quantity: 2 },
        { id: 2, name: "Zapatos", price: 200, quantity: 1 }
    ];

    // Prueba de Cálculo de Totales (Funciones 90%+)
    test('Debe calcular correctamente el subtotal y total sin descuento', () => {
        const result = calculateTotal(mockCart, false);
        expect(result.subtotal).toBe(400.00);
        expect(result.total).toBe(400.00);
        expect(result.discount).toBe(0);
    });

    // Prueba del Cupón "adso" (Branches 80%+)
    test('Debe aplicar el 10% de descuento si discountActive es true', () => {
        const result = calculateTotal(mockCart, true);
        expect(result.discount).toBe(40.00);
        expect(result.total).toBe(360.00);
    });

    // Prueba de Flujo Alterno: Cantidad menor a 1
    test('No debe permitir cantidades menores a 1 en la lógica', () => {
        const updatedCart = updateQuantityLogic(mockCart, 1, 0);
        expect(updatedCart[0].quantity).toBe(1);
    });

    // Prueba de Flujo Alterno: Entrada de texto en cantidad
    test('Debe resetear a 1 si la cantidad ingresada no es un número', () => {
        const updatedCart = updateQuantityLogic(mockCart, 1, "abc");
        expect(updatedCart[0].quantity).toBe(1);
    });
});