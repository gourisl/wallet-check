const balance = document.getElementById("balance");
const list = document.getElementById("list");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI(){

list.innerHTML = "";

let total = 0;

transactions.forEach(transaction=>{

total += transaction.amount;

const li =
document.createElement("li");

li.classList.add(
transaction.amount > 0
? "income"
: "expense"
);

li.innerHTML = `
<span>${transaction.text}</span>

<span>
₹${transaction.amount}

<button
class="delete-btn"
onclick="removeTransaction(${transaction.id})">
✕
</button>
</span>
`;

list.appendChild(li);

});

balance.textContent = `₹${total}`;

localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);
}

function addTransaction(){

if(
text.value.trim()==="" ||
amount.value.trim()===""
){
return;
}

transactions.push({

id:Date.now(),

text:text.value,

amount:Number(amount.value)

});

text.value="";
amount.value="";

updateUI();
}

function removeTransaction(id){

transactions =
transactions.filter(
transaction =>
transaction.id !== id
);

updateUI();
}

addBtn.addEventListener(
"click",
addTransaction
);

updateUI();