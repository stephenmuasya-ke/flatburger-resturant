// =======================
// GLOBAL SCOPE
// =======================

const restaurantName = "Flatburger";
let totalSales = 0;


// =======================
// BURGER FUNCTION (function scope)
// =======================

function createBurger() {
    var burgerName = "Cheeseburger"; // function-scoped
    let price = 6; // block-scoped

    console.log("Burger:", burgerName);
    console.log("Price:", price);

    totalSales++;
}


// =======================
// MILKSHAKE FUNCTION (block scope)
// =======================

function createMilkshake() {
    let flavor = "Vanilla";
    const size = "Large";

    if (flavor === "Vanilla") {
        let topping = "Sprinkles"; // block-scoped

        console.log("Milkshake:", flavor);
        console.log("Size:", size);
        console.log("Topping:", topping);
    }

    totalSales++;
}


// =======================
// TEST RUN
// =======================

console.log("Welcome to", restaurantName);

createBurger();
createMilkshake();

console.log("Total Sales:", totalSales);