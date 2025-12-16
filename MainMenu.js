console.log("Welcome to the BillManager App!");

const readline = require('readline');

    const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
    });

    const { CallSplitTheBill } = require('./SplitTheBill');
    const {calculateTotal, CallTipCalculator } = require('./TipCalculator');
 
    function showMenu() {
            console.log("\n--- Main Menu ---");console.log("Please choose an option:");
            console.log("1. Split the Bill");
            console.log("2. Calculate Tip");
            console.log("3. Exit");

            rl.question("Enter your choice (1-3): ", (choice) => {
                const userChoice = parseInt(choice);

                switch(userChoice) {
                    case 1:
                        console.log("You selected 'Split the Bill'");
                        //Call the SplitTheBill module here
                        
                        CallSplitTheBill(rl,showMenu);
                        break;
                    case 2:
                        console.log("You selected 'Calculate Tip'");
                        //Call the TipCalculator module here
                        
                        CallTipCalculator(rl,showMenu);
                        break;
                    case 3:
                        console.log("Exiting the application.");
                        // Exit the application
                        rl.close();
                        break;
                    default:
                        console.log("Invalid choice. Please try again.");
                        //re-prompt the user here
                        showMenu();
                        break;
                }
            });
    }
    showMenu();

module.exports = { showMenu };