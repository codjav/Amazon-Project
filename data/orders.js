export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
    orders.unshift(order);
    saveToStorage();
}

function saveToStorage() {
    localStorage.setItem('orders', JSON.stringify(orders));
}

export function getOrder(orderId) {
    let matchingOrder;

    orders.forEach((orderItem) => {
        if (orderId === orderItem.id) {
            matchingOrder = orderItem;
        }
    });

    return matchingOrder;
}

export function formatTime(orderTime) {
    return new Date(orderTime).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });
}


function orderItem() {
    id: "a35455ff-5a29-443c-be51-12d39a4eb56d"
    orderTime: "2025-12-16T07:11:42.544Z"
    products: [{
        productId:'83d4ca15-0f35-48f5-b7a3-1ea210004f2e', 
        quantity: 3, 
        estimatedDeliveryTime: '2025-12-19T07:11:42.543Z', 
        variation: null
    }]
    totalCostCents: 3186
}
