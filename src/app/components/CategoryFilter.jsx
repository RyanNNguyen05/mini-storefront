'use client';
export default function CategoryFilter({ value, onChange }) {
    return (
        <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        calssName="border p-2 rounded"
        >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Clothing">Clothing</option>
        </select>
    );
}