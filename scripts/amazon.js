// this takes out cart.js
// importing the variable where we need 'em
// we need to import all of our modules to the top of our file
import {cart} from '../data/cart.js'
import { products } from '../data/products.js';




// we've many products so better to create an array
// saving the data


// the variable 'products' is coming from "data/products.js"

// use the saved data to generate the html

// for combining all the string together create a var
// the benefit for generating the html is we don't have to copy paste html again when we add a new prod

let productsHTML='';
products.forEach((product)=>{
    productsHTML+=`
            <div class="product-container">
                <div class="product-image-container">
                    <img class="product-image"
                    src="${product.image}">
                </div>

                <div class="product-name limit-text-to-2-lines">
                   ${product.name}
                </div>

                <div class="product-rating-container">
                    <img class="product-rating-stars"
                    src="images/ratings/rating-${product.rating.stars * 10}.png">
                    <div class="product-rating-count link-primary">
                    ${product.rating.count}
                    </div>
                </div>

                <div class="product-price">
                    ${(product.priceCents / 100).toFixed(2)}
                </div>

                <div class="product-quantity-container">
                    <select>
                    <option selected value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                    </select>
                </div>

                <div class="product-spacer"></div>

                <div class="added-to-cart js-added-to-cart-${product.id}">
                    <img src="images/icons/checkmark.png">
                    Added
                    
                </div>


                

                <button class="add-to-cart-button button-primary js-add-to-cart"
                data-product-id="${product.id}">
                    Add to Cart
                </button>
                </div>
    `
   
})
/* now we have combined all the html of all the prod */
console.log(productsHTML)



// putting HTML on the page (use DOM)
// selecting the grid which contains all the products
// this would display all our html on the page
document.querySelector('.js-products-grid').innerHTML=productsHTML;


// making it interactive



// now we need to figure out how to add these products to the cart

// a cart is basically a list. we could use an array


// each product in an array contains product and quantity

// using a var to keep track of product's timer message 'Added'

const addedMessageTimeoutIds={};
document.querySelectorAll('.js-add-to-cart').forEach((button)=>{
    button.addEventListener('click',()=>{

        // it's not good to identify prod on the basis of name so give them an unique id

        
        
        
        // adding data attribute to know which prod to add in the cart
        // dataset property gives all the data attributes attached to the elem
        const productId=button.dataset.productId;

       

        // to check if prod is in the cart or not



        // now ,making the cart quantity at the top-right interactive

        // step1 calc the quantity (loop throught the cart and add the quantities)
        // step2 put the quantity on the page
        let matchingItem;
        cart.forEach((item)=>{
            if(productId===item.productId){

                // means product is already in the cart
                matchingItem=item;


            }


        })
        if(matchingItem){
            matchingItem.quantity+=1;
        }
        else{
            // if product is not in the cart
             cart.push({
            productId:productId,
            quantity:1
        })


        }


         // adding the 'Added' message when clicking add to cart fro 2 sec

        //  there will be a problem when we click "Add to cart" rapidly under 2 sec it would not cancel the previous Timer
        // to correct that use a var TimeoutIds
        const addedMessage=document.querySelector(`.js-added-to-cart-${productId}`);
        addedMessage.classList.add('is-visible');

        if(addedMessageTimeoutIds[productId]){

            // clear the timer for this product
            clearTimeout(addedMessageTimeoutIds[productId]);
        }

        // setTimout returns an ID
        
       const timeoutId=setTimeout(()=>{
        addedMessage.classList.remove('is-visible');

       },2000)

       addedMessageTimeoutIds[productId]=timeoutId;



        
        // calc the quantity
        let cartQuantity=0;

        cart.forEach((item)=>{
            cartQuantity+=item.quantity;

        })
        // putting the quantity on the page
        document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;
       

       
       
       
        
    })


})











