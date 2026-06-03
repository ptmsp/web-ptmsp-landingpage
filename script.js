// Custom JavaScript for PT Mitra Semesta Persada
// You can add interactive elements or animations here.

$(document).ready(function(){
    // Example: Smooth scrolling for navigation links
    $("a.nav-link").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800, function(){
                window.location.hash = hash;
            });
        }
    });

    // Example: Initialize Bootstrap Carousel
    $('.carousel').carousel({
        interval: 5000 // Adjust as needed
    });
});
