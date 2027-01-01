// ================================
// Income & Expense Tracker
// script.js
// ================================

let transactions = [];

// Create Pie Chart
const ctx = document.getElementById("chart").getContext("2d");

const chart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: [],
        datasets: [{
            data: [],
            backgroundColor: []
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom"
            },
            title: {
                display: true,
                text: "Income & Expense Breakdown"
            }
        }
    }
});

// Generate Random Color
function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

// Add Transaction
function addTransaction() {

    const title = document.getElementById("title").value.trim();
    const type = document.getElementById("type").value;
    const amount = parseFloat(document.getElementById("amount").value);

    if (title === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter valid details.");
        return;
    }

    transactions.push({
        title,
        type,
        amount
    });

    render();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

// Render Transactions
function render() {

    let income = 0;
    let expense = 0;

    const tbody = document.getElementById("list");
    tbody.innerHTML = "";

    transactions.forEach((t, index) => {

        if (t.type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }

        tbody.innerHTML += `
        <tr>
            <td>${t.title}</td>
            <td style="color:${t.type === "income" ? "green" : "red"};">
                ${t.type}
            </td>
            <td>₹${t.amount}</td>
            <td>
                <button class="delete" onclick="removeTransaction(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("income").innerHTML = "₹" + income;
    document.getElementById("expense").innerHTML = "₹" + expense;
    document.getElementById("balance").innerHTML = "₹" + (income - expense);

    updateChart();
}

// Update Pie Chart
function updateChart() {

    chart.data.labels = [];
    chart.data.datasets[0].data = [];
    chart.data.datasets[0].backgroundColor = [];

    transactions.forEach(transaction => {

        chart.data.labels.push(
            transaction.title + " (" + transaction.type + ")"
        );

        chart.data.datasets[0].data.push(transaction.amount);

        chart.data.datasets[0].backgroundColor.push(
            randomColor()
        );
    });

    chart.update();
}

// Delete Transaction
function removeTransaction(index) {

    transactions.splice(index, 1);

    render();
}
