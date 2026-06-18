const budgetForm = document.querySelector("#budget-form");

const incomeInput = document.querySelector("#income");
const expenseList = document.querySelector("#expense-list");
const expenseTemplate = document.querySelector("#expense-template");
const addExpenseButton = document.querySelector("#add-expense");

const goalAmountInput = document.querySelector("#goal-amount");
const goalMonthsInput = document.querySelector("#goal-months");

const results = document.querySelector("#results");
const errorMessage = document.querySelector("#error-message");

const incomeResult = document.querySelector("#income-result");
const expensesResult = document.querySelector("#expenses-result");
const savingsResult = document.querySelector("#savings-result");
const remainingResult = document.querySelector("#remaining-result");
const budgetMessage = document.querySelector("#budget-message");
const bufferResult = document.querySelector("#buffer-result");

const remainingBox = document.querySelector(".remaining-result");

function formatMoney(amount) {
    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP"
    }).format(amount);
}

function getNumber(value) {
    const number = Number(value);

    if (!Number.isFinite(number) || number < 0) {
        return 0;
    }

    return number;
}

function addExpense(name = "", amount = "") {
    const row =
        expenseTemplate.content.firstElementChild.cloneNode(true);

    const nameInput = row.querySelector(".expense-name");
    const amountInput = row.querySelector(".expense-amount");
    const removeButton = row.querySelector(".remove-expense");

    nameInput.value = name;
    amountInput.value = amount;

    removeButton.addEventListener("click", () => {
        row.remove();

        if (expenseList.children.length === 0) {
            addExpense();
        }
    });

    expenseList.appendChild(row);
}

addExpenseButton.addEventListener("click", () => {
    addExpense();
});

budgetForm.addEventListener("submit", (event) => {
    event.preventDefault();

    errorMessage.textContent = "";

    const income = getNumber(incomeInput.value);

    if (income <= 0) {
        errorMessage.textContent =
            "Please enter your monthly income.";

        incomeInput.focus();
        results.hidden = true;
        return;
    }

    let totalExpenses = 0;

    document
        .querySelectorAll(".expense-amount")
        .forEach((input) => {
            totalExpenses += getNumber(input.value);
        });

    const goalAmount = getNumber(goalAmountInput.value);
    const goalMonths = Math.floor(
        getNumber(goalMonthsInput.value)
    );

    let monthlySaving = 0;

    if (goalAmount > 0 && goalMonths <= 0) {
        errorMessage.textContent =
            "Please enter how many months you want to save for.";

        goalMonthsInput.focus();
        results.hidden = true;
        return;
    }

    if (goalAmount > 0) {
        monthlySaving = goalAmount / goalMonths;
    }

    const remaining =
        income - totalExpenses - monthlySaving;

    const emergencyBuffer = totalExpenses * 3;

    incomeResult.textContent = formatMoney(income);
    expensesResult.textContent = formatMoney(totalExpenses);
    savingsResult.textContent = formatMoney(monthlySaving);
    remainingResult.textContent = formatMoney(remaining);
    bufferResult.textContent = formatMoney(emergencyBuffer);

    remainingBox.classList.toggle(
        "negative",
        remaining < 0
    );

    if (remaining < 0) {
        budgetMessage.textContent =
            `You are over budget by ${formatMoney(
                Math.abs(remaining)
            )} each month.`;
    } else {
        budgetMessage.textContent =
            `You have ${formatMoney(
                remaining
            )} left after expenses and savings.`;
    }

    results.hidden = false;

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

addExpense("Rent");
addExpense("Food");