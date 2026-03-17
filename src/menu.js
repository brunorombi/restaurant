import bruschettaImg from "./assets/bruschetta.jpg";
import capreseImg from "./assets/caprese.jpg";
import garlicBreadImg from "./assets/garlic-bread.jpg";

import pizzaImg from "./assets/margherita-pizza.jpg";
import carbonaraImg from "./assets/carbonara.jpg";
import lasagnaImg from "./assets/lasagna.jpg";
import risottoImg from "./assets/risotto.jpg";

import tiramisuImg from "./assets/tiramisu.jpg";
import pannaCottaImg from "./assets/panna-cotta.jpg";
import gelatoImg from "./assets/gelato.jpg";


const menu = (content) => {
    const startersSection = starters();
    const dishesSection = dishes();
    const dessertsSection = desserts();
    
    content.append(startersSection, dishesSection, dessertsSection);
};

const starters = () => {
    const section = document.createElement("section");
    section.classList.add("menu-section");

    const title = document.createElement("h2");
    title.textContent = "Starters";

    const container = document.createElement("div");
    container.classList.add("menu-container");

    const startersData = [
        {
            name: "Bruschetta",
            description: "Toasted bread topped with fresh tomatoes, garlic, basil, and olive oil.",
            price: "$7",
            img: bruschettaImg
        },
        {
            name: "Caprese Salad",
            description: "Fresh mozzarella, tomatoes, basil, and balsamic glaze.",
            price: "$8",
            img: capreseImg
        },
        {
            name: "Garlic Bread",
            description: "Crispy bread with garlic butter, parsley, and parmesan cheese.",
            price: "$6",
            img: garlicBreadImg
        }
    ];

    startersData.forEach(item => {
        const card = createCard(item);
        container.appendChild(card);
    });

    section.append(title, container);
    return section;
};

const dishes = () => {
    const section = document.createElement("section");
    section.classList.add("menu-section");

    const title = document.createElement("h2");
    title.textContent = "Main Dishes";

    const container = document.createElement("div");
    container.classList.add("menu-container");

    const dishesData = [
        {
            name: "Margherita Pizza",
            description: "Classic pizza with tomato sauce, mozzarella, and fresh basil.",
            price: "$14",
            img: pizzaImg
        },
        {
            name: "Pasta Carbonara",
            description: "Creamy pasta with pancetta, egg yolk, parmesan, and black pepper.",
            price: "$16",
            img: carbonaraImg
        },
        {
            name: "Lasagna",
            description: "Layers of pasta, beef ragu, ricotta cheese, and mozzarella.",
            price: "$17",
            img: lasagnaImg
        },
        {
            name: "Mushroom Risotto",
            description: "Creamy arborio rice cooked with mushrooms and parmesan.",
            price: "$15",
            img: risottoImg
        }
    ];

    dishesData.forEach(item => {
        const card = createCard(item);
        container.appendChild(card);
    });

    section.append(title, container);
    return section;
};


const desserts = () => {
    const section = document.createElement("section");
    section.classList.add("menu-section");

    const title = document.createElement("h2");
    title.textContent = "Desserts";

    const container = document.createElement("div");
    container.classList.add("menu-container");

    const dessertsData = [
        {
            name: "Tiramisu",
            description: "Classic Italian dessert with mascarpone cream, coffee, and cocoa powder.",
            price: "$8",
            img: tiramisuImg
        },
        {
            name: "Panna Cotta",
            description: "Silky vanilla cream dessert topped with berry sauce.",
            price: "$7",
            img: pannaCottaImg
        },
        {
            name: "Italian Gelato",
            description: "Authentic Italian ice cream (chocolate, vanilla, or pistachio).",
            price: "$6",
            img: gelatoImg
        }
    ];

    dessertsData.forEach(item => {
        const card = createCard(item);
        container.appendChild(card);
    });

    section.append(title, container);
    return section;
};

function createCard({ name, description, price, img }) {
    const card = document.createElement("div");
    card.classList.add("menu-card");

    const image = document.createElement("img");
    image.src = img;
    image.alt = name;

    const content = document.createElement("div");
    content.classList.add("menu-card-content");

    const title = document.createElement("h3");
    title.textContent = name;

    const desc = document.createElement("p");
    desc.textContent = description;

    const priceTag = document.createElement("span");
    priceTag.textContent = price;

    content.append(title, desc, priceTag);
    card.append(image, content);

    return card;
}


export default menu;