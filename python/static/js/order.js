const container = document.getElementById('container');
        

        if (!isAuthenticated) {
            container.innerHTML = '<p>Нужна авторизация</p>';
        } else {
            loadOrders();
        }

        async function loadOrders() {
            try {
                const response = await fetch('/order/my', {headers: {"Authorization": getAuthToken()}}); // Ваш URL API для заказов
                
                if (!response.ok) {
                    throw new Error('Ошибка загрузки заказов');
                }
                
                const data = await response.json();
                renderOrders(data);
            } catch (error) {
                container.innerHTML = '<p>Ошибка загрузки заказов: ' + error.message + '</p>';
            }
        }

        function renderOrders(data) {
            if (!data.orders || data.orders.length === 0) {
                container.innerHTML = '<div class="no-orders">У вас пока нет заказов</div>';
                return;
            }

            let html = '<h1>Мои заказы</h1>';
            
            data.orders.forEach(order => {
                html += `
                    <div class="order">
                        <div class="order-header">
                            <div class="order-id">Заказ #${order.order_id}</div>
                            <div class="order-cost">${order.cost} руб.</div>
                        </div>
                        
                        <div class="order-info">
                            <div><strong>Email:</strong> ${order.mail}</div>
                            <div><strong>Адрес:</strong> ${order.address}</div>
                        </div>
                        
                        <table class="product-list">
                            <thead>
                                <tr>
                                    <th>Товар</th>
                                    <th>Количество</th>
                                    <th>Цена за шт.</th>
                                    <th>Стоимость</th>
                                </tr>
                            </thead>
                            <tbody>
                `;
                
                // Добавляем товары заказа
                order.products.forEach(product => {
                    const productTotal = product.count * product.cost;
                    html += `
                        <tr>
                            <td>${product.name} (ID: ${product.product_id})</td>
                            <td>${product.count}</td>
                            <td>${product.cost} руб.</td>
                            <td>${productTotal} руб.</td>
                        </tr>
                    `;
                });
                
                html += `
                            </tbody>
                        </table>
                    </div>
                `;
            });
            
            container.innerHTML = html;
        }

        // Опционально: автоматическое обновление заказов каждые 30 секунд
        // setInterval(loadOrders, 30000);
