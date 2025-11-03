export async function GET() {
    const products = [
        {id: 'p1', name: 'Laptop', price: 1200, category: 'Electronics', stock: 5},
        {id: 'p2', name: 'Desk Chair', price: 150, category: 'Furniture', stock: 3},
        {id: 'p3', name: 'Phone', price: 900, category: 'Electronics', stock: 4},
        {id: 'p4', name: 'Table', price: 300, category: 'Furniture', stock: 3},
        {id: 'p5', name: 'Headphones', price: 100, category: 'Electronics', stock: 2},
        {id: 'p6', name: 'Sofa', price: 800, category: 'Furniture', stock: 6},
        {id: 'p7', name: 'Shirt', price: 25, category: 'Clothing', stock: 7},
        {id: 'p8', name: 'Jeans', price: 60, category: 'Clothing', stock: 11},
        {id: 'p9', name: 'Jacket', price: 80, category: 'Clothing', stock: 9},
    ];
    return Response.json(products);
}