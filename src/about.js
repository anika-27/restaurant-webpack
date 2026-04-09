
const aboutPage = () => {
    const aboutContent = document.querySelector("#Content");
    const aboutTitle = document.createElement("h1");
    aboutTitle.textContent="ABOUT US:";

    const aboutText = document.createElement("p");
    aboutText.textContent="What's the fun in spoiling the surprise. Come and book a reservation to enter a dimension higher than nirvana. Or dont. Your choice."

    aboutContent.appendChild(aboutTitle);
    aboutContent.appendChild(aboutText);
}

export {aboutPage}