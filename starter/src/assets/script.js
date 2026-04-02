/* Create an array named products which you will use to add all of your product object literals that you create in the next step. */

/* Create 3 or more product objects using object literal notation 
   Each product should include five properties
   - name: name of product (string)
   - price: price of product (number)
   - quantity: quantity in cart should start at zero (number)
   - productId: unique id for the product (number)
   - image: picture of product (url string)
*/

/* Images provided in /images folder. All images from Unsplash.com
   - cherry.jpg by Mae Mu
   - orange.jpg by Mae Mu
   - strawberry.jpg by Allec Gomes
*/

/* Declare an empty array named cart to hold the items in the cart */

/* Create a function named addProductToCart that takes in the product productId as an argument
  - addProductToCart should get the correct product based on the productId
  - addProductToCart should then increase the product's quantity
  - if the product is not already in the cart, add it to the cart
*/

/* Create a function named increaseQuantity that takes in the productId as an argument
  - increaseQuantity should get the correct product based on the productId
  - increaseQuantity should then increase the product's quantity
*/

/* Create a function named decreaseQuantity that takes in the productId as an argument
  - decreaseQuantity should get the correct product based on the productId
  - decreaseQuantity should decrease the quantity of the product
  - if the function decreases the quantity to 0, the product is removed from the cart
*/

/* Create a function named removeProductFromCart that takes in the productId as an argument
  - removeProductFromCart should get the correct product based on the productId
  - removeProductFromCart should update the product quantity to 0
  - removeProductFromCart should remove the product from the cart
*/

/* Create a function named cartTotal that has no parameters
  - cartTotal should iterate through the cart to get the total of all products
  - cartTotal should return the sum of the products in the cart
*/

/* Create a function called emptyCart that empties the products from the cart */

/* Create a function named pay that takes in an amount as an argument
  - pay will return a negative number if there is a remaining balance
  - pay will return a positive number if money should be returned to customer
*/

/* Place stand out suggestions here (stand out suggestions can be found at the bottom of the project rubric.)*/


/* The following is for running unit tests. 
   To fully complete this project, it is expected that all tests pass.
   Run the following command in terminal to run tests
   npm run test
*/


const products = [
  {
    name: "Cherry",
    price: 2,
    quantity: 0,
    productId: 100,
    image: "images/cherry.jpg"
  },
  {
    name: "Orange",
    price: 3,
    quantity: 0,
    productId: 101,
    image: "images/orange.jpg"
  },
  {
    name: "Strawberry",
    price: 5,
    quantity: 0,
    productId: 102,
    image: "images/strawberry.jpg"
  }
];

let cart = [];
let totalPaid = 0;

function getProductById(productId, list) {
  return list.find(p => p.productId === productId);
}

function addProductToCart(productId) {
  const product = getProductById(productId, products);
  const item = getProductById(productId, cart);

  if (!item) {
    product.quantity = 1;
    cart.push(product);
  } else {
    item.quantity++;
  }
}

function increaseQuantity(productId) {
  const product = getProductById(productId, cart);
  if (product) {
    product.quantity++;
  }
}

function decreaseQuantity(productId) {
  const product = getProductById(productId, cart);
  if (product) {
    product.quantity--;
    if (product.quantity === 0) {
      removeProductFromCart(productId);
    }
  }
}

function removeProductFromCart(productId) {
  const product = getProductById(productId, products);
  if (product) {
    product.quantity = 0;
  }
  cart = cart.filter(p => p.productId !== productId);
}

function cartTotal() {
  return cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
}

function emptyCart() {
  products.forEach(p => p.quantity = 0);
  cart = [];
  totalPaid = 0;
}

function pay(amount) {
  totalPaid += amount;
  const total = cartTotal();
  const difference = totalPaid - total;

  if (difference >= 0) {
    emptyCart();
    totalPaid = 0;
  }

  return difference;
}

module.exports = {
  products,
  cart,
  addProductToCart,
  increaseQuantity,
  decreaseQuantity,
  removeProductFromCart,
  cartTotal,
  pay,
  emptyCart
};

module.exports = {
  products,
  cart,
  addProductToCart,
  increaseQuantity,
  decreaseQuantity,
  removeProductFromCart,
  cartTotal,
  pay, 
  emptyCart,
  /* Uncomment the following line if completing the currency converter bonus */
  // currency
}