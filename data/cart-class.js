class Cart{
    // adding property to a class
    cartItems=undefined;

    // private property by inc # in front
    #localStorageKey=undefined;

    // creating constructor
    // each time we create an object it will run the constructor
    // setup code inside the constructor

    constructor(localStorageKey){

        // 'this' points to the object that we generate
        this.#localStorageKey=localStorageKey;
        this.#loadFromStorage();




    }

    #loadFromStorage=function(){
    this.cartItems=JSON.parse(localStorage.getItem(this.#localStorageKey));


    if(!this.cartItems){
        this.cartItems=[{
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

    };

    saveToStorage(){
    localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItems));
    };

    addToCart(productId){
    // to check if prod is in the cart or not
    let matchingItem;
        this.cartItems.forEach((cartItem)=>{
            if(productId===cartItem.productId){

                // means product is already in the cart
                matchingItem=cartItem;


            }


        })
        if(matchingItem){
            matchingItem.quantity+=1;
        }
        else{
            this.cartItems.push({
            productId:productId,
            quantity:1,
            deliveryOptionId:'1'
        })


        }
       
        
        this.saveToStorage();

        
    };

    removeFromCart(productId){
    const newCart=[];
    this.cartItems.forEach((cartItem)=>{
        if(cartItem.productId!==productId){
            newCart.push(cartItem);
        }

    })
    this.cartItems=newCart;



    this.saveToStorage();

    
    

    };

    updateDeliveryOption(productId,deliveryOptionId){
    let matchingItem;
    this.cartItems.forEach((cartItem)=>{
        if(productId===cartItem.productId){
            matchingItem=cartItem;

        }
        
    });
    matchingItem.deliveryOptionId=deliveryOptionId;
    this.saveToStorage();

    };

    updateCartQuantity() {
    let cartQuantity = 0;

    this.cartItems.forEach((cartItem) => {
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
    };


    updateQuantity(productId,newQuantity){
    let matchingItem;
    this.cartItems.forEach((cartItem)=>{
        if(productId===cartItem.productId){
            matchingItem=cartItem;

        }
        
    })
    if(matchingItem){
        matchingItem.quantity=newQuantity;
    }
    this.saveToStorage();
    };



};






// giving localStorageKey parameters so that both carts load from different keys in localStorage and have different data 
// this generates a new object using a class

// each object we generate from a class is called instance of a class

// parameters for the constructor 

const cart=new Cart('cart-oop');
const businessCart=new Cart('cart-business');







console.log(cart);
console.log(businessCart);

console.log(businessCart instanceof Cart);




























