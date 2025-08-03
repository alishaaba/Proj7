let menu = document.querySelector("#menu-btn");
let navbar = document.querySelector(".header .navbar");

menu.onclick = () => {
  menu.classList.toggle("fa-times");
  navbar.classList.toggle("active");
};

window.onscroll = () => {
  menu.classList.remove("fa-times");
  navbar.classList.remove("active");
};

// Initialize Swiper
var swiper = new Swiper(".home-slider", {
  grabCursor: true,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// Set up the intersection observer
const slides = document.querySelectorAll(".swiper-slide");

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      const slideContent = entry.target.querySelector(".content");
      const fadeItems = slideContent?.querySelectorAll(".fade-item");

      if (entry.isIntersecting) {
        slideContent?.classList.add("active");
        fadeItems?.forEach((item, index) => {
          item.style.transitionDelay = `${index * 0.3}s`;
        });
      } else {
        slideContent?.classList.remove("active");
        fadeItems?.forEach((item) => {
          item.style.transitionDelay = "0s";
        });
      }
    });
  },
  {
    threshold: 0.5,
  }
);

// Observe each slide
slides.forEach((slide) => {
  observer.observe(slide);
});

//footer

    const subscribeBtn = document.querySelector('.footer-btn');
    const emailInput = document.querySelector('.footer-input');

    subscribeBtn.addEventListener('click', function () {
        const email = emailInput.value;
        if (email === '') {
            alert("Please enter your email.");
        } else if (!email.includes('@') || !email.includes('.')) {
            alert("Please enter a valid email address.");
        } else {
            alert("Thank you for subscribing!");
            emailInput.value = "";
        }
    });

    window.addEventListener('load', () => {
        setTimeout(() => {
            alert("Welcome to Hotelier! Enjoy your stay.");
        }, 5000);
    });

