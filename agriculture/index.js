document.addEventListener("DOMContentLoaded", function () {

    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", function () {
            alert("Login functionality will be implemented.");
        });
    }

    if (registerBtn) {
        registerBtn.addEventListener("click", function () {
            alert("Register functionality will be implemented.");
        });
    }


    const products = [
        { id: 1, name: 'Power Drill', category: 'tools', price: 680, description: 'Cordless drill for farm and garden', image: 'images/product1.png' },
        { id: 2, name: 'Seed Pack', category: 'seeds', price: 250 , description: 'Organic seeds for planting', image: 'images/product2.png' },
        { id: 3, name: 'Fertilizer', category: 'fertilizers', price: 150, description: 'Organic fertilizer for crops / Per packet', image: 'images/product3.png' },
        { id: 4, name: 'Shovel', category: 'tools', price: 400, description: 'Durable shovel for gardening', image: 'images/product4.png' },
        { id: 5, name: 'Water Pump', category: 'tools', price: 1000, description: 'Electric water pump for irrigation', image: 'images/product5.png' },
        { id: 6, name: 'Corn Seeds', category: 'seeds', price: 130, description: 'High yield hybrid corn seeds / Per kg', image: 'images/product6.png' },
        { id: 7, name: 'Organic Compost', category: 'fertilizers', price: 170, description: 'Natural compost for healthy soil / Per bag', image: 'images/product7.png' },
        { id: 8, name: 'Sprayer', category: 'tools', price: 300, description: 'Manual sprayer for pesticides', image: 'images/product8.png' },
        { id: 9, name: 'Rice Seeds', category: 'seeds', price: 45, description: 'Premium quality rice seeds / Per kg', image: 'images/product9.png' }
    ];

    const productContainer = document.getElementById("product-list");
    const categorySelect = document.getElementById("category");
    const priceRange = document.getElementById("priceRange");
    const priceRangeValue = document.getElementById("priceRangeValue");


    function renderProducts(productList) {

        if (!productContainer) return;

        productContainer.innerHTML = "";

        productList.forEach(product => {

            const productCard = `
            <div class="col-md-4 mb-4">
                <div class="card h-100">

                    <img src="${product.image}" class="card-img-top">

                    <div class="card-body">

                        <h5>${product.name}</h5>
                        <p>${product.description}</p>

                        <p><b>Price: ₹ ${product.price} </b></p>

                        <button class="btn btn-success add-to-billing"
                        data-id="${product.id}">
                        Add to Billing
                        </button>

                    </div>

                </div>
            </div>
            `;

            productContainer.innerHTML += productCard;

        });

    }


    function filterProducts() {

        const selectedCategory = categorySelect.value;
        const maxPrice = priceRange.value;

        const filteredProducts = products.filter(product =>
            (selectedCategory === "all" || product.category === selectedCategory) &&
            product.price <= maxPrice
        );

        renderProducts(filteredProducts);
        priceRangeValue.textContent = maxPrice;

    }


    if (categorySelect) {
        categorySelect.addEventListener("change", filterProducts);
    }

    if (priceRange) {
        priceRange.addEventListener("input", filterProducts);
    }


    if (productContainer) {

        productContainer.addEventListener("click", function (e) {

            if (!e.target.classList.contains("add-to-billing")) return;

            e.preventDefault();
            e.stopPropagation();

            const button = e.target;

            // Prevent double click
            if (button.disabled) return;
            button.disabled = true;

            const id = parseInt(button.dataset.id);

            const product = products.find(p => p.id === id);

            let cart = JSON.parse(localStorage.getItem("billingCart")) || [];

            cart.push({
                name: product.name,
                price: product.price,
                qty: 1,
                unit: "Kg",
                discount: 0,
                tax: 0
            });

            localStorage.setItem("billingCart", JSON.stringify(cart));

            setTimeout(() => {
                window.location.href = "billing.html";
            }, 200);

        });

    }

    renderProducts(products);

});