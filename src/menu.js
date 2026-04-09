const menuPage = () => {
    const menuContent = document.querySelector("#Content");
    const menuTitle = document.createElement("h1");
    menuTitle.textContent="MENU OF MAGIC";

    const breakfast = document.createElement("p");
    breakfast.textContent="French Toast";

    const lunch = document.createElement("p");
    lunch.textContent ="Butter Chicken";

    const dinner = document.createElement("p");
    dinner.textContent="Shrimp Scampi";

    const dessert = document.createElement("p");
    dessert.textContent="Coffee Ice Cream";

    menuContent.appendChild(breakfast);
    menuContent.appendChild(lunch);
    menuContent.appendChild(dinner);
    menuContent.appendChild(dessert);
}

export {menuPage}