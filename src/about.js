const about = (content) => {
    const storySection = story();
    const locationSection = location();
    const contactSection = contact();

    content.append(storySection, locationSection, contactSection);
};

const story = () => {
    const section = document.createElement("section");
    section.classList.add("about-section");

    const container = document.createElement("div");
    container.classList.add("about-container");

    const title = document.createElement("h2");
    title.textContent = "Our Story";

    const text = document.createElement("p");
    text.textContent = `Bella Napoli was founded in 1998 by the Rossi family. Inspired by traditional Italian recipes, our restaurant focuses on fresh ingredients and authentic flavors. For over 20 years, we have served homemade pasta, wood-fired pizzas, and classic Italian desserts in a warm and welcoming atmosphere.`;

    container.append(title, text);
    section.appendChild(container);

    return section;
};

const location = () => {
    const section = document.createElement("section");
    section.classList.add("about-section");

    const container = document.createElement("div");
    container.classList.add("about-container");

    const title = document.createElement("h2");
    title.textContent = "Location";

    const address = document.createElement("p");
    address.textContent = "📍 123 Pasta Street";

    const city = document.createElement("p");
    city.textContent = "São Paulo, Brazil";

    container.append(title, address, city);
    section.appendChild(container);

    return section;
};

const contact = () => {
    const section = document.createElement("section");
    section.classList.add("about-section");

    const container = document.createElement("div");
    container.classList.add("about-container");

    const title = document.createElement("h2");
    title.textContent = "Contact";

    const phone = document.createElement("p");
    phone.textContent = "📞 (11) 1122-3344";

    const email = document.createElement("p");
    email.textContent = "✉ contact@bellanapoli.com";

    container.append(title, phone, email);
    section.appendChild(container);

    return section;
};


export default about;