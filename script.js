
// Select all project cards
const cards = document.querySelectorAll(".project-card");

// Simple project hover interaction
cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {
        card.style.borderColor = "rgba(124, 156, 255, 0.5)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.borderColor = "";
    });

});

console.log("Hazem Portfolio is running!");
