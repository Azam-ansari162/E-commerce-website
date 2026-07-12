// this file contains all the code related to our cart
// we have separated this file so that our code looks organised


// now this var can be accessed outside of cart.js
export const cart=[{
    id:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity:2

},
{
    id:"15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity:1

}];

// we're moving related functions together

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
            quantity:1
        })


        }
}