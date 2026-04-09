
const homePage = () => {
    const homeContent = document.querySelector("#Content");
    const homeTitle = document.createElement("h1");
    homeTitle.textContent="ARE YOU PREPARED TO GET A TASTE OF MAGIC";

    const homeText = document.createElement("p");
    homeText.textContent="You might not know you are, but we do. A table, you may call paradise, is waiting for you. Reserve your table to experience the flavor of the divine.";

    homeContent.appendChild(homeTitle);
    homeContent.appendChild(homeText);
}

export {homePage}