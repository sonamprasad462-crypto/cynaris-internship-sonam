
const transactionForm = document.querySelector("#transaction-form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");

const balanceElement = document.querySelector("#balance");
const incomeElement = document.querySelector("#income");
const expensesElement = document.querySelector("#expenses");
const transactionList = document.querySelector("#transaction-list");
const emptyState = document.querySelector("#empty-state");
const filterInput = document.querySelector("#filter");
const formMessage = document.querySelector("#form-message");

const STORAGE_KEY = "pennywise-transactions";

let transactions = loadTransactions();

// Set today's date as the default date.
dateInput.value = new Date().toISOString().split("T")[0];

// Load transactions from localStorage.
function loadTransactions() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    const parsedData = savedData ? JSON.parse(savedData) : [];

    if (!Array.isArray(parsedData)) return [];

    return parsedData.filter((transaction) =>
      transaction &&
      typeof transaction.id === "string" &&
      typeof transaction.description === "string" &&
      Number.isFinite(transaction.amount) &&
      transaction.amount > 0 &&
      ["income", "expense"].includes(transaction.type) &&
      typeof transaction.category === "string" &&
      typeof transaction.date === "string"
    );
  } catch (error) {
    console.error("Unable to load transactions:", error);
    return [];
  }
}

// Save transactions to localStorage.
function saveTransactions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    return true;
  } catch (error) {
    console.error("Unable to save transactions:", error);
    formMessage.textContent = "Unable to save data in this browser.";
    return false;
  }
}

// Format amounts in Indian Rupees.
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  }).format(amount);
}

// Calculate and update financial summary.
function updateSummary() {
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = totalIncome - totalExpenses;

  balanceElement.textContent = formatCurrency(balance);
  incomeElement.textContent = formatCurrency(totalIncome);
  expensesElement.textContent = formatCurrency(totalExpenses);
}

// Render transactions based on selected filter.
function renderTransactions() {
  transactionList.replaceChildren();

  const selectedFilter = filterInput.value;

  const filteredTransactions = transactions.filter((transaction) =>
    selectedFilter === "all" || transaction.type === selectedFilter
  );

  emptyState.hidden = filteredTransactions.length > 0;

  filteredTransactions
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .forEach((transaction) => {
      const listItem = document.createElement("li");
      listItem.classList.add("transaction-item");
      listItem.dataset.id = transaction.id;

      const details = document.createElement("div");
      details.classList.add("transaction-details");

      const description = document.createElement("strong");
      description.textContent = transaction.description;

      const metadata = document.createElement("span");
      metadata.textContent =
        `${transaction.category} • ${transaction.date}`;

      details.appendChild(description);
      details.appendChild(metadata);

      const actions = document.createElement("div");
      actions.classList.add("transaction-actions");

      const amount = document.createElement("span");
      amount.classList.add("transaction-amount");
      amount.classList.add(
        transaction.type === "income" ? "income-amount" : "expense-amount"
      );

      const sign = transaction.type === "income" ? "+" : "-";
      amount.textContent = `${sign}${formatCurrency(transaction.amount)}`;

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.classList.add("delete-button");
      deleteButton.dataset.action = "delete";
      deleteButton.textContent = "Delete";
      deleteButton.setAttribute(
        "aria-label",
        `Delete ${transaction.description}`
      );

      actions.appendChild(amount);
      actions.appendChild(deleteButton);

      listItem.appendChild(details);
      listItem.appendChild(actions);

      transactionList.appendChild(listItem);
    });

  updateSummary();
}

// Add a new transaction.
transactionForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!description || description.length > 60) {
    formMessage.textContent = "Enter a valid description.";
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    formMessage.textContent = "Enter an amount greater than zero.";
    return;
  }

  if (!date || Number.isNaN(Date.parse(`${date}T00:00:00`))) {
    formMessage.textContent = "Select a valid date.";
    return;
  }

  const newTransaction = {
    id: crypto.randomUUID(),
    description,
    amount,
    type,
    category,
    date
  };

  transactions.push(newTransaction);

  if (!saveTransactions()) {
    transactions.pop();
    return;
  }

  transactionForm.reset();
  dateInput.value = new Date().toISOString().split("T")[0];
  filterInput.value = "all";
  formMessage.textContent = "Transaction added successfully!";

  renderTransactions();
});

// Event delegation for deleting transactions.
transactionList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest('button[data-action="delete"]');

  if (!deleteButton || !transactionList.contains(deleteButton)) return;

  const listItem = deleteButton.closest(".transaction-item");
  const transactionId = listItem?.dataset.id;

  if (!transactionId) return;

  const previousTransactions = transactions;

  transactions = transactions.filter(
    (transaction) => transaction.id !== transactionId
  );

  if (!saveTransactions()) {
    transactions = previousTransactions;
    return;
  }

  renderTransactions();
});

// Filter transactions.
filterInput.addEventListener("change", renderTransactions);

// Display the initial application state.
renderTransactions();
