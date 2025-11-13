const container = document.getElementById('container');
        
        // Заглушка проверки авторизации

        if (!isAuthenticated()) {
            container.innerHTML = '<p>Нужна авторизация</p>';
        } else {
            loadBasket();
        }

        async function loadBasket() {
            try {
                const response = await fetch('/basket/my', {headers: {"Authorization": getAuthToken()}}); 
                const basket = await response.json();
                
                renderBasket(basket);
            } catch (error) {
                container.innerHTML = 'Ошибка загрузки корзины';
            }
        }

        function renderBasket(basket) {
            if (!basket.basket || basket.basket.length === 0) {
                container.innerHTML = '<p>Корзина пуста</p>';
                return;
            }

            let html = '';
            basket.basket.forEach(item => {
                html += `
                    <div class="product" data-id="${item.product_id}">
                        <div>
                            <h3>${item.product_name}</h3>
                            <p>Количество: ${item.count}</p>
                            <p>Цена: ${item.cost} руб.</p>
                        </div>
                        <div class="button-con">
                            <button onclick="addProduct(${item.product_id})">Добавить еще</button>
                            <button onclick="removeProduct(${item.product_id})">Удалить один</button>
                        </div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        async function addProduct(productId) {
            try {
                const response = await fetch('/basket/'+productId, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        "Authorization": getAuthToken()
                    },
                });

                if (response.ok) {
                    loadBasket();
                }
            } catch (error) {
                console.error('Ошибка добавления товара:', error);
            }
        }

        async function removeProduct(productId) {
            try {
                const response = await fetch('/basket/'+productId, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        "Authorization": getAuthToken()
                    },
                });

                if (response.status === 409) {
                    // Удаляем товар из интерфейса при конфликте
                    document.querySelector(`[data-id="${productId}"]`).remove();
                } else if (response.ok) {
                    loadBasket();
                }
            } catch (error) {
                console.error('Ошибка удаления товара:', error);
            }
        }



async function submitOrder(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;

    try {
        const response = await fetch('/order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                        "Authorization": getAuthToken()
            },
            body: JSON.stringify({
                mail: email,
                address: address
            })
        });

        if (response.ok) {
            alert('Заказ успешно оформлен!\nC вами свяжутся по указаной почте');
            window.location.href = '/front/order.html';
        } else {
            alert('Ошибка при оформлении заказа');
        }
    } catch (error) {
        console.error('Ошибка:', error);
        alert('Ошибка при отправке заказа');
    }
}
