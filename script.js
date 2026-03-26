// Particles
for(let i=0;i<40;i++){
    let p=document.createElement("div");
    p.className="particle";
    p.style.left=Math.random()*100+"%";
    p.style.animationDuration=(5+Math.random()*5)+"s";
    document.body.appendChild(p);
}

// Validation
function validateForm(){

let name=document.getElementById("name").value.trim();
let age=document.getElementById("age").value;
let phone=document.getElementById("phone").value;
let email=document.getElementById("email").value;
let blood=document.getElementById("blood").value;

let phonePattern=/^[0-9]{10}$/;
let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(name===""){
alert("Enter name"); return false;
}
if(age<18||age>60){
alert("Age must be 18-60"); return false;
}
if(!phonePattern.test(phone)){
alert("Invalid phone"); return false;
}
if(!emailPattern.test(email)){
alert("Invalid email"); return false;
}
if(blood===""){
alert("Select blood group"); return false;
}

// Save Data
let userData = {
    name:name,
    age:age,
    phone:phone,
    email:email,
    blood:blood
};

localStorage.setItem("donor", JSON.stringify(userData));

// Show popup
document.getElementById("popup").classList.add("active");

// Reset form
document.querySelector("form").reset();

return false;
}

// Close popup
function closePopup(){
document.getElementById("popup").classList.remove("active");
}

// Dark Mode
function toggleMode(){
document.body.classList.toggle("dark");
}