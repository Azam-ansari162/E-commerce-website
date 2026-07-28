import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js"
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/cart-class.js';
// import '../data/backend-practise.js';

// Promise.all() helps us run multiple promises at the same time




// async await
// async makes a function return a promise
async function loadPage(){
    // async await uses try catch to handle errors
    try{

        // manually creating an error
        // throw 'error1';


        //console.log('load page');

        // now, loading the products from the backend
        /*loadProductsFetch().then(()=>{
        //one way to wait it to finish is use .then(()=>{});
        // instead of using .then() use await

    });*/

        // await only works inside async
        await loadProductsFetch();



        // we want to wait for this promise to finish before going to the next line
        // now we have loaded the cart
        const value=await new Promise((resolve,reject)=>{
            // throw 'error2'; lets us create our own error 
        // once loadCart is finished it will run the func inside
        // which will call resolve and move to 3rd step
        loadCart(()=>{
            // reject('error3'); creates an error in the future
            resolve('value3');
        });

    });
        
    } catch(error){
        console.log('Unexpected error. Please try again later.');
        
    }

    

    // now, we will render the page
    renderOrderSummary();
    renderPaymentSummary();




    //return 'value2'; // gets converted to resolve('value2');
    // the return value will be saved in a para in the next step

}
// coz async returns a promise 
// we can add a next step to this promise
loadPage()/*.then((value)=>{
    console.log('next step');
    console.log(value);

})*/

// Promise.all([
//     /*new Promise((resolve)=>{
//     // 1st step is to load products
//     // this is async code
//     // when the products are finished loading, it will run the function inside
//         loadProductsFetch(()=>{
//         // after loading the products call resolve to move to the 2nd step
//         // resolve makes it go to the next step
//         resolve('value1');

//         // whatever is given to resolve is saved inside .then()

//         })
    

//     })*/

//         // fetch makes our code look cleaner by returning a promise 
//         // we don't need to write extra code

//         /*loadProductsFetch()   ,
//         new Promise((resolve)=>{
//         // once loadCart is finished it will run the func inside
//         // which will call resolve and move to 3rd step
//         loadCart(()=>{
//             resolve();
//         });
        

//     })*/


// ]).then(()=>{
//     renderOrderSummary();
//     renderPaymentSummary();

// });




// Promise is a built-in class
// similar to done()
// it runs the inner function immediately
// resolve helps us control when to go to the next step


/*
new Promise((resolve)=>{
    // 1st step is to load products
    // this is async code
    // when the products are finished loading, it will run the function inside
    loadProducts(()=>{
        // after loading the products call resolve to move to the 2nd step
        // resolve makes it go to the next step
        resolve('value1');

        // whatever is given to resolve is saved inside .then()

    })
    

}).then((value)=>{
    console.log(value); // o/p 'value1'
    // 2nd step is to load cart

    // next step
    // using resolve inside .then()
    return new Promise((resolve)=>{
        // once loadCart is finished it will run the func inside
        // which will call resolve and move to 3rd step
        loadCart(()=>{
            resolve();
        });

    });
    

}).then(()=>{
    // 3rd step is to render the page

    


});
*/


// if we have lots of callback,our code will become more and more nested
// Multiple callbacks cause a lot of nesting
// promises solve this problem by flattening our code


/*
loadProducts(()=>{
    loadCart(()=>{
        
    });
    

});
*/


