const API = "https://fakestoreapi.com/products";

let allProducts = [];
let cartCount = 0;

// Fetch Products
async function fetchProducts() {
  showLoader(true);
  try {
    const res = await fetch(API);
    const data = await res.json();
    allProducts = data;

    renderProducts(data);
    populateCategories(data);

  } catch (err) {
    document.getElementById("error").innerText = "Failed to load products!";
  }
  showLoader(false);
}

// Loader
function showLoader(show) {
  document.getElementById("loader").style.display = show ? "block" : "none";
}

// Render Products
function renderProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card p-2">
          <img src="${p.image}" class="card-img-top">
          <h6>${p.title}</h6>
          <p>$${p.price}</p>
          <p>${p.category}</p>

          <button class="btn btn-primary btn-sm" onclick="showDetails(${p.id})">
            View
          </button>

          <button class="btn btn-success btn-sm" onclick="addToCart()">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });
}

// Categories
function populateCategories(products) {
  const categories = [...new Set(products.map(p => p.category))];
  const select = document.getElementById("category");

  categories.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    select.appendChild(opt);
  });
}

// Filter + Search + Sort
function updateUI() {
  let filtered = [...allProducts];

  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (search) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(search)
    );
  }

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

// Modal Details
function showDetails(id) {
  const product = allProducts.find(p => p.id === id);

  document.getElementById("modalTitle").innerText = product.title;
  document.getElementById("modalDesc").innerText = product.description;
  document.getElementById("modalPrice").innerText = product.price;
  document.getElementById("modalRating").innerText = product.rating.rate;

  new bootstrap.Modal(document.getElementById("productModal")).show();
}

// Cart
function addToCart() {
  cartCount++;
  document.getElementById("cartCount").innerText = cartCount;
}

// Events
document.getElementById("search").addEventListener("input", updateUI);
document.getElementById("category").addEventListener("change", updateUI);
document.getElementById("sort").addEventListener("change", updateUI);

// Init
fetchProducts();