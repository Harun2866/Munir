console.log("Smart Picks Website Loaded Successfully!");

const categoryCards = document.querySelectorAll(".category-card");

const productCards = document.querySelectorAll(
    ".product-grid .product-card"
);

const showAllButton = document.querySelector("#showAllProducts");

// Category Filtering

categoryCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const selectedCategory = card.dataset.category;

        productCards.forEach(function(product) {

            if (product.dataset.category === selectedCategory) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

        showAllButton.classList.remove("active");

        document.querySelector("#products").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// Show All Products

showAllButton.addEventListener("click", function() {

    productCards.forEach(function(product) {
        product.style.display = "block";
    });

    showAllButton.classList.add("active");

    console.log("Showing All Products");

});
