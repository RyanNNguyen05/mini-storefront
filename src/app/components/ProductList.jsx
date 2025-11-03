'use client';
import ProductCard from './ProductCard';
export default function ProductList({ products, cart, setCart }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products?.map(product => (
                <ProductCard key={product.id} product={product} cart={cart} setCart={setCart} />
            ))}
        </div>
    );
}