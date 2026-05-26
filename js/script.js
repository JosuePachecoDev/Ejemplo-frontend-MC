const pages = document.querySelectorAll(".page");
const pageList = document.querySelector(".page-list");
const onPage = document.querySelector(".on-page");
const drinkDescription = document.querySelector(".drink-description-track");
const earnedPoints = document.querySelectorAll(".earned-points");

const drink25Points = document.getElementById("d25p");
const drink50Points = document.getElementById("d50p");
const drink150Points = document.getElementById("d150p");
const drink200Points = document.getElementById("d200p");
const drink400Points = document.getElementById("d400p");

pageList.addEventListener("mouseenter", () => {
    pages.forEach(li => {
        li.style.borderBottom = "none";
        li.addEventListener("mouseenter", () => {
            li.style.borderBottom = "4px solid #008248";
        });
        li.addEventListener("mouseleave", () => {
            li.style.borderBottom = "none";
        });
    });
});

pageList.addEventListener("mouseleave", () => {
    onPage.style.borderBottom = "4px solid #008248";
});

earnedPoints.forEach(div => {
    div.addEventListener("click", (e) => {
        if (e.currentTarget.id === "d25p") {
            clearStyles(drink50Points, drink150Points, drink200Points, drink400Points);
            drink25Points.classList.add("cant-selected");
            drinkDescription.style.transform = "translateX(0%)";
        } else if (e.currentTarget.id === "d50p") {
            clearStyles(drink25Points, drink150Points, drink200Points, drink400Points);
            drink50Points.classList.add("cant-selected");
            drinkDescription.style.transform = "translateX(-100%)";
        } else if (e.currentTarget.id === "d150p") {
            clearStyles(drink25Points, drink50Points, drink200Points, drink400Points);
            drink150Points.classList.add("cant-selected");
            drinkDescription.style.transform = "translateX(-200%)";
        } else if (e.currentTarget.id === "d200p") {
            clearStyles(drink25Points, drink50Points, drink150Points, drink400Points);
            drink200Points.classList.add("cant-selected");
            drinkDescription.style.transform = "translateX(-300%)";
        } else if (e.currentTarget.id === "d400p") {
            clearStyles(drink25Points, drink50Points, drink150Points, drink200Points);
            drink400Points.classList.add("cant-selected");
            drinkDescription.style.transform = "translateX(-400%)";
        }
    });
});

function clearStyles(elemento1, elemento2, elemento3, elemento4) {
    elemento1.classList.remove("cant-selected");
    elemento2.classList.remove("cant-selected");
    elemento3.classList.remove("cant-selected");
    elemento4.classList.remove("cant-selected");
};

function buttonAlert() {
    alert("Este sitio web NO es una publicación oficial.")
}