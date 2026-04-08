// SELECT ELEMENTS
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cards = document.querySelectorAll(".card");
const loginBtn = document.getElementById("loginBtn");


// 🔍 SEARCH FUNCTION (REUSABLE)
function searchFood() {
    const value = searchInput.value.toLowerCase();

    cards.forEach(card => {
        const title = card.querySelector("h3").innerText.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}


// ✅ Typing search
searchInput.addEventListener("keyup", searchFood);

// ✅ Button click search
searchBtn.addEventListener("click", searchFood);


// 🖱️ LOGIN BUTTON
loginBtn.addEventListener("click", function () {
    alert("Login feature coming soon!");
});


// 🖱️ CARD CLICK
cards.forEach(card => {
    card.addEventListener("click", function () {
        const name = card.querySelector("h3").innerText;
        alert(`Opening ${name} details...`);
    });
});