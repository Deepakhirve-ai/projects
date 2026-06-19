function registerUser(){

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let phone =
document.getElementById("phone").value;

let password =
document.getElementById("password").value;

let role =
document.getElementById("role").value;

if(
name==="" ||
email==="" ||
phone==="" ||
password==="")
{
alert("Fill all fields");
return;
}

let users =
JSON.parse(
localStorage.getItem("users")
) || [];

users.push({

name:name,
email:email,
phone:phone,
password:password,
role:role

});

localStorage.setItem(
"users",
JSON.stringify(users)
);

alert("Registration Successful");

window.location =
"login.html";

}

function loginUser(){

let email =
document.getElementById(
"loginEmail"
).value;

let password =
document.getElementById(
"loginPassword"
).value;

let role =
document.getElementById(
"loginRole"
).value;

let users =
JSON.parse(
localStorage.getItem("users")
) || [];

let found =
users.find(user =>

user.email===email &&
user.password===password &&
user.role===role

);

if(found){

localStorage.setItem(
"currentUser",
JSON.stringify(found)
);

alert(
"Login Successful"
);

/* next page */

window.location =
"dashboard.html";

}
else{

alert(
"Invalid Credentials"
);

}

}

//dasbord
let currentUser =
JSON.parse(
localStorage.getItem(
"currentUser"
)
);

if(currentUser){

document.getElementById(
"welcomeUser"
).innerHTML =

"👋 Welcome " +
currentUser.name;

}

function logout(){

localStorage.removeItem(
"currentUser"
);

window.location =
"login.html";

}

function toggleTheme(){

document.body.classList.toggle(
"dark"
);

}