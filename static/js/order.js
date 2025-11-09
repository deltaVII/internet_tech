        // Конфигурация типов заказа
        const orderTypes = {
            retail: { discount: 0, minQty: 1, maxQty: 999 },
            micro: { discount: 10, minQty: 10, maxQty: 999 },
            wholesale: { discount: 40, minQty: 50, maxQty: 999 }
        };

        var tvData = {
            "cost": 0,
            "name": "...",
        };
        // Элементы DOM
        const elements = {
            tvInfo: document.getElementById('tv-info'),
            quantity: document.getElementById('quantity'),
            type: document.getElementById('type'),
            finalPrice: document.getElementById('final-price'),
            quantityError: document.getElementById('quantity-error')
        };

        // Инициализация формы
        function initForm() {
            loadTvInfo();
            updateValidationRules();
            calculatePrice();
            
            // Обработчики событий
            elements.quantity.addEventListener('input', calculatePrice);
            elements.type.addEventListener('change', function() {
                updateValidationRules();
                calculatePrice();
            });
        }

        // Загрузка информации о телевизоре
        async function loadTvInfo() {
            // Имитация загрузки с бэкенда
            response = await fetch(`product.php?id=${(new URLSearchParams(window.location.search)).get('id')}`)
            tvData = (await (response).json())["product"]
            if (response.status === 404)
            {
                alert("404 ничего не найдено")
            }
            elements.tvInfo.innerHTML = `
                <strong>${tvData.name}</strong><br>
                Базовая цена: ${tvData.cost} руб.
            `;
            calculatePrice();
        }

        // Обновление правил валидации
        function updateValidationRules() {
            const selectedType = elements.type.value;
            const rules = orderTypes[selectedType];
            
            elements.quantity.min = rules.minQty;
            elements.quantity.max = rules.maxQty;
            elements.quantity.value = Math.max(rules.minQty, elements.quantity.value);
            
            updateQuantityError();
        }

        // Обновление сообщения об ошибке количества
        function updateQuantityError() {
            const quantity = parseInt(elements.quantity.value);
            const rules = orderTypes[elements.type.value];
            
            if (quantity < rules.minQty || quantity > rules.maxQty) {
                elements.quantityError.textContent = 
                    `Для выбранного типа заказа количество должно быть от ${rules.minQty} до ${rules.maxQty}`;
                elements.quantityError.classList.remove('hidden');
            } else {
                elements.quantityError.classList.add('hidden');
            }
        }

        // Расчет итоговой цены
        function calculatePrice() {
            const quantity = parseInt(elements.quantity.value) || 0;
            const selectedType = elements.type.value;
            const rules = orderTypes[selectedType];
            
            updateQuantityError();
            
            const discount = rules.discount;
            const total = quantity * tvData.cost * (1 - discount/100);
            
            elements.finalPrice.textContent = 
                `${total.toFixed(2)} руб. (скидка ${discount}%, ${quantity} шт.)`;
        }

        // Инициализация при загрузке страницы
        document.addEventListener('DOMContentLoaded', initForm);