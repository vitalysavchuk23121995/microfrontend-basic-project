import faker from "faker";

const mount = (el) => {
  const cartText = `<div>You have ${faker.random.number()} items in your cart</div>`;

  el.innerHTML = cartText;
};

// Case 1: We are running this file in development in isolation
// We want to immediately render the app into #dev-cart
if (process.env.NODE_ENV === "development") {
  const el = document.querySelector("#dev-cart");

  if (el) {
    mount(el);
  }
}

// Case 2: We are running this file in production or we are running
// it in development but through the container app
export { mount };
