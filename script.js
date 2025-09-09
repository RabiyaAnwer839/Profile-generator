let names = ["Rabiya", "Areeba", "Zoya", "Laiba", "Fatima", "Sana"];
let roles = ["Web Developer", "UI/UX Designer", "Frontend Developer", "Graphic Designer"];
let locations = ["Lahore", "Karachi", "Islamabad", "Multan", "Rawalpindi", "Faisalabad"];
let el = document.querySelector(".btn");
el.addEventListener("click", function()
{
    alert("New profile added!")
})

let button = document.querySelector(".btn");
let cardContainer = document.querySelector(".card-container");
button.addEventListener("click", function() {
    alert("New profile added!");
    createCard(); 
});

function createCard() {
    let randomName = names[Math.floor(Math.random() * names.length)];
    let randomRole = roles[Math.floor(Math.random() * roles.length)];
    let randomLocation = locations[Math.floor(Math.random() * locations.length)];

    // 2. Create card element
    let card = document.createElement("div");
    card.classList.add("card");

    // 3. Add content
    card.innerHTML = `
        <h2>${randomName}</h2>
        <p>${randomRole}</p>
        <p>${randomLocation}</p>
    `;


    cardContainer.appendChild(card);
}



