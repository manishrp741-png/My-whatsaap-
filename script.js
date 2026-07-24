function login(){

let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;

if(u=="admin" && p=="1234"){

document.querySelector(".login").style.display="none";

document.querySelector(".app").style.display="flex";

}else{

alert("Wrong Username or Password");

}

}

function send(){

let input=document.getElementById("msg");

let text=input.value;

if(text=="") return;

let div=document.createElement("div");

div.className="me";

div.innerHTML=text;

document.querySelector(".messages").appendChild(div);

input.value="";

}
