const displayCount = document.getElementById("display");
const addBtn = document.getElementById("add");
const subBtn = document.getElementById("subtract");
const resetBtn = document.getElementById("reset");

let count = 0;

function addOne() {
    count++;
    updateDisplay();
}

function subtractOne() {
    count--;
    updateDisplay();
}

function resetCount() {
    count = 0;
    updateDisplay();
}

function updateDisplay() {
    displayCount.textContent = count;
    displayCount.classList.toggle("negative", count < 0);
}

addBtn.addEventListener("click", addOne);
subBtn.addEventListener("click", subtractOne);
resetBtn.addEventListener("click", resetCount);

const form = document.getElementById("signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const namePreview = document.getElementById("name-preview");
const message = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (name === "") {
        message.textContent = "Please enter your name.";
        message.className = "error";
        return;
    }

    if (!email.includes("@")) {
        message.textContent = "Please enter a valid email.";
        message.className = "error";
        return;
    }

    message.textContent = `Thanks, ${name}! You are signed up.`;
    message.className = "success";

    form.reset();
    namePreview.textContent = "";
});

function showPreview() {
    const name = nameInput.value.trim();

    if (name === "") {
        namePreview.textContent = "";
        return;
    }

    message.textContent = "";
    message.className = "";

    namePreview.textContent = `Hello, ${name}!`;
}

nameInput.addEventListener("input", showPreview);
