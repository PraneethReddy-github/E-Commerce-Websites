let searchForm = document.querySelector('.search-form');
document.querySelector('#search-btn').onclick = () =>{
    searchForm.classList.toggle('active');
    navbar.classList.remove('active');
}
function search()
{
const input = document.getElementById("sb");
const elementsList = document.getElementById("searchele");
let elementsListItems = elementsList.getElementsByTagName("li");
const filter = () => {
  let filterValue = input.value.toUpperCase();
  filterValue === "" ? elementsList.style.display = "none" : elementsList.style.display = "block";
  for(i=0; i<elementsListItems.length; i++) {
    if (elementsListItems[i].innerHTML.toUpperCase().indexOf(filterValue) !== -1) {
      elementsListItems[i].style.display = "";
    } else {
      elementsListItems[i].style.display = "none";
    }
  }
}
input.addEventListener("input", (event) => {
  filter();
})}
window.onscroll = () =>{
    searchForm.classList.remove('active');
    navbar.classList.remove('active');
}

var swiper = new Swiper(".product-slider", {
    loop:true,
    spaceBetween: 20,
    autoplay: {
        delay: 7500,
        disableOnInteraction: false,
    },
    centeredSlides: true,
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1020: {
        slidesPerView: 3,
      },
    },
});

function initParadoxWay() {
  "use strict"; 
  if ($(".testimonials-carousel").length > 0) {
      var j2 = new Swiper(".testimonials-carousel .swiper-container", {
          slidesPerView: 1,
          spaceBetween: 20,
          loop: true,
          grabCursor: true,
          centeredSlides: true,
          pagination: {
              el: '.tc-pagination',
              clickable: true,
              dynamicBullets: true,
          },
          navigation: {
              nextEl: '.listing-button-next',
              prevEl: '.listing-button-prev',
          },
          breakpoints: {
              1024: {
                  slidesPerView: 4,
              },
              
          }
      });
  }  
}
$(document).ready(function () {
  initParadoxWay();
});

function subjs(){
  alert("Thank You! Your Queries has been submitted");
}
function endsubjs(){
  document.getElementById("jstext").innerHTML = "<div style='font-size: 25px;'>Submitted ! Keep in Touch</div>";
}
