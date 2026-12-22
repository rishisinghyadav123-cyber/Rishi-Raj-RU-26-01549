const toggleBtn = document.getElementById("toggleThemeBtn");

toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    toggleBtn.textContent = document.body.classList.contains("dark-mode")
        ? "Toggle Light Mode"
        : "Toggle Dark Mode";
});