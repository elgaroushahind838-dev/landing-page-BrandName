//  Navbar "part1"
  document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    hamburger.addEventListener("click", function () {
      navLinks.classList.toggle("show-menu");
    });
  });
// Hero "part2"
  document.addEventListener("DOMContentLoaded", function () {
    const hero = document.querySelector(".hero-content");
    setTimeout(() => {
      hero.classList.add("show");
    }, 100);
  });
// 3 Features Section "part3"
   document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("show");
      }, 300 + index * 200); 
    });
  });
// Testimonials Section: User feedback with ratings "part5"
    document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".testimonial-card");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    }, {
      threshold: 0.2
    });
    cards.forEach(card => {
      observer.observe(card);
    });
  });
  //Pricing Plans: Free, Standard, and Premium options "part8"
     document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".plan-card");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show"); 
        }
      });
    }, {
      threshold: 0.2
    });
    cards.forEach(card => {
      observer.observe(card);
    });
  });