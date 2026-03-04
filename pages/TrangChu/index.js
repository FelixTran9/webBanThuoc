const newsList = document.querySelector('.news-list');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const width = document.querySelector('.news-item').offsetWidth;


document.addEventListener('DOMContentLoaded', function () {
  // Khởi tạo Splide
  new Splide('.splide', {
    type: 'loop',           
    perPage: 1,                   
    lazyLoad: 'nearby',     
    autoplay: true,         
    interval: 3000,         
    pauseOnHover: true, 
    rewind: true,    
    breakpoints: {
      768: {
        height: '20rem',
      },
    },
  }).mount();
});


function updateButtons() {
  // Nếu ở đầu danh sách
  if (newsList.scrollLeft <= 0) {
    prevBtn.classList.add('hidden');
  } else {
    prevBtn.classList.remove('hidden');
  }

  // Nếu ở cuối danh sách
  if (newsList.scrollWidth - newsList.clientWidth - newsList.scrollLeft <= 1) {
    nextBtn.classList.add('hidden');
  } else {
    nextBtn.classList.remove('hidden');
  }
}



// Ban đầu kiểm tra luôn
updateButtons();

prevBtn.addEventListener('click', () => {
  newsList.scrollBy({
    left: -width,
    behavior: 'smooth'
  });
});

nextBtn.addEventListener('click', () => {
  newsList.scrollBy({
    left: width,
    behavior: 'smooth'
  });
});

// Mỗi khi scroll, cập nhật nút
newsList.addEventListener('scroll', updateButtons);
splide.mount();


