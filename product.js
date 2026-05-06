let html = "";

products.forEach(
  (product) =>
    (html = `
        <div>
        <p>${product.productName}</p>
        <p>$ {product.currency + }
        </div>
        `),
);

document.getElementById("product-parent").innerHTML;
