document.addEventListener("DOMContentLoaded", function () {

    const toggleBtn = document.getElementById("themeToggle");

    // если кнопки нет — просто выходим
    if (!toggleBtn) return;

    // проверка сохранённой темы
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }

    toggleBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });

});
document.addEventListener("DOMContentLoaded", () => {

    // Фильтр
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".card");

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {

            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            const category = this.textContent.trim();

            cards.forEach(card => {
                const badge = card.querySelector(".category-badge").textContent.trim();

                if (category === "All" || badge === category) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

});
