// ==========================
// EARTH KISSED RITUAL BUILDER
// ==========================

// ---------- STEP 1 ----------
// Cache elements using getElementById
const ritualForm = document.getElementById("ritual-form");
const ritualInput = document.getElementById("ritual-input");
const ritualList = document.getElementById("ritual-list");
const ritualError = document.getElementById("ritual-error");

// ---------- STEP 2 ----------
// Cache element using querySelector
const ritualTitle = document.querySelector("#ritual-title");

// ---------- STEP 3 ----------
// Browser Object Model (BOM) usage
console.log("Screen width:", window.innerWidth);

if (window.innerWidth < 600) {
    alert("Earth Kissed is best experienced on a larger screen 🌿");
}

// ---------- STEP 4 ----------
// Register event listener for form submission
ritualForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload

    const userText = ritualInput.value.trim();

    // DOM-based validation
    if (userText.length < 3) {
        ritualError.textContent = "Please enter at least 3 characters 🌱";
        ritualInput.style.borderColor = "red"; // style modification
        return;
    }

    ritualError.textContent = "";
    ritualInput.style.borderColor = "";

    addRitualStep(userText);
    ritualInput.value = "";
});

// ---------- STEP 5 ----------
// Event delegation for clicking ritual steps
ritualList.addEventListener("click", function (event) {
    if (event.target.tagName === "LI") {
        event.target.classList.toggle("completed"); // classList usage
    }
});

//-------- STEP 6 ----------//
// Function using createElement + DocumentFragment
function addRitualStep(text) {
    // Create DocumentFragment
    const fragment = document.createDocumentFragment();

    // Create new list item
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = text;

    // Add to fragment then DOM
    fragment.appendChild(li);
    ritualList.appendChild(fragment);

    // Parent → child DOM navigation
    const totalSteps = ritualList.children.length;
    ritualTitle.textContent = `Your Ritual (${totalSteps} steps) 🌿`;
}

