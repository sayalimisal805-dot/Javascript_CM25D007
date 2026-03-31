// ADD DONOR
function addDonor(){

let name = document.getElementById("name").value;
let age = document.getElementById("age").value;
let city = document.getElementById("city").value;
let blood = document.getElementById("blood").value;

if(age < 18 || age > 60){
    document.getElementById("msg").innerHTML="❌ Not eligible";
    return false;
}

let donors = JSON.parse(localStorage.getItem("donors")) || [];

donors.push({name, age, city, blood});

localStorage.setItem("donors", JSON.stringify(donors));

document.getElementById("msg").innerHTML="✅ Registered Successfully";

document.querySelector("form").reset();

return false;
}

// LOAD DONORS
function loadDonors(){

let donors = JSON.parse(localStorage.getItem("donors")) || [];
let table = document.getElementById("donorTable");

if(!table) return;

table.innerHTML="";

donors.forEach(d => {

let mapLink = `https://www.google.com/maps/search/${d.city}`;

table.innerHTML += `
<tr>
<td>${d.name}</td>
<td>${d.age}</td>
<td>${d.city}</td>
<td>${d.blood}</td>
<td><a href="${mapLink}" target="_blank">📍</a></td>
</tr>
`;

});
}

// SEARCH
function searchDonor(){

let input = document.getElementById("search").value.toLowerCase();
let rows = document.querySelectorAll("#donorTable tr");

rows.forEach(row => {
let text = row.innerText.toLowerCase();
row.style.display = text.includes(input) ? "" : "none";
});
}

// AUTO LOAD
window.onload = loadDonors;