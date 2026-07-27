import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";
import { loadFromStorage, cart } from "../../data/cart.js";
import { loadProducts, loadProductsFetch } from "../../data/products.js";



describe('test suite: renderOrderSummary',()=>{

    const productId1="e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
    const productId2='15b6fc6f-327a-4ec4-896f-486349e85a3d';
    // Hooks lets us run some code for each test
    // beforeAll() will run before all of our tests

    beforeAll((done)=>{
        // now that we have added 'done' it will wait until we call done()
        /*loadProducts(()=>{
            // after done() it will go to the next step
            // this will make sure the products load first
            done();
        });
        */

        loadProductsFetch().then(()=>{
            // this will make sure the products load first

            done();

        });
        
        

    });
    // runs the function inside before each of our test
    beforeEach(()=>{
        // mocking localStorage setItem
        spyOn(localStorage,'setItem');

        document.querySelector('.js-test-container').innerHTML=`
        <div class="js-order-summary"></div>
        <div class="js-payment-summary"></div>
        `;

        
        spyOn(localStorage,'getItem').and.callFake(()=>{
            // this function is what we want local item todo
            return JSON.stringify([{
            productId:productId1,
            quantity:2,
            deliveryOptionId:'1'

            },
            {
            productId:productId2,
            quantity:1,
            deliveryOptionId:'2'

            }]);

        });
    
        // and when we reload the cart and the cart will be empty 
        loadFromStorage();
        renderOrderSummary();



    });


    it('displays the cart',()=>{
        

    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2);
    expect(document.querySelector(`.js-product-quantity-${productId1}`).innerText).toContain('Quantity: 2');
    expect(document.querySelector(`.js-product-quantity-${productId2}`).innerText).toContain('Quantity: 1');
    document.querySelector('.js-test-container').innerHTML='';



    });

    it('removes a product',()=>{
   
        

        

        document.querySelector(`.js-delete-link-${productId1}`).click();
        expect(
            document.querySelectorAll('.js-cart-item-container').length
        ).toEqual(1);
        expect(
        document.querySelector(`.js-cart-item-container-${productId1}`)
        ).toEqual(null);
        expect(
        document.querySelector(`.js-cart-item-container-${productId2}`)
        ).not.toEqual(null);

        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual(productId2);
        document.querySelector('.js-test-container').innerHTML='';


    })
});