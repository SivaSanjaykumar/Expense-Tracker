#!/usr/bin/env node

const { Command } = require("commander");
const fs = require("fs");

const program = new Command();
const FILE = "expenses.json";

/* Ensure file exists */
if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, "[]");
}

/* ADD EXPENSE */

program
    .command("add")
    .description("Add a new expense")
    .requiredOption("--description <text>")
    .requiredOption("--amount <number>")
    .action((options) => {
        const data = fs.readFileSync(FILE);
        const expenses = JSON.parse(data);

        const newExpense = {
            id: expenses.length + 1,
            description: options.description,
            amount: Number(options.amount),
            date: new Date().toISOString().split("T")[0],
        };

        expenses.push(newExpense);

        fs.writeFileSync(FILE, JSON.stringify(expenses, null, 2));

        console.log(`Expense added successfully (ID: ${newExpense.id})`);
    });

/* LIST EXPENSES */

program
    .command("list")
    .description("View all expenses")
    .action(() => {
        const data = fs.readFileSync(FILE);
        const expenses = JSON.parse(data);

        console.log("ID   Description   Amount   Date");

        expenses.forEach((expense) => {
            console.log(
                `${expense.id}    ${expense.description}         ${expense.amount}   ${expense.date}`
            );
        });
    });

/* DELETE EXPENSE */

program
    .command("delete")
    .description("Delete an expense")
    .requiredOption("--id <number>")
    .action((options) => {
        const data = fs.readFileSync(FILE);
        const expenses = JSON.parse(data);

        const id = Number(options.id);

        const updatedExpenses = expenses.filter((expense) => expense.id !== id);

        if (updatedExpenses.length === expenses.length) {
            console.log("Expense not found");
            return;
        }

        fs.writeFileSync(FILE, JSON.stringify(updatedExpenses, null, 2));

        console.log("Expense deleted successfully");
    });

/* SUMMARY */

program
    .command("summary")
    .description("Show total expenses")
    .option("--month <number>")
    .action((options) => {
        const data = fs.readFileSync(FILE);
        const expenses = JSON.parse(data);

        let filteredExpenses = expenses;

        if (options.month) {
            filteredExpenses = expenses.filter((expense) => {
                const expenseMonth = new Date(expense.date).getMonth() + 1;
                return expenseMonth === Number(options.month);
            });
        }

        const total = filteredExpenses.reduce((sum, expense) => {
            return sum + expense.amount;
        }, 0);

        if (options.month) {
            console.log(`Total expenses for month ${options.month}: ${total}`);
        } else {
            console.log(`Total expenses: ${total}`);
        }
    });

program.parse(process.argv);