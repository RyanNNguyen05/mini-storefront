'use client';
import { useState, useEffect } from 'react';
import ProductList from './ProductList';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import CartSummary from './CartSummary';
import StatusMessage from './StatusMessage';

export default function Catalog() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [category, setCategory] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [cart, setCart] = useState({});

    useEffect(() => {
        fetch('/api/products')
        .then(res => res.json())
        .then(data => {
            setProducts(data);
            setLoading(false);
        });
    }, []);
    useEffect(() => {
        const interval = setInterval(() => {
            setProducts(prev =>
                prev.map(p => ({
                    ...p,
                    stock: Math.max(0, p.stock + (Math.random() > 0.5 ? 1 : -1))
                }))
            );
        }, 5000);
        return () => clearInterval(interval);
    }, []);
    const filteredProducts = products.filter(
        p => (category ? p.category === category : true) &&
             (maxPrice ? p.price <= maxPrice : true)
    );
    return (
        <div>
            <div className="flex gap-4 mb-4">
                <CategoryFilter value={category} onChange={setCategory} />
                <PriceFilter value={maxPrice} onChange={setMaxPrice} />
            </div>
            <CartSummary cart= {cart} products={products} setCart={setCart}/>
            <StatusMessage loading={loading} error={error} products={filteredProducts} />
            <ProductList products={filteredProducts} cart={cart} setCart={setCart} />
        </div>
    );
}
