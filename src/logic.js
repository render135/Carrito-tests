export const calculateTotal = (cart, discountActive) => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const discount = discountActive ? subtotal * 0.10 : 0;
    return {
        subtotal: parseFloat(subtotal.toFixed(2)),
        discount: parseFloat(discount.toFixed(2)),
        total: parseFloat((subtotal - discount).toFixed(2))
    };
};

export const updateQuantityLogic = (cart, id, newQty) => {
    return cart.map(item => {
        if (item.id === id) {
            const qty = parseInt(newQty) || 1;
            return { ...item, quantity: qty < 1 ? 1 : qty };
        }
        return item;
    });
};