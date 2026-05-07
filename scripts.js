// Перевіряємо, чи підключився файл
console.log("Файл scripts.js успішно завантажено!");

// Чекаємо, поки завантажиться весь HTML-документ
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Тестова кнопка ---
    const button = document.querySelector(".btn");
    if (button) {
        button.addEventListener("click", () => {
            console.log("Кнопка працює!"); // Замінив alert на console.log, щоб не дратувало
        });
    }

    // --- 2. Бургер-меню ---
    const burgerMenu = document.getElementById('burgerMenu');
    const nav = document.querySelector('.nav');
    
    if (burgerMenu && nav) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }

    // --- 3. Розгортання пункту "Послуги" на телефоні ---
    const mobileServicesBtn = document.getElementById('mobileServicesBtn');
    const navItemPopup = document.querySelector('.nav-item-popup');

    if (mobileServicesBtn && navItemPopup) {
        mobileServicesBtn.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                navItemPopup.classList.toggle('active');
            }
        });
    }

    // --- 4. Закриття меню при кліку на посилання ---
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (link.id !== 'mobileServicesBtn' && window.innerWidth <= 768) {
                burgerMenu.classList.remove('active');
                nav.classList.remove('active');
            }
        });
    });
});