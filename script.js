// 1. Your exact same math function from before!
function calculateTotal(bill, tipPercentage) {
    let tipAmount = bill * (tipPercentage / 100);
    let totalAmount = bill + tipAmount;
    return {
        tipAmount: tipAmount,
        totalAmount: totalAmount
    };
}

// 2. The "Event Listener" (Similar to your Switch Case logic)
document.getElementById('calcBtn').addEventListener('input', () => {
    // Get values from the HTML text boxes
    const billValue = parseFloat(document.getElementById('bill').value);
    const tipValue = parseFloat(document.getElementById('tip').value);
    const peopleValue = parseFloat(document.getElementById('people').value) || 1;

    // Run the math
    const results = calculateTotal(billValue, tipValue);

    // Display the results on the screen instead of the console
    document.getElementById('results').innerHTML = `
        Tip: $${results.tipAmount.toFixed(2)} <br>
        Total: $${results.totalAmount.toFixed(2)}<br>
        PerPerson: $${(results.totalAmount / peopleValue).toFixed(2)}   
    `;
});