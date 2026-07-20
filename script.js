gsap.to(".welcome",{
opacity:1,
y:-20,
duration:1
});

gsap.to(".intro-title",{
opacity:1,
scale:1,
duration:1.5,
delay:.5
});

gsap.to(".intro-subtitle",{
opacity:1,
duration:1.2,
delay:1.2
});

gsap.to(".intro-text",{
opacity:1,
duration:1.2,
delay:2
});

gsap.to(".enter-btn",{
opacity:1,
duration:1,
delay:2.5
});

document
.querySelector(".enter-btn")
.addEventListener("click",()=>{

gsap.to("#intro",{

opacity:0,
duration:1.5,

onComplete:()=>{

document
.getElementById("intro")
.remove();

}

});

});
window.addEventListener("load", () => {

setTimeout(() => {

gsap.to("#loader", {

opacity: 0,
duration: 1.5,

onComplete: () => {

document
.getElementById("loader")
.remove();

}

});

}, 2500);

});

new Typed("#typing", {

strings: [

"Front-End Development",
"Back-End Development",

],

typeSpeed: 80,
backSpeed: 40,
backDelay: 1500,
loop: true

});


particlesJS("particles-js", {

particles: {

number: {
value: 180,
density: {
enable: true,
value_area: 1000
}
},

color: {
value: "#60a5fa"
},

shape: {
type: "circle"
},

opacity: {
value: 0.5
},

size: {
value: 3,
random: true
},

line_linked: {

enable: true,
distance: 150,
color: "#60a5fa",
opacity: 0.3,
width: 1

},

move: {

enable: true,
speed: 2,
direction: "none",
random: false,
straight: false,
out_mode: "out"

}

},

interactivity: {

detect_on: "canvas",

events: {

onhover: {
enable: true,
mode: "grab"
},

onclick: {
enable: true,
mode: "push"
}

},

modes: {

grab: {

distance: 200,

line_linked: {
opacity: 1
}

},

push: {
particles_nb: 5
}

}

},

retina_detect: true

});


const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

const updateCounter = () => {

const target =
+counter.dataset.target;

const current =
+counter.innerText;

const increment =
target / 200;

if(current < target){

counter.innerText =
Math.ceil(current + increment);

setTimeout(updateCounter,10);

}else{

counter.innerText =
target;

}

};

updateCounter();

});


gsap.from(".logo", {

y: -50,
opacity: 0,
duration: 1

});

gsap.from("nav ul li", {

y: -50,
opacity: 0,
duration: 1,
stagger: .2

});

gsap.from(".hero-content h1", {

x: -100,
opacity: 0,
duration: 1.5

});

gsap.from(".hero-content h2", {

x: -100,
opacity: 0,
duration: 2

});

gsap.from(".typing-wrapper", {

x: -100,
opacity: 0,
duration: 2.5

});

gsap.from(".hero-content p", {

y: 50,
opacity: 0,
duration: 3

});

gsap.from(".hero-buttons", {

y: 50,
opacity: 0,
duration: 3.5

});

gsap.from(".hero-image", {

scale: 0,
opacity: 0,
duration: 2

});


const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("mousemove", e => {

const x = e.offsetX;
const y = e.offsetY;

const rotateY =
(x / card.clientWidth - .5) * 20;

const rotateX =
(y / card.clientHeight - .5) * -20;

card.style.transform =

`perspective(1000px)
rotateY(${rotateY}deg)
rotateX(${rotateX}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave", () => {

card.style.transform =
"perspective(1000px) rotateX(0) rotateY(0)";

});

});


const glow =
document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "300px";
glow.style.height = "300px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.background =
"radial-gradient(circle,#60a5fa33,transparent)";
glow.style.zIndex = "999";

document.body.appendChild(glow);

document.addEventListener("mousemove", e => {

glow.style.left =
e.clientX - 150 + "px";

glow.style.top =
e.clientY - 150 + "px";

});

const canvas =
document.getElementById("matrix");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const letters =
"ICTCPROGRAMMING0123456789";

const chars =
letters.split("");

const fontSize = 14;

const columns =
canvas.width / fontSize;

const drops = [];

for(let i=0;i<columns;i++){

drops[i]=1;

}

function drawMatrix(){

ctx.fillStyle =
"rgba(0,0,0,0.05)";

ctx.fillRect(
0,
0,
canvas.width,
canvas.height
);

ctx.fillStyle =
"#60a5fa";

ctx.font =
fontSize + "px monospace";

for(let i=0;i<drops.length;i++){

const text =
chars[
Math.floor(
Math.random()*chars.length
)
];

ctx.fillText(
text,
i*fontSize,
drops[i]*fontSize
);

if(
drops[i]*fontSize >
canvas.height &&
Math.random() > .975
){

drops[i] = 0;

}

drops[i]++;

}

}

setInterval(drawMatrix,35);


window.addEventListener("resize",()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

});