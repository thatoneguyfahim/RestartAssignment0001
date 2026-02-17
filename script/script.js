
function showHome() {
    document.getElementById("homePage").classList.remove("hidden");
    document.getElementById("productPage").classList.add("hidden");

    document.getElementById("homeBtn").classList.add("text-blue-800", "border-b-2", "border-blue-500");
    document.getElementById("homeBtn").classList.remove("text-gray-500");

    document.getElementById("productBtn").classList.remove("text-blue-800", "border-b-2", "border-blue-500");
    document.getElementById("productBtn").classList.add("text-gray-500");

    fetchHomeData();
}


function fetchHomeData() {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {

            const container = document.getElementById("cardContainer");
            container.innerHTML = "";

            data.slice(0, 3).forEach(product => {

                const card = `
              <div class="bg-white p-6 rounded-lg shadow
                          transform hover:-translate-y-2
                          hover:shadow-2xl
                          transition duration-300 ease-in-out">

                
        <img src="${product.image}" class="w-64 h-72 object-cover">
        <p class="text-sm text-gray-500 bg-blue-400 rounded-lg inline-block">
            ${product.category}
        </p>
        <h2 class="font-semibold text-lg mb-2">
            ${product.title}
        </h2>

        <p class="text-sm text-gray-600 mb-1">
            ${product.price}
        </p>
        <div class="flex justify-center items-center gap-4">       
        <button class="btn btn-outline flex justify-center items-center gap-4">
        <i class="fa-regular fa-eye"></i>
        Details</button>
        <button class="btn btn-primary flex justify-center items-center gap-4">
        <i class="fa-solid fa-cart-shopping"></i>
        Add</button>   
        </div>
    

                

              </div>
            `;

                container.innerHTML += card;
            });

        });
}

function showProduct() {
    document.getElementById("productPage").classList.remove("hidden");
    document.getElementById("homePage").classList.add("hidden");

    document.getElementById("productBtn").classList.add("text-blue-800", "border-b-2", "border-blue-500");
    document.getElementById("productBtn").classList.remove("text-gray-500");

    document.getElementById("homeBtn").classList.remove("text-blue-800", "border-b-2", "border-blue-500");
    document.getElementById("homeBtn").classList.add("text-gray-500");
    loadCats();
    fetchProductData();
}

