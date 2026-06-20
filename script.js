/* ==========================================
   VisionTech Studio
   script.js
========================================== */

/* ---------- EmailJS Initialization ---------- */

emailjs.init("DlFK-Sg4J7O_HEI4i");

/* ---------- Contact Form ---------- */

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    emailjs.sendForm(
        "service_r475cxh",
        "template_73ghrer",
        this
    )

    .then(function(){

        alert("✅ Message sent successfully!");

        contactForm.reset();

    })

    .catch(function(error){

        alert("❌ Failed to send message.");

        console.log(error);

    });

});

/* ---------- Back To Top Button ---------- */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

/* ---------- Scroll Animation ---------- */

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach((section)=>{

    section.classList.add("hidden");

    observer.observe(section);

});

/* ---------- Animated Statistics ---------- */

const counters = document.querySelectorAll(".stat-box h2");

counters.forEach(counter=>{

    const updateCounter = ()=>{

        const text = counter.innerText;

        const target = parseInt(text.replace(/\D/g,""));

        const current = +counter.getAttribute("data-count") || 0;

        const increment = Math.ceil(target / 60);

        if(current < target){

            const next = current + increment;

            counter.setAttribute("data-count", next);

            counter.innerText = next + (text.includes("+") ? "+" : "");

            setTimeout(updateCounter, 30);

        }

        else{

            counter.innerText = text;

        }

    };

    updateCounter();

});
/* ==========================
   LOADER
========================== */

window.addEventListener("load", function(){

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(()=>{

        loader.style.display="none";

    },600);

});
/* ==========================
   MOBILE MENU
========================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", ()=>{

    navLinks.classList.toggle("active");

});