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
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productPrice').textContent = product.cost;
    
    document.getElementById('mainImage').src = product["img_url"];
}

async function fetchProductFromBackend(id) {
    // Заглушка данных - в реальном проекте здесь будет fetch
    const product = await (await fetch("/product/" + id)).json()
    return product;
}



document.querySelector('.buy-btn').addEventListener('click', async () => {
    if (!isAuthenticated) {
      alert('Пожалуйста, войдите в систему');
      return;
    }

    try {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
    
        if (!productId) {
            return;
        }
        result = await (await fetch("/basket/" + productId, 
            {method: 'POST', headers: {"Authorization": getAuthToken()}})
        ).json()

      
      window.location.href = '/front/basket.html'; // Укажите нужный URL
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Произошла ошибка при добавлении товара');
    }
  });
