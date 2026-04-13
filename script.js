// Анимация при скролл
window.addEventListener("scroll", () => {
    document.querySelectorAll(".card").forEach(card => {
        let position = card.getBoundingClientRect().top;
        if (position < window.innerHeight) {
            card.style.opacity = 1;
        }
    });
});

// Обработка формы
document.getElementById("orderForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Заявка отправлена! Мы свяжемся с вами.");
});