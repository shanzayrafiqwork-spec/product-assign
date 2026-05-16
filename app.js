const container = document.getElementById("products-container");

products.map((product) => {

  container.innerHTML += `

  <div class="card">

      <img src="${product.image}" alt="product">

      <div class="card-body">

          <h2>${product.name}</h2>

          <p class="price">${product.price}</p>

          <p class="desc">
            ${product.description.slice(0, 60)}...
          </p>

          <a href="product.html?id=${product.id}">
              <button>View Details</button>
          </a>

      </div>

  </div>

  `;

});