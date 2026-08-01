const titles=[
"Full Stack Developer",
"Website Designer",
"Frontend Developer",
"Freelancer"
];

let i=0;
let j=0;
let current="";
let isDeleting=false;

const title=document.querySelector(".hero h3");

function type(){

current=titles[i];

if(!isDeleting){
title.textContent=current.substring(0,j++);
if(j>current.length){
isDeleting=true;
setTimeout(type,1000);
return;
}
}else{
title.textContent=current.substring(0,j--);
if(j===0){
isDeleting=false;
i=(i+1)%titles.length;
}
}

setTimeout(type,isDeleting?60:120);

}

type();

function hireMe(){
alert("Thank you for visiting my portfolio!");
}
function animateCounter(id, end, speed) {
    let count = 0;
    const element = document.getElementById(id);

    const timer = setInterval(() => {
        count++;
        element.textContent = count + "+";

        if (count >= end) {
            clearInterval(timer);
        }
    }, speed);
}

window.onload = function () {
    animateCounter("projects", 150, 20);
    animateCounter("clients", 50, 40);
    animateCounter("experience", 4, 300);
};
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }
});
function toggleMenu(){

document.getElementById("menu").classList.toggle("active");

}
document.querySelectorAll("#menu a").forEach(link=>{

link.addEventListener("click",()=>{

document.getElementById("menu").classList.remove("active");

});

});
const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

hiddenElements.forEach(el=>{
    observer.observe(el);
});
const quote = document.getElementById("quote");
const author = document.getElementById("author");

if (quote && author) {

const testimonials = [
{
quote:"Excellent work! The website was modern and responsive.",
author:"Sarah M."
},
{
quote:"Professional developer with great communication.",
author:"James K."
},
{
quote:"I would definitely hire again for future projects.",
author:"Grace N."
}
];

let current = 0;

setInterval(() => {

current = (current + 1) % testimonials.length;

quote.textContent = testimonials[current].quote;
author.textContent = "— " + testimonials[current].author;

},4000);

}

window.onload=function(){

const loader=document.getElementById("loader");

if(loader){
loader.style.display="none";
}

}
