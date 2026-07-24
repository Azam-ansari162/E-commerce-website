// this file contains all the code related to our cart
// we have separated this file so that our code looks organised


// now this var can be accessed outside of cart.js

// now we need to figure out how to add these products to the cart

// a cart is basically a list. we could use an array


// each product in an array contains product and quantity


// we need to get the cart from local storage instead of using a default value
export let cart;

loadFromStorage();

export function loadFromStorage(){
    cart=JSON.parse(localStorage.getItem('cart'));


if(!cart){cart=[{
    productId:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity:2,
    deliveryOptionId:'1'

},
{
    productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity:1,
    deliveryOptionId:'2'

}];

}

}









// local storage
// whenever we update the cart we need to save it to local storage
function saveToStorage(){
    localStorage.setItem('cart',JSON.stringify(cart));
}

// we're moving related functions together
// function for add to cart

export function addToCart(productId){
    // to check if prod is in the cart or not
    let matchingItem;
        cart.forEach((cartItem)=>{
            if(productId===cartItem.productId){

                // means product is already in the cart
                matchingItem=cartItem;


            }


        })
        if(matchingItem){
            matchingItem.quantity+=1;
        }
        else{
            // if product is not in the cart
            cart.push({
            productId:productId,
            quantity:1,
            deliveryOptionId:'1'
        })


        }
       
        // after adding to cart
        // update the cart or save it to storage
        saveToStorage();

        
}

// deleting the product

// create a new array
// loop throught the cart
// Add each product to the new array, except for this productId

// adding all the products except the one which we want to delete
export function removeFromCart(productId){
    const newCart=[];
    cart.forEach((cartItem)=>{
        if(cartItem.productId!==productId){
            newCart.push(cartItem);
        }

    })
    cart=newCart;

    // when we remove an item from cart. save it to local storage

    saveToStorage();

    
    

}


export function updateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  const cartQuantityElement = document.querySelector('.js-cart-quantity');

  if (cartQuantityElement) {
    cartQuantityElement.innerHTML = cartQuantity;
  }

  const cartQuantityLinkElement = document.querySelector('.js-cart-quantity-link');

  if (cartQuantityLinkElement) {
    cartQuantityLinkElement.innerHTML = `${cartQuantity} items`;
  }
  return cartQuantity;
}

export function updateQuantity(productId,newQuantity){
    let matchingItem;
    cart.forEach((cartItem)=>{
        if(productId===cartItem.productId){
            matchingItem=cartItem;

        }
        
    })
    if(matchingItem){
        matchingItem.quantity=newQuantity;
    }
    saveToStorage();
}
// updating deliveryOption so that when we click on the product it should modify the Delivery date too

// we wanna know two things to update 

// 1> product ,2> Delivery option

export function updateDeliveryOption(productId,deliveryOptionId){
    let matchingItem;
    cart.forEach((cartItem)=>{
        if(productId===cartItem.productId){
            matchingItem=cartItem;

        }
        
    });
    matchingItem.deliveryOptionId=deliveryOptionId;
    saveToStorage();

}


export function loadCart(func){
  const xhr=new XMLHttpRequest();
  xhr.open('GET','https://supersimplebackend.dev/cart');

  xhr.addEventListener('load',()=>{
    console.log(xhr.response);
    


    // after we load the response we will run amazon.js

    func();
  });

  // .send() is async so it will just send the req but will not wait for a response
  xhr.send();
}