const loadCats = () => {
    fetch("https://fakestoreapi.com/products/categories")
        .then((res) => res.json())
        .then((json) => displayCat(json));
};
const displayCat = (cats) => {
    const catContainer = document.getElementById("cat-container");
    catContainer.innerHTML = "";
    const allBtnDiv = document.createElement("div");
    allBtnDiv.innerHTML = `
    <button id="cat-btn-all" onclick="loaddetailsCat('all')" 
            class="btn btn-outline btn-primary lesson-btn">
            All
    </button>
  `;
    catContainer.append(allBtnDiv);
    for (let cat of cats) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
                 <button id="cat-btn-${cat}" onclick="loaddetailsCat('${cat}')"  class="btn btn-outline btn-primary lesson-btn">
                  ${cat}
                  </button>
    `;
        catContainer.append(btnDiv);
    }
};

const loaddetailsCat = (category) => {
    const url = `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`;

    if (category === "all") {
        fetchProductData()
    }

    else {
        fetch(url)
            .then((res) => res.json())
            .then((data) => {

                //const clickBtn = document.getElementById(`cat-btn-${cat}`);
                //clickBtn.classList.add("active"); // add active class
                displayDetailsCat(data);
                console.log(data)
            });
    }
};

const displayDetailsCat = (prods) => {
    const productContainer = document.getElementById("prodContainer");
    productContainer.innerHTML = "";
    prods.forEach(product => {
        const card = `
              <div class="bg-white p-6 rounded-lg shadow
                          transform hover:-translate-y-2
                          hover:shadow-2xl
                          transition duration-300 ease-in-out">

                
        <img src="${product.image}" class="w-64 h-72 object-cover">
        <p class="text-sm text-gray-500 bg-blue-400 rounded-lg inline-block">
            ${product.category}
        </p>
        <h2 class="font-semibold text-lg mb-2">
            ${product.title}
        </h2>

        <p class="text-sm text-gray-600 mb-1">
            ${product.price}
        </p>
        <div class="flex justify-center items-center gap-4">       
        <button onclick="loadDetail(${
            product.id})" class="btn btn-outline flex justify-center items-center gap-4">
        <i class="fa-regular fa-eye"></i>
        Details</button>
        <button class="btn btn-primary flex justify-center items-center gap-4">
        <i class="fa-solid fa-cart-shopping"></i>
        Add</button>   
        </div>
              </div>
            `;
        productContainer.innerHTML += card;
    });

};

const loadDetail = async (id) => {
  const url = `https://fakestoreapi.com/products/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayDetails(details);
};
const displayDetails = (product) => {
    const detailsBox = document.getElementById("details-container");
    detailsBox.innerHTML = `
              <div class="bg-white p-6 rounded-lg shadow
                          transform hover:-translate-y-2
                          hover:shadow-2xl
                          transition duration-300 ease-in-out">

                
        <img src="${product.image}" class="w-64 h-72 object-cover">
        <p class="text-sm text-gray-500 bg-blue-400 rounded-lg inline-block">
            ${product.category}
        </p>
        <h2 class="font-semibold text-lg mb-2">
            Title:${product.title}
        </h2>

        <p class="text-sm text-gray-600 mb-1">
            Price:${product.price}
        </p>
        <p class="text-sm text-gray-600 mb-1">
            Description:${product.description}
        </p>
        <p class="text-sm text-gray-600 mb-1">
            Rating: ${product.rating.rate} & Count: ${product.rating.count}
        </p>
        <div class="flex justify-center items-center gap-4">       
        <button class="btn btn-outline flex justify-center items-center gap-4">
        <i class="fa-regular fa-eye"></i>
        Buy Now</button>
        <button class="btn btn-primary flex justify-center items-center gap-4">
        <i class="fa-solid fa-cart-shopping"></i>
        Add to cart</button>   
        </div>
        </div>
            `;
    document.getElementById("prod-modal").showModal();
};
const urlCat = "https://fakestoreapi.com/products/categories"
const urlByCat = "https://fakestoreapi.com/products/category/${category}"

function fetchProductData() {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {

            const container = document.getElementById("prodContainer");
            container.innerHTML = "";

            data.forEach(product => {
                const card = `
              <div class="bg-white p-6 rounded-lg shadow
                          transform hover:-translate-y-2
                          hover:shadow-2xl
                          transition duration-300 ease-in-out">

                
        <img src="${product.image}" class="w-64 h-72 object-cover">
        <p class="text-sm text-gray-500 bg-blue-400 rounded-lg inline-block">
            ${product.category}
        </p>
        <h2 class="font-semibold text-lg mb-2">
            Title:${product.title}
        </h2>

        <p class="text-sm text-gray-600 mb-1">
            Price:${product.price}
        </p>
        <p class="text-sm text-gray-600 mb-1">
            Description:${product.description}
        </p>
        <p class="text-sm text-gray-600 mb-1">
            Rating: ${product.rating.rate} & Count: ${product.rating.count}
        </p>
        <div class="flex justify-center items-center gap-4">       
        <button onclick="loadDetail(${
            product.id})" class="btn btn-outline flex justify-center items-center gap-4">
        <i class="fa-regular fa-eye"></i>
        Details</button>
        <button class="btn btn-primary flex justify-center items-center gap-4">
        <i class="fa-solid fa-cart-shopping"></i>
        Add to Cart</button>   
        </div>
              </div>
            `;

                container.innerHTML += card;
            });

        });
}

// Load home by default
showHome();
fetchHomeData();