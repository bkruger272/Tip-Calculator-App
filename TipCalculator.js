

function calculateTotal(bill, tipPercentage) {
    let tipAmount = bill * (tipPercentage / 100);
    let totalAmount = bill + tipAmount;
    return {
        tipAmount: tipAmount,
        totalAmount: totalAmount
    };
}

function CallTipCalculator(rl, showMenu) {

    const readline = require('readline');

    rl.question("Enter the bill amount: ", (billInput) => {
        rl.question("Enter the tip percentage (e.g., 15): ", (tipInput) => {

            let bill = parseFloat(billInput);
            let tipPercentage = parseFloat(tipInput);

            const results = calculateTotal(bill, tipPercentage);

            console.log("\n--- Results ---");
            console.log("Tip Amount: $" + results.tipAmount.toFixed(2));
            console.log("Total Amount: $" + results.totalAmount.toFixed(2));
            showMenu();
        });
    });

}
module.exports = { calculateTotal, CallTipCalculator };
