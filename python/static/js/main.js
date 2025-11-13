document.addEventListener('DOMContentLoaded', function() {
    fetchFeaturedProducts();
});

async function fetchFeaturedProducts() {
    const products = await (await fetch("/product/all")).json() 
    displayProducts(products);
}

function displayProducts(products) {
    const container = document.getElementById('featuredProducts');
    var i=0;
    products["products"].forEach(product => {
        i++;
        const productCard = `
            <div class="product-card">
                <img src="${product.img_url}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.cost} руб.</p>
                <a href="product.html?id=${product.product_id}">
                    <button class="buy-btn">Подробнее</button>
                </a>
            </div>
        `;
        container.innerHTML += productCard;
    });
}