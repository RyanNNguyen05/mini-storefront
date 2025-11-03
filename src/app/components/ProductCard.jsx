'use client';
export default function ProductCard({ product, cart, setCart}) {
    const addToCart = () => {
        setCart (prev => ({
         ...prev,
         [product.id]: (prev[product.id] || 0) + 1   
        }));
    };
    return (
        <div className="border p-4 rounded bg-white">
            <h3 className="font-bold text-lg">{product.name}</h3>
            <p>${product.price}</p>
            <p>Stock: {product.stock}</p>
            <button
            onClick={addToCart}
            disabled={product.stock === 0}
            className={`mt-2 px-4 py-2 rounded ${
            product.stock === 0 
            ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 text-black'
            }`}
            >
            {product.stock === 0 ? 'Out of Stock' : 'Add'}
            </button>
        </div>
    );
}