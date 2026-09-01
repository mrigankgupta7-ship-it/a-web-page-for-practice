setTimeout(() => {
    document.getElementById("intro").classList.add("fade-out");
}, 2000);

setTimeout(() => {
    document.getElementById("intro").style.display = "none";
}, 2600);



let menuButton = document.getElementById("menuButton");
let menu = document.getElementById("menu");

menuButton.addEventListener ("click", () => {

    menu.classList.toggle("show");
})