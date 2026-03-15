// Typing Effect
const text = "Stories written in ink, shadow, and imagination.";
let i = 0;

function type(){
if(i < text.length){
document.getElementById("typing").textContent += text.charAt(i);
i++;
setTimeout(type,50);
}
}
type();


// Wall System
document.getElementById("postBtn").addEventListener("click", function(){

const name = document.getElementById("name").value;
const message = document.getElementById("message").value;

if(name === "" || message === ""){
alert("Please fill in both fields.");
return;
}

const post = document.createElement("div");
post.className = "post";

const strong = document.createElement("strong");
strong.textContent = name;

const para = document.createElement("p");
para.textContent = message;

post.appendChild(strong);
post.appendChild(para);

document.getElementById("posts").appendChild(post);

document.getElementById("name").value="";
document.getElementById("message").value="";
});


// Stars Background
const stars = document.getElementById("stars");

for(let s=0; s<150; s++){
let star = document.createElement("div");
star.style.position="absolute";
star.style.width="2px";
star.style.height="2px";
star.style.background="white";
star.style.left=Math.random()*100+"%";
star.style.top=Math.random()*100+"%";
star.style.opacity=Math.random();
stars.appendChild(star);
}