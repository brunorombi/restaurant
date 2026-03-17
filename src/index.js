import "./style.css";
import home from "./home.js";
import menu from "./menu.js";
import about from "./about.js";

const content = document.querySelector("#content");
home(content);

function tagSwtiching(btn) {
    if(btn.textContent === "Home") {
        content.innerHTML = "";
        home(content)
    } else if(btn.textContent === "Menu") {
        content.innerHTML = "";
        menu(content);
    } else {
        content.innerHTML = "";
        about(content);
    }
}

const buttons = document.querySelectorAll(".nav-btn");
console.log(buttons);

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        buttons.forEach(btn => btn.classList.remove("active"));
        tagSwtiching(btn);
        btn.classList.add("active");
    });
});