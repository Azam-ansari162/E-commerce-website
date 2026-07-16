import { cart } from '../../data/cart.js';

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
}
