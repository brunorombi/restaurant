import heroImage from "./assets/hero-image.jpg";

const home = (content) => {
    const heroSection = hero();
    const featuresSection = features();
    const hoursSection = hours();

    content.append(heroSection, featuresSection, hoursSection);
}


const hero = () =>{
    const section = document.createElement("section");
    const container = document.createElement("div");
    const title = document.createElement("h1");
    const subtitle = document.createElement("h2");
    const img = document.createElement("img");

    section.classList.add("hero-section");
    
    title.textContent = "Odin's Feast";
    subtitle.textContent = "Food worthy of the gods";
    img.src = heroImage;

    container.append(title, subtitle, img);
    section.appendChild(container);
    
    return section;
}

const features = () => {
    const section = document.createElement("section");
    const title = document.createElement("h2");
    const container = document.createElement("div");

    title.textContent = "Our Specialties";
    container.classList.add("features-container");

    const cardData = [
        {
            icon: "ICONE1",
            title: "TESTE1",
            text: "teste1" 
        },
        {
            icon: "ICONE2",
            title: "TESTE2",
            text: "teste2" 
        },
        {
            icon: "ICONE3",
            title: "TESTE3",
            text: "teste3" 
        }
    ];

    const createCard = (icon, title, text) =>  {
        const card = document.createElement("div");

        const iconElement = document.createElement("p");
        const titleElement = document.createElement("h3");
        const textElement = document.createElement("p");

        iconElement.textContent = icon;
        titleElement.textContent = title;
        textElement.textContent = text;

        card.classList.add("feature-card");
        card.append(iconElement, titleElement, textElement);

        return card;
    }

    cardData.forEach(data => {
        const newCard = createCard(data.icon, data.title, data.text);
        container.appendChild(newCard);
    });

    section.append(title, container);
    return section;
}

const hours = () => {
    const section = document.createElement("section");
    const container = document.createElement("div");
    const title = document.createElement("h2");
    const list = document.createElement("ul");
    
    container.classList.add("hours-container");

    title.textContent = "Opening Hours";

    const data = ["Monday – Friday: 11:00 – 22:00", "Saturday: 12:00 – 23:00", "Sunday: Closed"];

    data.forEach(itemText => {
        const listItem = document.createElement("li");
        listItem.textContent = itemText;

        list.appendChild(listItem);
    });

    container.append(title, list);
    section.appendChild(container);

    return section;
}

export default home;