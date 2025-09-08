const searchButton = document.getElementById('search-button'),
      searchClose = document.getElementById('search__close'),
      searchContent = document.getElementById('search-content');

if (searchButton) {
    searchButton.addEventListener('click', () => {
        searchContent.classList.add('show-search'); 
    });
}

if (searchClose) {
    searchClose.addEventListener('click', () => {
        searchContent.classList.remove('show-search'); 
    });
}

/* ==============  ADD SHADOW HEADER     ============== */
const shadowHeader = () =>{
    const header = document.getElementById('header')

    this.scrollY >=50 ? header.classList.add('shadow-header')
                      : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/* ==============  HOME SWIPER     ============== */
let swiperHome = new Swiper('.home__swiper', {
    loop: true,
    spaceBetween: 16, // Adjust spacing as needed
    grabCursor: true,
    slidesPerView: 'auto', // Corrected typo
    centeredSlides: 'auto', // Corrected value

    autoplay:{
        delay: 2000,
        disableOnInteraction: false,
    },

    breakpoints:{
        1220:{
            spaceBetween: -32,
        }
    }
});

/* ==============  FEATURE SWIPER     ============== */
let swiperFeatured = new Swiper('.featured__swiper', {
    loop: true,
    spaceBetween: 16, // Adjust spacing as needed
    grabCursor: true,
    slidesPerView: 'auto',
    centeredSlides: false, // Corrected value

    navigation: {
        nextEl: '.swiper-button-next', // Selector for the "Next" button
        prevEl: '.swiper-button-prev', // Selector for the "Previous" button
    },

    breakpoints: {
        1150: {
            slidesPerView: 4,
            centeredSlides: false,
        }
    }
});

/* ==============  SHOW SCROLL UP     ============== */
const scrollUP =()=>{
    const scrollUP = document.getElementById('scroll-up')

    this.scrollY>=350 ? scrollUP.classList.add('show-scroll') 
                      : scrollUP.classList.remove('show-scroll')
}
window.addEventListener('scroll',scrollUP)

/* ==============  DARK THEME   <i class='bx bx-sun' ></i>  ============== */
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'bx-sun';

// Previously selected theme (if user selected one)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// Get current theme and icon
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'bx-moon' : 'bx-sun';

// Apply the previously selected theme and icon
if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
  themeButton.classList[selectedIcon === 'bx-moon' ? 'add' : 'remove'](iconTheme);
}

// Add event listener to toggle theme
themeButton.addEventListener('click', () => {
  document.body.classList.toggle(darkTheme);
  themeButton.classList.toggle(iconTheme);

  // Save the current theme and icon to localStorage
  localStorage.setItem('selected-theme', getCurrentTheme());
  localStorage.setItem('selected-icon', getCurrentIcon());
});

