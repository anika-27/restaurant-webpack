import { aboutPage } from "./about.js";
import { homePage } from "./home.js";
import { menuPage } from "./menu.js";


homePage();

const wipeHome = document.querySelector("#Content");

const homeButton = document.querySelector("#Home");
const menuButton = document.querySelector("#Menu");
const aboutButton = document.querySelector("#About");

homeButton.addEventListener("click", () => {
    wipeHome.innerHTML="";
    homePage();

})

menuButton.addEventListener("click", () => {
    wipeHome.innerHTML="";
    menuPage();

})

aboutButton.addEventListener("click", () => {
    wipeHome.innerHTML="";
    aboutPage();

})









console.log("Welcome to my restaurant!");

