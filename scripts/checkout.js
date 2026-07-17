// main idea of js -->
// save the data
// generate the HTML
// make it interactive

import {cart,removeFromCart,updateCartQuantity,updateQuantity} from '../data/cart.js';
import { products } from '../data/products.js';
import { formatCurrency } from './utils/money.js';


// to store result

let cartSummaryHTML='';
cart.forEach((cartItem)=>{
    const productId=cartItem.productId;

    // creating var to save the results
    let matchingProduct;

    // searching products array for the full product array
    products.forEach((product)=>{
        if(product.id===productId){
            matchingProduct=product;
        }

    })
    cartSummaryHTML+=
    `
    <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formatCurrency(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">
                    Update
                  </span>
                  <input class="quantity-input js-quantity-input-${matchingProduct.id}" type="text">
                  <span class="save-quantity-link link-primary js-save-link" data-product-id="${matchingProduct.id}">Save</span>
                  <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          `;
          

});
document.querySelector('.js-order-summary').innerHTML=cartSummaryHTML;

updateCartQuantity();

// when we click delete we want to delete the item

// remove the product 
// update the HTML
document.querySelectorAll('.js-delete-link').forEach((link)=>{
    link.addEventListener('click',()=>{

        // now we've the id to delete from the cart
        const productId=link.dataset.productId;
        removeFromCart(productId);
        updateCartQuantity();

        // now we want to update the page when item is deleted

        // use DOM to get the element to remove
        // use .remove() method

        // how do we know which elem to get from the page ?
        // use product id
        const container=document.querySelector(`.js-cart-item-container-${productId}`);
        container.remove();

        


    })

})
document.querySelectorAll('.js-update-link').forEach((link)=>{
  link.addEventListener('click',()=>{
    const productId=link.dataset.productId;
    const container=document.querySelector(`.js-cart-item-container-${productId}`);
    container.classList.add('is-editing-quantity')


    console.log(productId);
  })
})
document.querySelectorAll('.js-save-link').forEach((link)=>{
  link.addEventListener('click',()=>{
    const productId = link.dataset.productId;
    const container = document.querySelector(`.js-cart-item-container-${productId}`);
    const quantityLabel = container.querySelector('.quantity-label');
    const newQuantity = Number(document.querySelector(`.js-quantity-input-${productId}`).value);

    updateQuantity(productId, newQuantity);
    quantityLabel.innerHTML = newQuantity;
    updateCartQuantity();
    container.classList.remove('is-editing-quantity');
  })
})

