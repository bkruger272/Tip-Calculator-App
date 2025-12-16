
function CallSplitTheBill(rl,showMenu) {
const { calculateTotal } = require('./TipCalculator'); // Import your math


console.log("--- Bill Splitter ---");

        rl.question("Total Bill Amount: ", (bill) => {
        rl.question("Tip Percentage (e.g. 15): ", (tip) => {
            rl.question("Number of people: ", (people) => {
            
            // 1. Get the results from your exported function
            const results = calculateTotal(parseFloat(bill), parseFloat(tip));
            
            // 2. Perform the math using the totalAmount from that object
            let splitAmount = results.totalAmount / parseInt(people);

            // 3. Output
            console.log("\n--- Split Results ---");
            console.log("Full Total (with tip): $" + results.totalAmount.toFixed(2));
            console.log("Each person owes: $" + splitAmount.toFixed(2));
            showMenu();
            });
        });
        });

    }
module.exports = { CallSplitTheBill };
