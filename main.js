const filterBtns = document.querySelectorAll('button[data-filter]');
const products = document.querySelectorAll('.product');

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter"); 
    products.forEach(product => {
      if (
  filter === "all" ||
  product.getAttribute("data-category").toLowerCase() === filter.toLowerCase()
) {
  product.style.display = "";
} else {
  product.style.display = "none";
}
    });
  });
});
filterBtns.forEach(btn=>{
  btn.addEventListener('click', function () {
filterBtns.forEach(btn=>btn.classList.remove('active'));
this.classList.add('active')
  })
})

/*const modal=document.getElementById("myModal")
const openBtn = document.querySelector("#openModal")
const closeBtn =document.querySelector("#closeModal")

openBtn.onclick=function(){
  modal.style.display="flex"
}
closeBtn.onclick=function (){
  modal.style.display="none"
}
let detailsbtn=document.getElementById('openModal')
let close=document.getElementById('close')
function openModal(){
  close.onclick=document.querySelector('#myModal').style.display='none'
}

const swiper = new Swiper('.swiper', {
  loop: false,
  autoplay: false,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  
});*/

document.querySelectorAll(".product").forEach(product => {
  const openBtn = product.querySelector(".openModal");
  const modal = product.querySelector(".modal");
  const closeBtn = product.querySelector(".close");
  const swiperEl = product.querySelector(".swiper");

  // افتح المودال
  openBtn.addEventListener("click", () => {
    modal.style.display = "flex";

    // كل ما يفتح المودال يعمل init للـ swiper الخاص بيه
    new Swiper(swiperEl, {
      loop: true,
      autoplay: { delay: 2500, disableOnInteraction: false },
      pagination: {
        el: product.querySelector(".swiper-pagination"),
        clickable: true,
      },
      navigation: {
        nextEl: product.querySelector(".swiper-button-next"),
        prevEl: product.querySelector(".swiper-button-prev"),
      },
    });
  });

  // اقفل المودال
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
});