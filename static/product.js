// product.js
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        loadProductDetails(productId);
    }
});

async function loadProductDetails(productId) {
    // Эмуляция запроса к бэкенду
    const product = await fetchProductFromBackend(productId);
    
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productDescription').textContent = product.short_description;
    document.getElementById('productPrice').textContent = product.cost;
    
    const specsList = document.getElementById('productSpecs');
    Object.keys(product.params).forEach(spec => {
        const li = document.createElement('p');
        li.textContent = spec + ": " + product.params[spec];
        specsList.appendChild(li);
    });
    
    document.getElementById('mainImage').src = product["img_url"];
}

async function fetchProductFromBackend(id) {
    // Заглушка данных - в реальном проекте здесь будет fetch
    const product = await (await fetch("product.php?id=" + id)).json()
    return product["product"];
}