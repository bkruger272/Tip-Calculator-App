# BillManager App
A sleek, responsive web application designed to calculate gratuity and split expenses among multiple people instantly.

---

## 🚀 The Evolution of the Project
This project started as a **Node.js Command Line Interface (CLI)** tool. I developed it to practice:
* **Asynchronous Programming:** Handling user input via the Node.js `readline` module.
* **Modular JavaScript:** Organizing logic into separate files using `module.exports` and `require`.
* **Functional Programming:** Creating reusable math logic independent of the user interface.

**Transition to Web:** I successfully migrated the core logic from a terminal environment to a browser-based UI, swapping CLI prompts for DOM manipulation.

## ✨ Features
* **Real-time Gratuity Calculation:** Calculates the tip amount based on a percentage of the total bill.
* **Smart Bill Splitting:** Automatically divides the total (bill + tip) by the number of participants.
* **Responsive Design:** Optimized for both desktop and mobile browser viewing.
* **Input Validation:** Handles numerical data entry with precision.

## 🛠️ Tech Stack
* **Language:** JavaScript (ES6+)
* **Frontend:** HTML5, CSS3
* **Environment:** Node.js (Initial Logic) / Web Browser (Final UI)

## 📖 How to Use
1. Enter the total **Bill Amount**.
2. Input the desired **Tip Percentage** (e.g., 15, 20).
3. Specify the **Number of People** splitting the bill.
4. View the instant breakdown of the tip total and the amount owed per person.

## 💡 Key Learnings
During development, I overcame several technical challenges:
* **Scope & Closures:** Managing variable access when nesting functions.
* **Module Systems:** Understanding the differences between CommonJS (`require`) and browser-based scripts.
* **Asynchronous Flow:** Coordinating user input cycles to ensure data is captured before calculations execute.

---
*Created by Brandon Kruger
