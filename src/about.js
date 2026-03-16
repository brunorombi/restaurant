const about = (content) => {
    const storySection = story();
    const locationSection = location();
    const contactSection = contact();

    content.append(storySection, locationSection, contactSection);
}

const story = () => {
    const storySection = document.createElement("section");
    storySection.classList.add("story-section");

    const h1 = document.createElement("h1");
    h1.textContent = "Our Story";

    const p = document.createElement("p");
    p.textContent = `
    Bella Napoli was founded in 1998 by the Rossi family
    Inspired by traditional Italian recipes, our restaurant
    focuses on fresh ingredients and authentic flavors.

    For over 20 years we have served homemade pasta,
    wood-fired pizzas, and classic Italian desserts
    in a warm and welcoming atmosphere.`

    storySection.append(h1, p);
    return storySection;
}

const location = () => {
    const locationSection = document.createElement("section");
    locationSection.classList.add("location-section");

    const h2 = document.createElement("h2");
    h2.textContent = "📍 123 Pasta Street";

    const p = document.createElement("p");
    p.textContent = "São Paulo, Brazil";

    locationSection.append(h2, p);
    return locationSection;
}

const contact = () => {
    const contactSection = document.createElement("section");
    contactSection.classList.add("contact-section");

    const phone = document.createElement("p");
    phone.textContent = "📞 (11) 1122-3344";

    const email = document.createElement("p");
    email.textContent = "✉ contact@bellanapoli.com";

    contactSection.append(phone, email);
    return contactSection;
}

export default about;