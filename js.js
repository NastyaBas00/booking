const selects = document.querySelectorAll('.custom-select');

selects.forEach(select => {
    const input = select.querySelector('input');
    const dropdown = select.querySelector('.dropdown');
    const options = dropdown.querySelectorAll('div');

    // відкриття
    input.addEventListener('click', () => {
        document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
        dropdown.style.display = 'block';
    });

    // вибір
    options.forEach(option => {
        option.addEventListener('click', () => {
            input.value = option.textContent;
            dropdown.style.display = 'none';
        });
    });
});

// закриття при кліку поза
document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) {
        document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
    }
});







document.addEventListener('DOMContentLoaded', () => {
    // Елементи кнопок
    const openContactsBtn = document.getElementById('open-contacts');
    const openRatingBtn = document.getElementById('open-rating');
    
    // Елементи самих модальних вікон
    const modalContacts = document.getElementById('modal-contacts');
    const modalRating = document.getElementById('modal-rating');
    
    // Усі кнопки-хрестики для закриття
    const closeButtons = document.querySelectorAll('.modal-close');

    // Функція для відкриття вікна
    function openModal(modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Вимикаємо скрол сторінки при відкритому вікні
    }

    // Функція для закриття вікна
    function closeModal(modal) {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Повертаємо скрол сторінки
    }

    // Прив'язуємо відкриття до кнопок
    if (openContactsBtn) {
        openContactsBtn.addEventListener('click', () => openModal(modalContacts));
    }
    if (openRatingBtn) {
        openRatingBtn.addEventListener('click', () => openModal(modalRating));
    }

    // Прив'язуємо закриття до хрестиків
    closeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const currentModal = e.target.closest('.modal-overlay');
            closeModal(currentModal);
        });
    });

    // Закриття вікна, якщо користувач клікнув на темну область навколо нього
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeModal(e.target);
        }
    });
});








// вхід

document.addEventListener('DOMContentLoaded', () => {
    const loginCard = document.querySelector('.login-card');
    const loginForm = document.querySelector('.login-form');
    const inputs = document.querySelectorAll('.input-group input');

    // 1. Анімація появи форми при завантаженні сторінки
    loginCard.style.opacity = '0';
    loginCard.style.transform = 'translateY(-30px)';
    loginCard.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

    setTimeout(() => {
        loginCard.style.opacity = '1';
        loginCard.style.transform = 'translateY(0)';
    }, 150);

    // 2. Інтерактивна анімація іконок при фокусі на інпути
    inputs.forEach(input => {
        const icon = input.parentElement.querySelector('.input-icon');

        input.addEventListener('focus', () => {
            icon.style.transform = 'scale(1.2) translateY(-2px)';
            icon.style.transition = 'transform 0.2s ease';
        });

        input.addEventListener('blur', () => {
            icon.style.transform = 'scale(1) translateY(0)';
        });
    });

    // 3. Анімація помилки (тремтіння), якщо поля порожні
    loginForm.addEventListener('submit', (e) => {
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
            }
        });

        if (!isValid) {
            e.preventDefault(); // Зупиняємо відправку форми
            
            loginCard.classList.add('shake-animation');
            
            // Видаляємо клас після завершення анімації, щоб її можна було повторити
            setTimeout(() => {
                loginCard.classList.remove('shake-animation');
            }, 500);
        }
    });
});








document.addEventListener('DOMContentLoaded', () => {
    const interactiveBlocks = document.querySelectorAll('.inngo-hero, .feature-card, .inngo-footer-banner');

    interactiveBlocks.forEach(block => {
        // Наведення курсору
        block.addEventListener('mouseenter', () => {
            block.style.transform = 'scale(1.02)';
            
            if (block.classList.contains('feature-card')) {
                block.style.boxShadow = '0 20px 35px rgba(0, 0, 0, 0.15)';
            } else {
                block.style.boxShadow = '0 15px 30px rgba(77, 166, 255, 0.4)';
            }
        });

        block.addEventListener('mouseleave', () => {
            block.style.transform = 'scale(1)';
            
            if (block.classList.contains('feature-card')) {
                block.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.06)';
            } else {
                block.style.boxShadow = '0 8px 24px rgba(77, 166, 255, 0.2)';
            }
        });
    });
});




