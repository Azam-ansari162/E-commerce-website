import { cart,updateCartQuantity } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import {formatCurrency} from '../utils/money.js';


// calc the porduct cose
// steps

// loop thr the cart
// for each product, price * quantity
// Add everything together
export function renderPaymentSummary(){
    let productPriceCents=0;
    let shippingPriceCents=0;
    cart.forEach((cartItem)=>{
        const product=getProduct(cartItem.productId);
        productPriceCents+=product.priceCents * cartItem.quantity;

        // now calc the shipping cost
        const deliveryOption=getDeliveryOption(cartItem.deliveryOptionId);
        shippingPriceCents+=deliveryOption.priceCents;




    });
    const totalBeforeTax=productPriceCents+shippingPriceCents;
    const taxCents=totalBeforeTax*0.1;
    const totalCents=totalBeforeTax+taxCents;


    // storing the HTML
    const paymentSummaryHTML=`
    <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${updateCartQuantity()}):</div>
            <div class="payment-summary-money">
            $${formatCurrency(productPriceCents)}}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">
            $${formatCurrency(shippingPriceCents)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforeTax)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(totalCents)}</div>
          </div>

          <button class="place-order-button button-primary js-place-order">
            Place your order
          </button>
    `;
    document.querySelector('.js-payment-summary').innerHTML=paymentSummaryHTML;
    document.querySelector('.js-place-order').addEventListener('click',()=>{
      // when we click this button we gonna make a req 
      // to the backend to create the prder
      fetch('https://supersimplebackend.dev/orders',{
        // POST = create smt, it lets us send data tot he backend
        method:'POST',
        // headers gives the backend more info about our req
        headers:{
          'Content-Type':'application/json'

        },
        // we can't send an object directly. 
        // we need to convert it inot a json string
        body:JSON.stringify({
          cart: cart
        })
      });
      // we need to send some data to the backend 
      // in order to create an order

      // in this case we gonna send our cart
      // to send data in a req 
      // we need to use a different type fo request

      // there are 4 tupes of req
      // GET = get smt from the backend
      // POST = create smt, it lets us send data tot he backend


      // PUT = update smt
      // DELETE = delete smt


    });
}


