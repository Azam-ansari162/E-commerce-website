// saving our orders after clicking 'place your order'

export const orders=JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order){
    // unshift adds the order in front of the array 
    // instead of the back
    orders.unshift(order);
    saveToStorage();

}

function saveToStorage(){
    localStorage.setItem('orders',JSON.stringify(orders));
}