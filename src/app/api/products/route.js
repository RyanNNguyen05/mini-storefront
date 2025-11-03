export async function GET() {
    const products = [
        {id: 'p1', name: 'Laptop', price: 1200, category: 'Electronics', stock: 5},
        {id: 'p2', name: 'Desk Chair', price: 150, category: 'Electronics', stock: 5},
        {id: 'p3', name: 'Phone', price: 900, category: 'Electronics', stock: 5},
        {id: 'p4', name: 'Table', price: 300, category: 'Electronics', stock: 5},
        {id: 'p5', name: 'Headphones', price: 100, category: 'Electronics', stock: 5},
        {id: 'p6', name: 'Sofa', price: 800, category: 'Electronics', stock: 5},
        {id: 'p7', name: 'Shirt', price: 25, category: 'Electronics', stock: 5},
        {id: 'p8', name: 'Jeans', price: 60, category: 'Electronics', stock: 5},
        {id: 'p9', name: 'Jacket', price: 80, category: 'Electronics', stock: 5},
    ];
    return Response.json(products);
}