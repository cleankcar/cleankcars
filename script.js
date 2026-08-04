/* =========================
MOBILE MENU
========================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


/* CLOSE MOBILE MENU
WHEN CLICKING A LINK
*/

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* =========================
SCROLL ANIMATIONS
========================= */

const observer = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

},

{
threshold:0.15
}

);


document.querySelectorAll(".reveal").forEach(element => {

observer.observe(element);

});


/* =========================
BEFORE & AFTER SLIDER
========================= */

const slider = document.getElementById("baSlider");
const beforeImage = document.querySelector(".before");
const beforeAfter = document.querySelector(".before-after");

let isDragging = false;


function moveSlider(x){

const rect = beforeAfter.getBoundingClientRect();

let position = ((x - rect.left) / rect.width) * 100;

position = Math.max(0, Math.min(100, position));

beforeImage.style.width = position + "%";

slider.style.left = position + "%";

}


slider.addEventListener("mousedown", () => {

isDragging = true;

});


window.addEventListener("mouseup", () => {

isDragging = false;

});


window.addEventListener("mousemove", (event) => {

if(isDragging){

moveSlider(event.clientX);

}

});


slider.addEventListener("touchstart", () => {

isDragging = true;

});


window.addEventListener("touchend", () => {

isDragging = false;

});


window.addEventListener("touchmove", (event) => {

if(isDragging){

moveSlider(event.touches[0].clientX);

}

});


/* CLICK ANYWHERE ON IMAGE */

beforeAfter.addEventListener("click", (event) => {

moveSlider(event.clientX);

});


/* =========================
FAQ
========================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

const question = item.querySelector(".faq-question");

question.addEventListener("click", () => {

faqItems.forEach(otherItem => {

if(otherItem !== item){

otherItem.classList.remove("active");

}

});

item.classList.toggle("active");

});

});