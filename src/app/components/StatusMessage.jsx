'use client';
export default function StatusMessage({ loading, error, products }) {
    if (loading) return <p>Loading products...</p>;
    if (error) return <p className="text-red-500">Error loading products.</p>
    return null;
}