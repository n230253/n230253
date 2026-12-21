/* CAMPUSBITE - APPLICATION SETTINGS */

const HUB = {
    title: "RGUKT CampusBite",
    tax: 0.05,
    offer: 0.10
};

let basket = [];


/* MODULE 1: VARIABLES AND SCOPE */

function showScopeDetails() {

    var campus = "RGUKT";
    let selectedMeal = "Chicken Biryani";
    const mealCost = 150;

    function getAmount() {
        return mealCost * 2;
    }

    if (true) {
        let offerAmount = 30;
        const taxAmount = 5;

        console.log("Offer:", offerAmount);
        console.log("Tax:", taxAmount);
    }

    function nestedScope() {
        const message = "Nested function can access its outer scope.";

        function printMessage() {
            console.log(message);
        }

        printMessage();
    }

    nestedScope();

    document.getElementById("scopeResult").innerHTML =
        `<strong>Campus:</strong> ${campus}<br>
         <strong>Meal:</strong> ${selectedMeal}<br>
         <strong>Price:</strong> ₹${mealCost}<br>
         <strong>Quantity:</strong> 2<br>
         <strong>Calculated Amount:</strong> ₹${getAmount()}`;

}


/* MODULE 2: JAVASCRIPT FUNCTIONS */

// Declaration

function getFoodAmount(price, count) {
    return price * count;
}

function testDeclaration() {

    const amount = getFoodAmount(120, 2);

    document.getElementById("functionResult").textContent =
        "Function Declaration: ₹" + amount;
}


// Function Expression

const findTax = function(amount) {
    return amount * HUB.tax;
};

function testExpression() {

    const taxValue = findTax(400);

    document.getElementById("functionResult").textContent =
        "Function Expression: GST = ₹" + taxValue;
}


// Arrow Function

const findOffer = amount => amount * HUB.offer;

function testArrow() {

    const saving = findOffer(500);

    document.getElementById("functionResult").textContent =
        "Arrow Function: Discount = ₹" + saving;
}


// Anonymous Function

function testAnonymous() {

    const showMessage = function() {
        return "Anonymous function successfully executed!";
    };

    document.getElementById("functionResult").textContent =
        showMessage();
}


// IIFE

function testIIFE() {

    const message = (function() {
        return "CampusBite is ready to serve!";
    })();

    document.getElementById("functionResult").textContent =
        "IIFE Result: " + message;
}


/* MODULE 3: JAVASCRIPT EVENTS */

// Mouse events

const mouseArea = document.getElementById("mouseTest");
const mouseOutput = document.getElementById("mouseOutput");

mouseArea.addEventListener("click", function() {
    mouseOutput.textContent = "Single click detected!";
});

mouseArea.addEventListener("dblclick", function() {
    mouseOutput.textContent = "Double click detected!";
});

mouseArea.addEventListener("mouseover", function() {
    mouseArea.style.backgroundColor = "#34816d";
});

mouseArea.addEventListener("mouseout", function() {
    mouseArea.style.backgroundColor = "#e87958";
});


// Keyboard event

document.getElementById("keyInput")
.addEventListener("keyup", function(event) {

    document.getElementById("keyOutput").textContent =
        "Last key entered: " + event.key;

});


// Form events

const nameField = document.getElementById("studentInput");

nameField.addEventListener("focus", function() {
    nameField.style.backgroundColor = "#fff1db";
});

nameField.addEventListener("blur", function() {
    nameField.style.backgroundColor = "white";
});

document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("studentOutput").textContent =
        "Welcome to CampusBite, " + nameField.value + "!";

});


/* MODULE 4: EVENT HANDLING AND TRIGGERS */

// Inline event

function inlineExample() {
    alert("Inline event handler is working!");
}


// DOM event property

document.getElementById("domExample").onclick = function() {

    document.getElementById("triggerOutput").textContent =
        "DOM onclick property successfully executed.";

};


// Event listener

const listenerButton = document.getElementById("listenerExample");

function listenerAction() {

    document.getElementById("triggerOutput").textContent =
        "Sample event listener executed successfully.";

}

listenerButton.addEventListener("click", listenerAction);


// Remove event listener

function removeListener() {

    listenerButton.removeEventListener("click", listenerAction);

    document.getElementById("triggerOutput").textContent =
        "The sample event listener has been removed.";

}


// Programmatic click

function simulateClick() {
    listenerButton.click();
}


// Custom event

document.addEventListener("basketChanged", function(event) {

    document.getElementById("triggerOutput").textContent =
        "Custom event received. Basket items: " + event.detail.count;

});

function fireCustomEvent() {

    const basketEvent = new CustomEvent("basketChanged", {
        detail: {
            count: basket.length
        }
    });

    document.dispatchEvent(basketEvent);

}


// Order event

document.addEventListener("orderCompleted", function(event) {

    console.log("Order Reference:", event.detail.reference);
    console.log("Order Status:", event.detail.status);

});


/* MODULE 5: POPUP BOXES */

// Alert

function openAlert() {

    alert("Welcome to RGUKT CampusBite!");

}


// Confirm

function openConfirmation() {

    const answer = confirm("Would you like to continue?");

    document.getElementById("popupOutput").textContent =
        answer ? "You selected OK." : "You selected Cancel.";

}


// Prompt

