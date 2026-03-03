import faker from "faker";

const mount = (el) => {
  let products = "";

  for (let i = 0; i < 10; i++) {
    const productName = faker.commerce.productName();
    products += `<div>${productName}</div>`;
  }

  el.innerHTML = products;
};

// Case 1: We are running this file in development in isolation
// We want to immediately render the app into #dev-products
if (process.env.NODE_ENV === "development") {
  // assuming the container does not have an element with id of 'dev-products'
  const el = document.querySelector("#dev-products");

  if (el) {
    mount(el);
  }
}

// Case 2: We are running this file in production or we are running
// it in development but through the container app
export { mount };
