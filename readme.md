# Expense Tracker CLI

A simple **Command Line Interface (CLI) Expense Tracker** built using **Node.js** and **Commander.js**.
This tool allows users to manage their daily expenses directly from the terminal.

---

## Project URL

This project is based on the roadmap.sh challenge:

https://roadmap.sh/projects/expense-tracker

---

## Features

* Add a new expense with description and amount
* View all expenses
* Delete an expense by ID
* View total expense summary
* View monthly expense summary
* Data stored in a JSON file

---

## Technologies Used

* Node.js
* Commander.js
* File System (fs module)
* JSON

---

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/expense-tracker-cli.git
cd expense-tracker-cli
```

Install dependencies:

```bash
npm install
```

Link the CLI tool:

```bash
npm link
```

---

## Usage

### Add Expense

```bash
expense-tracker add --description "Lunch" --amount 200
```

Output:

```
Expense added successfully (ID: 1)
```

---

### List Expenses

```bash
expense-tracker list
```

Example:

```
ID   Description   Amount   Date
1    Lunch         200      2026-03-02
2    Dinner        150      2026-03-02
```

---

### Delete Expense

```bash
expense-tracker delete --id 2
```

---

### View Total Summary

```bash
expense-tracker summary
```

Output:

```
Total expenses: 350
```

---

### Monthly Summary

```bash
expense-tracker summary --month 3
```

Output:

```
Total expenses for month 3: 350
```

---

## Project Structure

```
expense-tracker-cli
│
├── index.js
├── expenses.json
├── package.json
├── .gitignore
└── README.md
```

---

## Author

Siva Sanjay
