//Navigation bar effects on scroll
window.addEventListener("scroll", function(){
    const header = document .querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 0);
});

//services section - Modal
const serviceModals = document .querySelectorAll(".service-modal");
const learmodalBtns = document .querySelectorAll(".learn-more-btn");
const modalcloseBtns = document .querySelectorAll(".modal-close-btm");

var modal = function(modalclick){
    serviceModals[modalclick].classList.add("active");
}

learmodalBtns.forEach((learmoreBtn, i) => {
    learmoreBtn.addEventListener("click", () => {
        modal(i); 
    });
});

modalcloseBtns.forEach((modalCloseBtn) => {
     modalCloseBtn.addEventListener("click", () => {
        serviceModals.forEach((modaView) => {
            modaView.classList.remove("active");
        });
    });
});

//Portfolio section - Modal
const portfolioModals = document .querySelectorAll(".portfolio-model");
const imgCards = document .querySelectorAll(".img-card");
const portfoliocloseBtns = document .querySelectorAll(".portfolio-close-btn");

var portfolioModal = function(modalclick){
    portfolioModals[modalclick].classList.add("active");
}

imgCards.forEach((imgCard, i) => {
    imgCard.addEventListener("click", () => {
        portfolioModal(i); 
    });
});

portfoliocloseBtns.forEach((portfoliocloseBtn) => {
    portfoliocloseBtn.addEventListener("click", () => {
       portfolioModals.forEach((portfoliomodaView) => {
        portfoliomodaView.classList.remove("active");
        });
    });
});
//Our client Swiper
var swiper = new Swiper(".client-Swiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

//Website dark/light theme
const themeBtn =document.querySelector(".theme-btn");

themeBtn.addEventListener("click",() =>{
    document.body.classList.toggle("dark-theme");
    themeBtn.classList.toggle("dark-theme");

    localStorage.sectIen("sabed-theme" , getCurrenttheme());
    localStorage.sectIen("sabed-icon" , getCurrentIcon());

});
const getCurrenttheme = () => document.body.classList.contains("dark-theme") ? "dark" : "light";
const getCurrentIcon =() => themeBtn.classList.contains("sun") ? "sun" : "moon";

const saveTheme = localStorage.getItem("saved-theme");
const savedIcon = localStorage.getItem("saved-icon");

if(saveTheme){
    document.body.classList[saveTheme === "dark" ? "add" : "remove"]("dark-theme");
    themeBtn.classList[savedIcon === "sun" ? "add" :"remove"]("sun");
}

//Scroll to top button
const scrollTopBtn = document.querySelector(".scrollToTop-btn");

window.addEventListener("Scroll" , function(){
    scrollTopBtn.classList.toggle("active", window.scrollY > 500);

});
scrollTopBtn.addEventListener("click", () => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
});


//Navigation menu items active on page scroll
window.addEventListener("scroll", () => {
    const sections =document.querySelectorAll("section");
    const scrollY = window.pageYOffset;


    sections.forEach(current => {
        let sectionHeight = current.offsetHeight;
        let sectionTop = current.offsetTop - 50;
        let id = current.getAttribute("id");

        if(scrollY > sectionTop  && scrollY <= sectionTop + sectionHeight){
            document.querySelector(".nav-items a[href* =" + id + "]").classList.add("active");
        }
        else{
            document.querySelector(".nav-items a[href* =" + id + "]").classList.remove("active");
        }

    });
});

//Responsive navigation menu toggle
const menuBtn =document.querySelector(".nav-menu-btn");
const closeBtn =document.querySelector(".nav-close-btn");
const navigation =document.querySelector(".navigation");
const navItem=document.querySelector(".nav-items a ");

menuBtn.addEventListener("click", () =>{
    navigation.classList.add("active");
});

closeBtn.addEventListener("click", () =>{
    navigation.classList.remove("active");
});

navItem.forEach((navItem) =>  {
    navItem.addEventListener("click", () => {
        navigation.classList.remove("active");

    });

});
//Scroll reveal animations
//Common reveal options to create reveal animations

 
//Scroll reveal animations
//Common reveal options to create reveal animations

ScrollReveal({
  reset: true,
  distance: '60px',
  duration: 2500,
  delay: 100
});



ScrollReveal().reveal('.home .info h2, .section-title-01, .section-title-02', { delay: 500, origin: 'left'});
ScrollReveal().reveal('.home .info h3 .home .info p, .about-info .btn', { delay: 600, origin: 'right'});
ScrollReveal().reveal('.home .info h3', { delay: 600, origin: 'right'});
ScrollReveal().reveal('.home .info p', { delay: 600, origin: 'right'});
ScrollReveal().reveal('.home .info .btn', { delay: 700, origin: 'bottom'});
ScrollReveal().reveal('.media-icons i, .contact-left li', { delay: 500, origin: 'left', interval: 200});
ScrollReveal().reveal('.home-img,.about-img', { delay: 500, origin: 'bottom'});
ScrollReveal().reveal('.about', { delay: 500, origin: 'left'});
ScrollReveal().reveal('.about .description, .contact-right', { delay: 600, origin: 'right'});
ScrollReveal().reveal('.about .professional-list li', { delay: 500, origin: 'right', interval:200});
ScrollReveal().reveal('.skills', { delay: 500, origin: 'right'});
ScrollReveal().reveal('.skills-description, .service-description, .contact-card, .client-swiper, .contact-left h2', { delay: 700, origin: 'left'});
ScrollReveal().reveal('.skills-description', { delay: 500, origin: 'right'});
ScrollReveal().reveal('.service-description', { delay: 600, origin: 'bottom'})
ScrollReveal().reveal('.contact-card', { delay: 500, origin: 'left'});
ScrollReveal().reveal('.experience-card', { delay: 700, origin: 'bottom'});
ScrollReveal().reveal('.contact-left', { delay: 300, origin: 'left'});
ScrollReveal().reveal('.service', { delay: 300, origin: 'left'});
ScrollReveal().reveal('.service-modal flex-center', { delay: 500, origin: 'right'});
ScrollReveal().reveal('.experience-card, .service-card, .education . portfolio .img-card', { delay: 400, origin: 'bottom', interval:200});
ScrollReveal().reveal('.footer .gruop', { delay: 400, origin: 'top', interval:200});
ScrollReveal().reveal('.hr', { delay: 400, origin: 'top'});
ScrollReveal().reveal('.follow group', { delay: 400, origin: 'left'});
ScrollReveal().reveal('.footer-container', { delay: 400, origin: 'right'});
ScrollReveal().reveal('.footer-copyright group', { delay: 400, origin: 'left'});




  