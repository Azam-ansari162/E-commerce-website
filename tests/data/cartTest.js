// Testing the addToCart function

import { addToCart,cart,loadFromStorage, updateDeliveryOption } from "../../data/cart.js";

describe('test suite: addToCart',()=>{

    // since addToCart() does not return a value we can't compare it by using expect()
    it('adds an existing product to the cart',()=>{
        spyOn(localStorage,'setItem');

        spyOn(localStorage,'getItem').and.callFake(()=>{
            // this function is what we want local item todo
            return JSON.stringify([{
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity:1,
                updateDeliveryOptionId:'1'

            }
                
            ]);

        });

        // and when we reload the cart and the cart will be empty 
        loadFromStorage();


        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        // we start with an empty cart then cart.length will be 0 and after adding a product it should be 1
        expect(cart.length).toEqual(1);

        // this will check how many times localStorage.setitem() was called above
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(2);

    });
    it('adds a new product to the cart',()=>{
        // we will mock setItem too coz we don't actually want to add to localStorage 
        // setItem is replaced with a fake version and the cartItem we are adding for the testing will not be added tot he locaStorage
        // spyOn() records everytime a method is used
        spyOn(localStorage,'setItem');
        // creating mocks
        // we want to mock localStorage and give it a string in this case getItem which is the method
        // we are mocking first so it will return an empty array

        spyOn(localStorage,'getItem').and.callFake(()=>{
            // this function is what we want local item todo
            return JSON.stringify([]);
        });
        console.log(localStorage.getItem('cart'));
        // and when we reload the cart and the cart will be empty 
        loadFromStorage();


        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        // we start with an empty cart then cart.length will be 0 and after adding a product it should be 1
        expect(cart.length).toEqual(1);

        // this will check how many times localStorage.setitem() was called above
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);


    });
})