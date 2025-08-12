// what you get slider
const swipers = new Swiper(".product_thumb_slider", {
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: 1,
  autoplay:false,
  breakpoints: {
    1380: {
      slidesPerView: 1,
    },
    1199: {
      slidesPerView: 1
    },
    1000: {
      slidesPerView: 1
    },
    767: {
      slidesPerView: 1,
    },
    520: {
      slidesPerView: 1,
    },
    400: {
      slidesPerView: 1,
    },
    320: {
      slidesPerView: 1,
    },
  },

  

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  }

});


// banner slider
const swiper = new Swiper(".hero-slider", {
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: 1,

  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },

   // Navigation arrows
   navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

});

