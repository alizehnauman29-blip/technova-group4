document.getElementById("year").innerHTML=new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit",function(event){

event.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let message=document.getElementById("message").value;
let result=document.getElementById("result");

if(name==""){
result.innerHTML="Name cannot be empty";
result.style.color="red";
return;
}

if(!email.includes("@") || !email.includes(".")){
result.innerHTML="Invalid Email";
result.style.color="red";
return;
}

if(message.length<10){
result.innerHTML="Message must be at least 10 characters";
result.style.color="red";
return;
}

result.innerHTML="Form Submitted Successfully!";
result.style.color="green";

});

function darkMode(){

document.body.classList.toggle("dark");

}