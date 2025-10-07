const swiper = new Swiper('.swiper', {
    slidesPerView: 1,
    loop: true,         // Loop through the slides
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    scrollbar: {
        el: '.swiper-scrollbar',
        draggable: true,
    },
    autoplay: {
        delay: 5000,  // Auto-slide every 3 seconds
        disableOnInteraction: false,  // Keep auto-sliding after interaction
    },
});

const swiper2 = new Swiper('.swiper2', {
    slidesPerView: 3,
    spaceBetween: 35,
    slidePerGroup:1,
    loop: true,     
        // Loop through the slides
    fade: true,
    centerSlide: true,
    grabCursor:true,
    loopFillGroupWithBlank: true,

    autoplay: {
        delay: 5000,  // Auto-slide every 3 seconds
    },
    speed: 400,
  // using "ratio" endpoints
  breakpoints: {
    320: {
      slidesPerView: 1,
      
    },
    768: {
      slidesPerView: 2,
      
    },
    968: {
      slidesPerView: 3,
      
    },
  }
});

const swiper3 = new Swiper('.swiper3', {
  slidesPerView: 2,
  spaceBetween: 35,
  slidePerGroup:1,
  loop: true,     // Loop through the slides
  fade: true,
  centerSlide: true,
  grabCursor:true,
  loopFillGroupWithBlank: true,
  
  autoplay: {
      delay: 5000,  // Auto-slide every 5 seconds
  },
  speed: 400,

breakpoints: {
  320: {
    slidesPerView: 1,
    
  },
  768: {
    slidesPerView: 2,
    
  },
  968: {
    slidesPerView: 2,
    
  },
}
});

const swiper4 = new Swiper('.swiper4', {
  slidesPerView: 1,
  spaceBetween: 95,
  slidePerGroup:1,
  loop: true,     // Loop through the slides
  fade: true,
  centerSlide: true,
  grabCursor:true,
  loopFillGroupWithBlank: true,
  
  autoplay: {
      delay: 5000,  // Auto-slide every 5 seconds
  },
  speed: 400,

breakpoints: {
  320: {
    slidesPerView: 1,
    
  },
  768: {
    slidesPerView: 1,
    
  },
  968: {
    slidesPerView: 1,
    
  },
}
});