// Explore Button

const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function () {

    document.querySelector("#recipes").scrollIntoView({
        behavior: "smooth"
    });

});




// Recipe Data

const recipes = {

    "Pakhala Thali": `
🍚 Pakhala
🥔 Aloo Bhaja
🍆 Baigan Bhaja
🥒 Badi Chura
🌶 Green Chilli
🐟 Fish Fry
🥗 Salad
    `,

    "Chicken Biriyani": `
🍗 Chicken
🍚 Basmati Rice
🧅 Fried Onion
🥚 Egg
🧈 Ghee
🌿 Coriander
🥗 Raita
    `,

    "Rice & Mutton Curry": `
🍚 Steamed Rice
🍖 Mutton Curry
🧅 Onion Salad
🌶 Green Chilli
🥒 Cucumber
🍋 Lemon
    `
};




// Recipe Buttons

const recipeButtons = document.querySelectorAll(".recipe-btn");

recipeButtons.forEach(function(button){

    button.addEventListener("click", function(){

        const recipeName = button.getAttribute("data-recipe");

        alert(
            "🍽 " + recipeName + "\n\nItems Included:\n" 
            + recipes[recipeName]
        );

    });

});




// Smooth Navbar Scroll

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link){

    link.addEventListener("click", function(e){

        e.preventDefault();

        const targetId = this.getAttribute("href");

        document.querySelector(targetId).scrollIntoView({
            behavior: "smooth"
        });

    });

});