const heading = document.querySelector("h1");
const list = document.querySelector("ul");
const paragraphs = document.querySelectorAll("p");
const image = document.querySelector("img");

heading.textContent = "JavaScript DOM Exercises";
heading.style.color = "teal";

paragraphs.forEach(function(p) {
    p.style.color = "darkslategray";
});

heading.classList.toggle("highlight");
// heading.classList.remove("highlight");

image.src = "../day-19/images/server-room.jpg";
image.alt = "Our Server Room";

const fats = document.createElement("li");
fats.textContent = "Fats and Oil";

const vitamins = document.createElement("li");
vitamins.textContent = "Vitamins";
list.append(fats, vitamins);

// Mood changer
const button = document.querySelector("button");

const moods = [
    { text: "Feeling Happy 😊", background: "lightyellow", color: "saddlebrown" },
    { text: "Feeling Calm 😌", background: "lightblue", color: "navy" },
    { text: "Feeling Energetic ⚡", background: "mistyrose", color: "darkred" },
    { text: "Feeling Relaxed 🌿", background: "lightgreen", color: "darkgreen" }
];

let moodIndex = 0;

button.addEventListener("click", function() {
    const mood = moods[moodIndex];

    heading.textContent = mood.text;
    heading.style.color = mood.color;
    document.body.style.backgroundColor = mood.background;

    paragraphs.forEach(function(p) {
        p.style.color = mood.color;
    });

    moodIndex = moodIndex + 1;
    if (moodIndex === moods.length) {
        moodIndex = 0;
    }
});