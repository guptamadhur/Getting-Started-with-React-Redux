import { handleResponse, handleError } from "./apiUtils";
const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3200";
const mock = !import.meta.env.VITE_API_URL;
function endpoint(id) {
  return baseUrl + (mock ? "/products" + (id ? "/" + id : "") : "/product");
}

export function getProducts() {
  return fetch(mock ? endpoint() : baseUrl + "/product/all")
    .then(handleResponse)
    .catch(handleError);
}

export function saveProduct(product) {
  return fetch(endpoint(product.id), {
    method: product.id ? "PUT" : "POST", // POST for create, PUT to update when id already exists.
    headers: { "content-type": "application/json" },
    body: JSON.stringify(product),
  })
    .then(handleResponse)
    .catch(handleError);
}

export function deleteProduct(productId) {
  return fetch(endpoint(productId), {
    method: "DELETE",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: productId }),
  })
    .then(handleResponse)
    .catch(handleError);
}
