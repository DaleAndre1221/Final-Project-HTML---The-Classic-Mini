// Homepage flip card interaction
document.querySelectorAll(".home-flip-container").forEach((card) => 
    {card.addEventListener("click", () => {
     card.classList.toggle("hover");
    });
});