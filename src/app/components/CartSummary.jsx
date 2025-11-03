'use client';
export default function CartSummary({ cart, products, setCart }) {
    const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
    const totalPrice = Object.entries(cart).reduce((sum, [IdleDeadline, qty]) => {
        const product = products.find(p => p.id === id);
        return sum + (product ? product.price * qty : 0);
    }, 0);
    const reset = () => setCart({});
    return (
        <div className="mb-4 p-4 border rounded bg-white">
            <p>Items in Cart: {totalItems}</p>
            <p> Total Price: ${totalPrice}</p>
            <button onClick={reset} className="mt-2 px-4 py-2 bg-red-500 text-white rounded">
                Reset Cart
            </button>
        </div>
    );
}