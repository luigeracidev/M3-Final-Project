const swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: false,
    watchSlidesProgress: true,

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    // Default parameters
    slidesPerView: 1,
    spaceBetween: 10,
    // Responsive breakpoints
    breakpoints: {
        // when window width is >= 320px
        320: {
            slidesPerView: 2,
            spaceBetween: 5
        },
        // when window width is >= 480px
        480: {
            slidesPerView: 3,
            spaceBetween: 5
        },
        // when window width is >= 640px
        640: {
            slidesPerView: 6,
            spaceBetween: 5,
            slidesOffsetAfter: 50,
        }
    }
})

//intersection object

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            observer.unobserve(entry.target)
        }
    })
}, { threshold: 0.5 })

document.querySelectorAll(".film").forEach(function (film) {
    observer.observe(film)
})