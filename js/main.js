$(document).ready(function() {
    // Mobile Menu
    $('.header').on('click', '.menu-btn', function(e) {
        e.preventDefault();
        $(this).toggleClass('active');
        $('.header').toggleClass('menu-open');
        $('body').toggleClass('overflow-hidden')
    }) 
    // Reviews Slider
    $('.reviews-slider').slick({
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        prevArrow: $('.slider-arrows .prev'),
        nextArrow: $('.slider-arrows .next'),
    });

    // Faqs Item
    $('.faqs-item').on('click', '.faq-title', function(e) {
        e.preventDefault();
        $(this).toggleClass('active');
        $(this).siblings('.faq-content').slideToggle().toggleClass('show');
    })

})