function openPrompt() {

    const student = prompt("Please enter your name:");

    const output = document.getElementById("popupOutput");

    if (student !== null && student.trim() !== "") {

        output.textContent = "Hello " + student + "! Welcome.";

    } else {

        output.textContent = "No name was entered.";

    }

}


/* MODULE 6: FOOD MENU AND SHOPPING BASKET */

const menu = [

    { name: "Chicken Fried Rice", price: 60, icon: "🍚" },
    { name: "Chicken Noodles", price: 60, icon: "🍜" },
    { name: "Fry Biryani", price: 120, icon: "🍗" },
    { name: "Ramboo Biryani", price: 150, icon: "🍛" },
    { name: "Egg Rice", price: 50, icon: "🥚" },
    { name: "Veg Fried Rice", price: 40, icon: "🥗" },
    { name: "Veg Noodles", price: 40, icon: "🍝" },
    { name: "Masala Dosa", price: 30, icon: "🥞" },
    { name: "Chicken Dosa", price: 50, icon: "🌮" },
    { name: "Bread Omlette", price: 50, icon: "🍳" }

];


// Display menu

function renderMenu(list) {

    const foodArea = document.getElementById("foodList");

    foodArea.innerHTML = "";

    list.forEach((meal) => {

        const article = document.createElement("article");

        article.className = "food-card";

        article.innerHTML = `
            <div class="food-emoji">${meal.icon}</div>
            <h3>${meal.name}</h3>
            <p class="food-price">₹${meal.price}</p>
            <button type="button">Add to Basket +</button>
        `;

        article.querySelector("button")
        .addEventListener("click", () => insertMeal(meal));

        foodArea.appendChild(article);

    });

    if (list.length === 0) {
        foodArea.textContent = "No matching food items found.";
    }

}


// Add food item

function insertMeal(meal) {

    const match = basket.find(entry => entry.name === meal.name);

    if (match) {
        match.quantity += 1;
    } else {
        basket.push({
            name: meal.name,
            price: meal.price,
            quantity: 1
        });
    }

    renderBasket();

    document.dispatchEvent(new CustomEvent("basketChanged", {
        detail: { count: basket.length }
    }));

}


// Display basket

function renderBasket() {

    const basketArea = document.getElementById("basketItems");

    basketArea.innerHTML = "";

    document.getElementById("cartMessage").textContent =
        basket.length === 0
        ? "Your basket is currently empty."
        : "You have " + basket.length + " different food item(s).";

    basket.forEach((entry, position) => {

        const row = document.createElement("div");

        row.className = "cart-item";

        row.innerHTML = `
            <div>
                <strong>${entry.name}</strong>
                <p>₹${entry.price} × ${entry.quantity}</p>
                <p>Amount: ₹${entry.price * entry.quantity}</p>
            </div>

            <div>
                <button class="minus">−</button>
                <button class="plus">+</button>
                <button class="delete">Remove</button>
            </div>
        `;

        row.querySelector(".minus").onclick = () =>
            updateQuantity(position, -1);

        row.querySelector(".plus").onclick = () =>
            updateQuantity(position, 1);

        row.querySelector(".delete").onclick = () =>
            deleteMeal(position);

        basketArea.appendChild(row);

    });

    refreshBill();

}


// Quantity control

function updateQuantity(position, change) {

    basket[position].quantity += change;

    if (basket[position].quantity < 1) {
        basket.splice(position, 1);
    }

    renderBasket();

}


// Remove food

function deleteMeal(position) {

    basket.splice(position, 1);

    renderBasket();

}


// Bill calculation

function refreshBill() {

    const baseAmount = basket.reduce((sum, entry) => {
        return sum + entry.price * entry.quantity;
    }, 0);

    const taxAmount = baseAmount * HUB.tax;
    const savings = baseAmount * HUB.offer;
    const payable = baseAmount + taxAmount - savings;

    document.getElementById("subtotal").textContent =
        baseAmount.toFixed(2);

    document.getElementById("gst").textContent =
        taxAmount.toFixed(2);

    document.getElementById("discount").textContent =
        savings.toFixed(2);

    document.getElementById("grandTotal").textContent =
        payable.toFixed(2);

}


// Place order

function submitOrder() {

    if (basket.length === 0) {
        alert("Please add food to your basket first!");
        return;
    }

    const confirmation = confirm("Are you ready to place your order?");

    if (!confirmation) {
        return;
    }

    const customer = prompt("Enter your name to confirm your order:");

    if (customer === null || customer.trim() === "") {
        alert("Please enter a valid name. Order not completed.");
        return;
    }

    const reference = "CB" + Date.now().toString().slice(-6);

    document.dispatchEvent(new CustomEvent("orderCompleted", {
        detail: {
            reference: reference,
            status: "Confirmed"
        }
    }));

    alert(
        "Thank you, " + customer +
        "!\nYour order is confirmed." +
        "\nOrder Reference: " + reference
    );

    basket = [];

    renderBasket();

}


// Clear basket

function emptyBasket() {

    basket = [];

    renderBasket();

}


// Search food

document.getElementById("foodSearch")
.addEventListener("input", function() {

    const keyword = this.value.trim().toLowerCase();

    const results = menu.filter(meal =>
        meal.name.toLowerCase().includes(keyword)
    );

    renderMenu(results);

});


// Start the application

(function startCampusBite() {

    console.log(HUB.title + " is running!");

    renderMenu(menu);

    renderBasket();

})();