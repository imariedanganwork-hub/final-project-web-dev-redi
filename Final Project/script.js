const rows = document.getElementById("rows");
const statuses = ["Active", "Active", "On Leave", "Inactive"];
let employees = [];

async function loadEmployees() {
  try {
    const res = await fetch("https://dummyjson.com/users?limit=10");
    if (!res.ok) throw new Error("Request failed: " + res.status);
    const data = await res.json();

    employees = data.users.map (u => ({
        
    }))