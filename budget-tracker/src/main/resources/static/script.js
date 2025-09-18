const API = "/api/transactions";

async function fetchTransactions() {
  try {
    const res = await fetch(API);
    const list = await res.json();
    render(list);
  } catch (err) {
    console.error("Failed to load transactions", err);
  }
}

async function addTransaction() {
  const description = document.getElementById("description").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  if (!description || Number.isNaN(amount)) {
    alert("Please enter description and valid amount.");
    return;
  }

  const payload = { description, amount, type };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  document.getElementById("description").value = "";
  document.getElementById("amount").value = "";

  fetchTransactions();
}

async function deleteTransaction(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  fetchTransactions();
}

async function editTransaction(id, oldDesc, oldAmount, oldType) {
  const description = prompt("Description:", oldDesc);
  const amount = parseFloat(prompt("Amount:", oldAmount));
  const type = prompt("Type (income/expense):", oldType);

  if (!description || Number.isNaN(amount) || (type !== "income" && type !== "expense")) {
    alert("Invalid update");
    return;
  }

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description, amount, type })
  });

  fetchTransactions();
}

function render(transactions) {
  const listEl = document.getElementById("transaction-list");
  listEl.innerHTML = "";

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(t => {
    const li = document.createElement("li");
    const left = document.createElement("div");
    left.textContent = `${t.description} : ₹${t.amount} (${t.type})`;

    const right = document.createElement("div");

    const del = document.createElement("button");
    del.className = "small";
    del.textContent = "❌";
    del.onclick = () => deleteTransaction(t.id);

    const edit = document.createElement("button");
    edit.className = "small edit";
    edit.textContent = "✏️";
    edit.onclick = () => editTransaction(t.id, t.description, t.amount, t.type);

    right.appendChild(del);
    right.appendChild(edit);

    li.appendChild(left);
    li.appendChild(right);
    listEl.appendChild(li);

    if (t.type === "income") totalIncome += Number(t.amount);
    else totalExpense += Number(t.amount);
  });

  document.getElementById("total-income").textContent = totalIncome;
  document.getElementById("total-expense").textContent = totalExpense;
  document.getElementById("balance").textContent = (totalIncome - totalExpense);
}

/* wire up add button */
document.getElementById("addBtn").addEventListener("click", addTransaction);

/* initial load */
fetchTransactions();
