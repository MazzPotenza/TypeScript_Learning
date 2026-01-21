interface Product {
    readonly id: number,
    name: string,
    price: number,
    category: 'Electronics' | 'Clothing'
}

// Order status type
type OrderStatus = 'Pending' | 'Delivered' | 'Cancelled'; // Literal unions

// order modeling
interface OrderItem { 
    product: Product,
    quantity: number,
}

interface Order {
    readonly id: number,
    items: OrderItem[], //interface inside interface
    totalAmount: number,
    status: OrderStatus
}

// list products
function listProducts(products: Product[]): void {
    products.forEach(product => {
        console.log(`ID: ${product.id}, Name: ${product.name}, Price: ${product.price}, Category: ${product.category}`);
    });
}

// Order management Logic starts here

let orderId = 1

// create a new order
function createOrder(items: OrderItem[]): Order {
    let totalAmount = items.reduce((sum,item) => sum + item.product.price * item.quantity, 0);
    return {
        id: orderId++,
        items,
        totalAmount,
        status: 'Pending'
    };
}

// update order status
function updateOrderStatus(orders: Order[], orderId: number, newStatus: OrderStatus):  Order | undefined {
    let order = orders.find(o => o.id === orderId);
    if (!order) {
        console.error('Order not found');
        return undefined;
    }
    console.log(`Updating order ID ${orderId} status to ${newStatus}`);
    order.status = newStatus;
    return order;
}

// List all orders
function listOrders(orders: Order[]): void {
    orders.forEach(order => {
        console.log(`Order ID: ${order.id}, Status: ${order.status}, Total Amount: ${order.totalAmount}`);
    });
}

// data storage: Store order and product in typed array
let orders: Order[] = [];
let products: Product[] = [];


// Example usage 

// creating Product
let product1: Product = { id: 1, name: 'Laptop', price: 1000, category: 'Electronics' };
let product2: Product = { id: 2, name: 'T-Shirt', price: 20, category: 'Clothing' };
products.push(product1, product2);
console.log("Product List:");
listProducts(products);

// creating Order
let order1 = createOrder([{ product: product1, quantity: 1 }, { product: product2, quantity: 2 }]);
let order2 = createOrder([{ product: product2, quantity: 5 }]);
let order3 = createOrder([{ product: product1, quantity: 3 }]);

orders.push(order1, order2, order3);

// List all orders
console.log("Orders List:");
listOrders(orders);


// Update order status
updateOrderStatus(orders, order1.id, 'Cancelled');
updateOrderStatus(orders, order2.id, 'Delivered');

// List all orders after status update
console.log("Updated Orders List:");
listOrders(orders);