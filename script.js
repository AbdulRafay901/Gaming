const menu = document.querySelectorAll("#menu");
const links = document.querySelectorAll(".navbar-links");
const links_a = document.querySelectorAll(".navbar-links a");
const home = document.querySelectorAll("#home");

menu.forEach(menus => {
    menus.addEventListener("click", (() => {
    links.forEach(linkss => {
        linkss.classList.toggle("navbar-links-javascript");
    })
    links_a.forEach(links_aa => {
        links_aa.classList.toggle("navbar-links-a-javascript");
    })
    home.forEach(homes => {
         homes.classList.toggle("home-javascript")

    })
       
    
}))
})

window.addEventListener("scroll", (() => {

   const sticky_navbar = document.querySelector("#sticky-navbar"); 

    if(window.scrollY > 10){
        sticky_navbar.classList.add("sticky-navbar-javascript");
    }
    else{
        sticky_navbar.classList.remove("sticky-navbar-javascript");

    }
}))





// Slide 1 Start 

var swiper = new Swiper(".mySwiper", {
      slidesPerView: 6,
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

       breakpoints: {

        

          0: {
          slidesPerView: 2,
          spaceBetween: 70,
        },
        375: {
          slidesPerView: 3,
          spaceBetween: 40,
        },
        768: {
          slidesPerView: 4,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 5,
          spaceBetween: 50,
        },
         1200: {
          slidesPerView: 6,
          spaceBetween: 50,
        },
      },
    });

    // Slide 1 End 


    // Slider 2 Start

     var swiper = new Swiper(".mySwiper2", {
      slidesPerView: 2,
      spaceBetween: 0,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
        breakpoints: {

           0: {
          slidesPerView: 1,
          spaceBetween: 20,
        },  
          768: {
          slidesPerView: 1,
          spaceBetween: 100,
        },
         992: {
          slidesPerView: 2,
          spaceBetween: 0,
        },
      },
    });


    // Slider 2 End


    // Section --- 4 --- Start



    const section4_button = document.querySelectorAll(".section4-slider-button");
    const video_div = document.querySelector("#video");

    section4_button.forEach(all_button => {
      all_button.addEventListener("click", (() => {
      video_div.style.opacity = 1;
      video_div.style.visibility = "visible";
      document.getElementById("video").innerHTML = `<iframe width="85%" height="80%" src="https://www.youtube.com/embed/pBFQdxA-apI?si=d7Dys89PS3umDCWM" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    }))
    })

    // Section --- 4 --- End