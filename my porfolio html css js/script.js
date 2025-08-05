let nav = document.querySelector("nav");

let btn = document.querySelector(".menu-btn")



btn.addEventListener("click",function(){
    nav.classList.toggle("show");

});


/// button color change background ///
let body = document.querySelector("body");
let btn2 = document.querySelector("button");
btn2.addEventListener("click",function(){
    body.style.backgroundColor = "#"+ Math.floor(Math.random()*16777215).toString(16);
})



/// slider ///

const slides = document.querySelector(".slides");
let totalSlides = document.querySelectorAll(".slides img").length;

let index = 0;


// Create dots
const dotsContainer = document.getElementById("dots");

for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  dot.addEventListener("click", () => {
    index = i;
    updateSlide();
  });
  dotsContainer.appendChild(dot);
}

const allDots = document.querySelectorAll(".dot");

function updateSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
  updateDots();
}

function updateDots() {
  allDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  index = (index + 1) % totalSlides;
  updateSlide();
}

function nextSlide(){
    index = (index + 1) % totalSlides;
    updateSlide();

}


function prevSlide(){
    index = (index - 1 + totalSlides) % totalSlides;
    updateSlide();

}

// 👇 Auto slide every 2 seconds
setInterval(nextSlide, 5000);

// nav active class show every change aur click another menu ///

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
  link.addEventListener("click",function(){
    navLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});

// skills ///
const skills = document.querySelectorAll(".skill");
skills.forEach(skill => {
  skill.addEventListener("click", function() {
    skills.forEach(s => s.classList.remove("active"));
    this.classList.add("active");
  });
});
// progress-bar ///
const progressBars = document.querySelectorAll(".progress-bar");
progressBars.forEach(bar => {
  const value = bar.getAttribute("data-value");
  bar.style.width = `${value}%`;
  bar.querySelector(".progress-value").textContent = `${value}%`;
});
/// progress///
const progress = document.querySelectorAll(".progress");
progress.forEach(prog => {
  progress.addEventListener("click", function() {
    progress.forEach(p => p.classList.remove("active"));
    this.classList.add("active");
  });
});

