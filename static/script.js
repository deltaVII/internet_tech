document.addEventListener('DOMContentLoaded', function() {
    // Эмуляция получения данных с бэкенда
    fetchFeaturedProducts();
});

async function fetchFeaturedProducts() {
    // В реальном проекте здесь был бы fetch к API
    const products = await (await fetch("products.php")).json() /*
        {
            id: 1,
            title: "Samsung QLED 4K",
            price: 89999,
            image: "tv1.jpg",
            description: "55-дюймовый QLED телевизор с HDR"
        },
        {
            id: 2,
            title: "LG OLED CX",
            price: 129999,
            image: "tv2.jpg",
            description: "Премиальный OLED телевизор с AI ThinQ"
        },
        {
            id: 3,
            title: "Sony Bravia XR",
            price: 159999,
            image: "tv3.jpg",
            description: "Телевизор с процессором Cognitive Processor XR"
        },
        {
            id: 4,
            title: "LG 123OLED CX",
            price: 129999,
            image: "tv2.jpg",
            description: "Премиальный OLED телевизор с AI ThinQ"
        },
        {
            id: 5,
            title: "LG OL4124ED CX",
            price: 129999,
            image: "tv2.jpg",
            description: "Премиальный OLED телевизор с AI ThinQ"
        },
        {
            id: 6,
            title: "LG OLE6787D CX",
            price: 129999,
            image: "tv2.jpg",
            description: "Премиальный OLED телевизор с AI ThinQ"
        },
        {
            id: 7,
            title: "LG OLE6787D CX",
            price: 129999,
            image: "tv2.jpg",
            description: "Премиальный OLED телевизор с AI ThinQ"
        },
    ];*/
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
                <p>${product.short_description}</p>
                <p class="price">${product.cost} руб.</p>
                <a href="product.html?id=${product.id}">
                    <button class="buy-btn">Подробнее</button>
                </a>
            </div>
        `;
        container.innerHTML += productCard;
    });
}