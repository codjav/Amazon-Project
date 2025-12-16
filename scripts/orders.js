import {orders, formatTime, getOrder, addOrder} from '../data/orders.js';
import { formatcurrency } from './utils/money.js';
import { getProduct, loadProducts } from '../data/products.js';


loadProducts(renderOrderSummaryHTML);


function renderOrderSummaryHTML(){

    let ordersSummaryHTML = '';

    orders.forEach((orderItem) => {
        const {orderTime, totalCostCents, id} = orderItem;

        ordersSummaryHTML += `
            <div class="order-container">
            
            <div class="order-header">
                <div class="order-header-left-section">
                <div class="order-date">
                    <div class="order-header-label">Order Placed:</div>
                    <div>${formatTime(orderTime)}</div>
                </div>
                <div class="order-total">
                    <div class="order-header-label">Total:</div>
                    <div>$${formatcurrency(totalCostCents)}</div>
                </div>
                </div>

                <div class="order-header-right-section">
                <div class="order-header-label">Order ID:</div>
                <div>${id}</div>
                </div>
            </div>

            <div class="order-details-grid">
            ${orderProductHTML(id)}
            </div>
            </div>
        `
    })

    function orderProductHTML(orderId) {
        
        const order = getOrder(orderId);
        const orderProducts = order.products;

        let orderProductsHTML = '';

        orderProducts.forEach((productItem) => {
            const {productId, estimatedDeliveryTime, quantity} = productItem;

            const matchingProduct = getProduct(productId);

            orderProductsHTML += `
                <div class="product-image-container">
                <img src="${matchingProduct.image}">
                </div>

                <div class="product-details">
                <div class="product-name">
                    ${matchingProduct.name}
                </div>
                <div class="product-delivery-date">
                    Arriving on: ${formatTime(estimatedDeliveryTime)}
                </div>
                <div class="product-quantity">
                    Quantity: ${quantity}
                </div>
                <button class="buy-again-button button-primary js-buy-again-button" data-product-id="${matchingProduct.id}">
                    <img class="buy-again-icon" src="images/icons/buy-again.png">
                    <span class="buy-again-message">Buy it again</span>
                </button>
                </div>

                <div class="product-actions">
                <a href="tracking.html?orderId=${orderId}&productId=${productId}">
                    <button class="track-package-button button-secondary">
                    Track package
                    </button>
                </a>
                </div>
            `
        });

        return orderProductsHTML;
    }

    document.querySelector('.js-orders-grid').innerHTML = ordersSummaryHTML;

    orderAgain();

    // document.querySelectorAll('.js-buy-again-button').forEach((link) => {
    //     link.addEventListener('click', async () => {
    //         try {
    //             const productId = link.dataset.productId;

    //             const response = await fetch('https://supersimplebackend.dev/orders', {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/json'
    //                 },
    //                 body: JSON.stringify({
    //                     cart: {
    //                         productId: productId,
    //                         quantity: 1,
    //                         deliveryOptionId: '1'
    //                     }
    //                 })
    //             });

    //             const order = await response.json();
    //             addOrder(order);
                
    //             loadProducts(renderOrderSummaryHTML);

    //         } catch(error) {
    //             console.log('Unexpected error. Try again later.')
    //         }
    //     })
    // })

    function orderAgain() {
        document.querySelectorAll('.js-buy-again-button').forEach((link) => {
            link.addEventListener('click', async () => {

                try {
                    const productId = link.dataset.productId;
                    const response = await fetch('https://supersimplebackend.dev/orders', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            cart: [{
                                productId: productId,
                                quantity: 1,
                                deliveryOptionId: '1'
                            }]
                        })
                    });
            
                    const order = await response.json();
                    addOrder(order);

                    loadProducts(renderOrderSummaryHTML);
        
                } catch(error) {
                    console.log('Unexpected error. Try again later.')
                }
            })
        })
    }
}