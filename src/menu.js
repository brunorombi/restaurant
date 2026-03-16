const menu = (content) => {
    const startersSection = starters();
    const dishesSection = dishes();
    const dessertsSection = desserts();
    
    content.append(startersSection, dishesSection, dessertsSection);
}

const starters = () => {
    const startersCards = document.createElement("section");
    startersCards.classList.add("starters-cards");

    const starters = [
        {
            name: "Bruschetta",
            description: "Toasted bread topped with fresh tomatoes, garlic, basil, and olive oil.",
            price: "$7",
            img: "assets/bruschetta.jgp"
        },
        {
            name: "Caprese Salad",
            description: "Fresh mozzarella, tomatoes, basil, and balsamic glaze.",
            price: "$8",
            img: "assets/caprese.jpg"
        },
        {
            name: "Garlic Bread",
            description: "Crispy bread with garlic butter, parsley, and parmesan cheese.",
            price: "$6",
            img: "assets/garlic-bread.jpg"
        }
    ];

    starters.forEach(item => {
        const card = createCard(item);
        startersCards.append(card);
    })

    return startersCards;
}


const dishes = () => {
    const mainDishesCards = document.createElement("section");
    mainDishesCards.classList.add("main-dishes-cards");

    const dishes = [
        {
            name: "Margherita Pizza",
            description: "Classic Pizza with tomato sauce, mozzarella, and fresh basil.",
            price: "$14",
            img: "assets/margherita-pizza.jpg"
        },
        {
            name: "Pasta Carbonara",
            description: "Creamy pasta with pancetta, egg yolk, parmesan, and black pepper.",
            price: "$16",
            img: "assets/carbonara.jpg"
        },
        {
            name: "Lasagna",
            description: "Layers of pasta, beef ragu, ricotta cheese, and mozzarella.",
            price: "$17",
            img: "assets/lasagna.jpg",
        },
        {
            name: "Mushroom Risotto",
            description: "Creamy arborio rice cooked with mushrooms, parmesan, and herbs.",
            price: "$15",
            img: "assets/risotto.jpg"
        }
    ];

    dishes.forEach(item => {
        const card = createCard(item);
        mainDishesCards.append(card);
    });

    return mainDishesCards;
}

const desserts = () => {
    const dessertsCards = document.createElement("section");
    dessertsCards.classList.add("desserts-cards");

    const desserts = [
        {
            name: "Tiramisu",
            description: "Classic Italian dessert with mascarpone cream, coffee, and cocoa powder.",
            price: "$8",
            img: "assets/tiramisu.jpg"
        },
        {
            name: "Panna Cotta",
            description: "Silky vanilla cream dessert topped with berry sauce.",
            price: "$7",
            img: "assets/panna-cotta.jpg"
        },
        {
            name: "Italian Gelato",
            description: "Authentic Italian ice cream available in chocolate, vanilla, or pistachio.",
            price: "$6",
            img: "assets/gelato.jpg"
        }
    ];

    desserts.forEach(item => {
        const card = createCard(item);
        dessertsCards.append(card);
    });

    return dessertsCards;
}

function createCard({ name, description, price, img }) {
    const card = document.createElement("div");
    card.classList.add("card");

    const cardTitle = document.createElement("h2");
    cardTitle.textContent = name;

    const cardDescription = document.createElement("p");
    cardDescription.textContent = description;

    const cardPrice = document.createElement("span");
    cardPrice.textContent = price;

    const cardImg = document.createElement("img");
    cardImg.src = img;

    card.append(cardTitle, cardDescription, cardPrice, cardImg)
    
    return card;
}

export default menu;