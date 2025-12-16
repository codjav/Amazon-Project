import { getOrder } from "../data/orders.js";
import { getProduct, loadProducts } from "../data/products.js";

const url = new URL(window.location.href);
const orderId = url.searchParams.get('orderId');
const productId = url.searchParams.get('productId');

loadProducts(renderTrackingHTML);

function renderTrackingHTML() {

    const matchingOrder = getOrder(orderId);
    const {products} = matchingOrder;
    const product = getDeliveryDate(products, productId);

    const matchingProduct = getProduct(productId);


    let trakingHTML = `
        <a class="back-to-orders-link link-primary" href="orders.html">
            View all orders
        </a>

        <div class="delivery-date">
            Arriving on ${getFormatTime(product.estimatedDeliveryTime)}
        </div>

        <div class="product-info">
            ${matchingProduct.name}
        </div>

        <div class="product-info">
            Quantity: ${product.quantity}
        </div>

        <img class="product-image" src="${matchingProduct.image}">

        <div class="progress-labels-container">
            <div class="progress-label">
            Preparing
            </div>
            <div class="progress-label current-status">
            Shipped
            </div>
            <div class="progress-label">
            Delivered
            </div>
        </div>

        <div class="progress-bar-container">
            <div class="progress-bar"></div>
        </div>
    `;

    document.querySelector('.js-order-tracking').innerHTML = trakingHTML;


    function getDeliveryDate(products, productId) {
        let product;
        products.forEach((productItem) => {
            if (productId === productItem.productId) {
                product = productItem;
            }
        });
        return product;
    }
    function getFormatTime(orderTime) {
        return new Date(orderTime).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'short',
            day: 'numeric'
        });
    }
}