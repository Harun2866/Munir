
console.count("JavaScript Loaded");
console.log("Smart Picks Website Loaded Successfully!");

const categoryCards = document.querySelectorAll(".category-card");

const productCards = document.querySelectorAll(
    ".product-grid .product-card"
);

categoryCards.forEach(function(card) {

    card.addEventListener("click", function() {
console.count("Category Click Event");
        const selectedCategory = card.dataset.category;

        productCards.forEach(function(product) {

            if (product.dataset.category === selectedCategory) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

        console.log("Selected:", selectedCategory);

    });

});