document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Вивід поточної дати та часу 
    const datetimeTarget = document.querySelector('.header');
    if (datetimeTarget) {
        const timeDisplay = document.createElement('div');
        timeDisplay.id = 'bom-clock';
        timeDisplay.style.cssText = 'font-size: 14px; color: #2f5bd3; font-weight: 600; margin-left: 20px;';
        datetimeTarget.appendChild(timeDisplay);
        
        setInterval(() => {
            const now = new Date();
            timeDisplay.textContent = `📅 ${now.toLocaleDateString()} | ⏰ ${now.toLocaleTimeString()}`;
        }, 1000);
    }

    // 2. Інформація про систему (BOM Navigator) у футер
    const mainContainer = document.querySelector('body');
    if (mainContainer) {
        const footerBOM = document.createElement('footer');
        footerBOM.style.cssText = 'padding: 20px; text-align: center; font-size: 13px; color: #7a7a7a; border-top: 1px solid #e0e0e0; margin-top: 40px;';
        footerBOM.innerHTML = ` <strong>Інформація про систему:</strong> Броузер: ${navigator.userAgent} | Платформа: ${navigator.platform}`;
        mainContainer.appendChild(footerBOM);
    }

    // 3. Кастомні селекти 
    const selects = document.querySelectorAll('.custom-select');
    selects.forEach(select => {
        const input = select.querySelector('input');
        const dropdown = select.querySelector('.dropdown');
        if (!dropdown || !input) return;
        const options = dropdown.querySelectorAll('div');

        input.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
            dropdown.style.display = 'block';
        });

        options.forEach(option => {
            option.addEventListener('click', () => {
                input.value = option.textContent;
                dropdown.style.display = 'none';
            });
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.custom-select')) {
            document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
        }
    });


    
    // 5. Масив об'єктів 
    const dbData = [
        { id: 1, name: "Ibis Jerez De La Frontera Cadiz", price: 3500, desc: "Затишний готель у сонячній Іспанії з басейном.", img: "img/image 1088 (1).png", category: "Іспанія" },
        { id: 2, name: "Citymax Hotel Al Barsha at the Mall", price: 4200, desc: "Сучасний готель у центрі Дубаю поруч з ТРЦ.", img: "img/image 1089.png", category: "ОАЕ" },
        { id: 3, name: "Kaani Grand Seaview", price: 8500, desc: "Розкішний курорт на Мальдівах з видом на океан.", img: "img/image 1090 (2).png", category: "Мальдіви" },
        { id: 4, name: "Hotel Santa Lucia", price: 3100, desc: "Класичний італійський готель на узбережжі Неаполя.", img: "img/image 1091.png", category: "Італія" },
        { id: 5, name: "The Navigator - Solaqua", price: 2900, desc: "Прекрасні апартаменти для сімейного відпочинку в Португалії.", img: "img/image 1094 (1).png", category: "Португалія" },
        { id: 6, name: "Somerset Sukhumvit 71 Bangkok", price: 5100, desc: "Елегантний хмарочос із комфортними номерами в Бангкоку.", img: "img/image 1093 (2).png", category: "Таїланд" }
    ];

    // ГЕНЕРАЦІЯ НА ГОЛОВНІЙ СТОРІНЦІ (index.html)
    const hotelMainGrid = document.querySelector('.main');
    if (hotelMainGrid && window.location.pathname.includes('index.html') || hotelMainGrid && !window.location.pathname.includes('.html')) {
        
        const searchWrapper = document.createElement('div');
        searchWrapper.style.cssText = 'width: 90%; margin: 20px auto; text-align: center;';
        searchWrapper.innerHTML = `
            <input type="text" id="live-search" placeholder="🔍 Швидкий пошук готелю..." style="width: 100%; max-width: 400px; padding: 12px 20px; border-radius: 25px; border: 1.5px solid #2f5bd3; outline: none; font-size: 16px;">
            <div id="stats-box" style="margin-top: 15px; font-weight: bold; color: #2b59c3;"></div>
        `;
        hotelMainGrid.parentNode.insertBefore(searchWrapper, hotelMainGrid);

        function renderHotels(hotelsList) {
            hotelMainGrid.innerHTML = ''; // Очищення
            
            let row = document.createElement('div');
            row.className = 'hotels-row';
            
            hotelsList.forEach((hotel, index) => {
                const cardHTML = `
                    <div class="hotel-card" data-id="${hotel.id}">
                        <img src="${hotel.img}" alt="${hotel.name}" style="cursor:pointer;">
                        <a class="a_hotel" href="hotel.html?id=${hotel.id}"><p>${hotel.name}</p></a>
                        <p style="color: #4da6ff; font-weight: bold; margin-top: 5px;">${hotel.price} грн / ніч</p>
                        <button class="add-to-cart" data-id="${hotel.id}" style="margin-top:10px; background:#2f5bd3; color:white; border:none; padding:8px 15px; border-radius:15px; cursor:pointer; font-weight:bold;">Вибрати</button>
                    </div>
                `;
                row.insertAdjacentHTML('beforeend', cardHTML);
                
                if ((index + 1) % 3 === 0 || index === hotelsList.length - 1) {
                    hotelMainGrid.appendChild(row);
                    row = document.createElement('div');
                    row.className = 'hotels-row';
                }
            });

            const statsBox = document.getElementById('stats-box');
            if (statsBox) {
                const totalAvailable = hotelsList.length;
                const avgPrice = hotelsList.reduce((sum, h) => sum + h.price, 0) / (totalAvailable || 1);
                statsBox.textContent = `Знайдено варіантів: ${totalAvailable} | Середня вартість: ${Math.round(avgPrice)} грн`;
            }
        }

        renderHotels(dbData);

        // 7. ФІЛЬТРАЦІЯ ТА ПОШУК В РЕАЛЬНОМУ ЧАСІ 
        const searchInput = document.getElementById('live-search');
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = dbData.filter(hotel => hotel.name.toLowerCase().includes(query));
            renderHotels(filtered);
        });


        hotelMainGrid.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart')) {
                const id = parseInt(e.target.getAttribute('data-id'));
                const selectedHotel = dbData.find(h => h.id === id);
                
                // Збереження в LocalStorage 
                let cart = JSON.parse(localStorage.getItem('innGoCart')) || [];
                if (!cart.some(item => item.id === id)) {
                    cart.push(selectedHotel);
                    localStorage.setItem('innGoCart', JSON.stringify(cart));
                    alert(`Готель "${selectedHotel.name}" додано до вибраного!`);
                } else {
                    alert("Цей готель вже є у вашому списку вибраного.");
                }
            }
        });
    }


    if (window.location.pathname.includes('hotel.html')) {
        const openContactsBtn = document.getElementById('open-contacts');
        const openRatingBtn = document.getElementById('open-rating');
        const modalContacts = document.getElementById('modal-contacts');
        const modalRating = document.getElementById('modal-rating');
        const closeButtons = document.querySelectorAll('.modal-close');

        function openModal(modal) {
            if(modal) {
                modal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        }

        function closeModal(modal) {
            if(modal) {
                modal.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        }

        if (openContactsBtn) openContactsBtn.addEventListener('click', () => openModal(modalContacts));
        if (openRatingBtn) openRatingBtn.addEventListener('click', () => openModal(modalRating));

        closeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                closeModal(e.target.closest('.modal-overlay'));
            });
        });

        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay')) {
                closeModal(e.target);
            }
        });
    }

    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        const phoneGroup = document.createElement('div');
        phoneGroup.className = 'input-group';
        phoneGroup.innerHTML = `
            <span class="input-icon"></span>
            <input type="text" id="user-phone" placeholder="Номер телефону (наприклад, 0931234567)" required>
        `;
        loginForm.insertBefore(phoneGroup, loginForm.querySelector('.forgot-password-wrapper'));

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            
            const emailInput = loginForm.querySelector('input[type="email"]').value;
            const passwordInput = loginForm.querySelector('input[type="password"]').value;
            const phoneInput = document.getElementById('user-phone').value;
            
            const phoneRegex = /^[0-9]{10}$/;

            if (!emailInput || !passwordInput || !phoneInput) {
                alert("Будь ласка, заповніть всі поля!");
                loginForm.classList.add('shake-animation');
                setTimeout(() => loginForm.classList.remove('shake-animation'), 500);
                return;
            }

            if (!phoneRegex.test(phoneInput)) {
                alert("❌ Неправильний формат телефону! Введіть 10 цифр (наприклад, 0931234567).");
                const phoneField = document.getElementById('user-phone');
                phoneField.style.border = '2px solid red';
                return;
            }

            alert("🎉 Валідація успішна! Вхід виконано.");
            loginForm.reset();
            document.getElementById('user-phone').style.border = 'none';
        });
    }
});
