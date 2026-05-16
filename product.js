const params = new URLSearchParams(window.location.search);

const productId = params.get("id");

const product = products.find((item) => item.id == productId);

const detail = document.getElementById("product-detail");

detail.innerHTML = `

<div class="detail-card">

    <div class="left">

        <img src="${product.image}" alt="product">

    </div>

    <div class="right">

        <h1>${product.name}</h1>

        <h2>${product.price}</h2>

        <p class="description">
            ${product.description}
        </p>

        <div class="info-box">

            <h3>Brand:
              <span>${product.brand}</span>
            </h3>

            <h3>Category:
              <span>${product.category}</span>
            </h3>

            <h3>Color:
              <span>${product.color}</span>
            </h3>

            <h3>Rating:
              <span>${product.rating}</span>
            </h3>

            <h3>Stock:
              <span>${product.stock}</span>
            </h3>

            <h3>Delivery:
              <span>${product.delivery}</span>
            </h3>

        </div>

        <button class="buy-btn">
          Buy Now
        </button>

    </div>

</div>

`;