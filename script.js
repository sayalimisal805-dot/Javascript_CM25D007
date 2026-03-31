// LOGIN
function loginUser(){

let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user === "admin" && pass === "1234"){

localStorage.setItem("loggedIn","true");
window.location.href="index.html";

return false;

}else{
document.getElementById("loginMsg").innerHTML="❌ Invalid Login";
return false;
}
}

// LOGOUT
function logout(){
localStorage.removeItem("loggedIn");
window.location.href="login.html";
}

// PROTECT
if(window.location.pathname.includes("index.html") || window.location.pathname.includes("donors.html")){
if(localStorage.getItem("loggedIn")!=="true"){
window.location.href="login.html";
}
}

// ADD DONOR
function addDonor(){

let name=document.getElementById("name").value;
let age=document.getElementById("age").value;
let city=document.getElementById("city").value;
let blood=document.getElementById("blood").value;

let donors=JSON.parse(localStorage.getItem("donors")) || [];

donors.push({name,age,city,blood});

localStorage.setItem("donors",JSON.stringify(donors));

document.getElementById("msg").innerHTML="✅ Saved";

document.querySelector("form").reset();

return false;
}

// LOAD DONORS
function loadDonors(){

let donors=JSON.parse(localStorage.getItem("donors")) || [];
let table=document.getElementById("donorTable");

if(!table) return;

table.innerHTML="";

donors.forEach(d=>{

let map=`https://www.google.com/maps/search/${d.city}`;

table.innerHTML+=`
<tr>
<td>${d.name}</td>
<td>${d.age}</td>
<td>${d.city}</td>
<td>${d.blood}</td>
<td><a href="${map}" target="_blank">📍</a></td>
</tr>
`;

});
}

// SEARCH
function searchDonor(){

let input=document.getElementById("search").value.toLowerCase();
let rows=document.querySelectorAll("#donorTable tr");

rows.forEach(r=>{
r.style.display=r.innerText.toLowerCase().includes(input)?"":"none";
});
}

// AUTO LOAD
window.onload = loadDonors;