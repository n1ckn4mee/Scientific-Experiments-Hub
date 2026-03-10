document.addEventListener("DOMContentLoaded", () => {

console.log("script loaded");

/* ---------------- ТЁМНАЯ ТЕМА ---------------- */

const toggleBtn = document.getElementById("themeToggle");

if (toggleBtn) {

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        toggleBtn.checked = true;
    }

    toggleBtn.addEventListener("change", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }

    });
}


/* ---------------- ФИЛЬТР КАРТОЧЕК ---------------- */

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

if (filterButtons.length > 0) {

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

}


/* ---------------- МОДАЛКА LOGIN ---------------- */

const modal = document.getElementById("authModal");
const openBtn = document.getElementById("openAuth");
const closeBtn = document.getElementById("closeAuth");

if (modal && openBtn && closeBtn) {

    openBtn.onclick = () => {
        modal.style.display = "flex";
    };

    closeBtn.onclick = () => {
        modal.style.display = "none";
    };

    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    };

}


/* ---------------- ПЕРЕКЛЮЧЕНИЕ LOGIN / REGISTER ---------------- */

const switchToRegister = document.getElementById("switchToRegister");
const switchToLogin = document.getElementById("switchToLogin");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

if (switchToRegister && switchToLogin) {

    switchToRegister.onclick = () => {
        loginForm.style.display = "none";
        registerForm.style.display = "block";
    };

    switchToLogin.onclick = () => {
        registerForm.style.display = "none";
        loginForm.style.display = "block";
    };

}


/* ---------------- ПРОВЕРКА ПАРОЛЯ ---------------- */

const password = document.getElementById("regPassword");
const password2 = document.getElementById("regPassword2");
const errorText = document.getElementById("passwordError");

if (registerForm) {

    registerForm.addEventListener("submit", (e) => {

        if (password.value !== password2.value) {

            e.preventDefault();
            errorText.textContent = "Passwords do not match";
            errorText.style.display = "block";
            password2.focus();

        } else {

            errorText.style.display = "none";

        }

    });

}

});