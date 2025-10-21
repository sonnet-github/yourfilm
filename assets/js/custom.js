jQuery(document).ready(function($) {
    $('.video-btn-zoom a').on('click', function(e) {
        e.preventDefault();

        $('.hero-wrap').toggleClass('hero-video-activated');

        var video = $('.video-container video').get(0);

        if (video) {
            if ($('.hero-wrap').hasClass('hero-video-activated')) {
                video.play(); 
            } else {
                video.pause(); 
                video.currentTime = 0; 
            }
        }
    });
});


jQuery('.rw-bot-bot-wrap-slide').slick({
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    arrows: false,
    focusOnSelect: true,
    asNavFor: '.rw-bot-slide-right',
    responsive: [
    {
        breakpoint: 767,
        settings: {
        slidesToShow: 2,
        centerMode: false,
        slidesToScroll: 1,
        },
    },
    {
        breakpoint: 481,
        settings: {
        slidesToShow: 2,
        dots: false,
        centerMode: false,
        slidesToScroll: 1,
        },
    }
    ],
});

jQuery('.rw-bot-slide-right').slick({
    dots: false,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    arrows: false,
    fade: true,
    asNavFor: '.rw-bot-bot-wrap-slide'
});

jQuery(document).ready(function($) {
    $('.rw-bot-bot-wrap-slide-item a').on('click', function(e) {
        e.preventDefault();
    });
});

jQuery(document).ready(function($) {
    var players = [];

    // Initialize all Vimeo iframes
    $('.rw-bot-item iframe').each(function() {
        var player = new Vimeo.Player(this);
        players.push(player);

        // When a player starts playing
        player.on('play', function() {
            // Pause all other players
            players.forEach(function(otherPlayer) {
                if (otherPlayer !== player) {
                    otherPlayer.pause();
                }
            });
        });
    });
});

jQuery(document).ready(function($) {
    var $slider = $('.rw-bot-bot-wrap-slide');

    $('.rw-bot-slide-left a').on('click', function(e) {
        e.preventDefault();

        var $lastSlide = $slider.find('.slick-slide').not('.slick-cloned').last();

        $slider.find('.slick-slide').removeClass('last-slide-id');
        $lastSlide.addClass('last-slide-id');
    });
});

jQuery(document).ready(function($) {
    $('.elementor-testimonial').each(function() {
        var $testimonial = $(this);
        var $title = $testimonial.find('.elementor-testimonial__title');
        var $text = $testimonial.find('.elementor-testimonial__text');

        // Move title under its own text only
        $title.insertAfter($text);
    });

    $('.elementor-testimonial').each(function() {
        var $testimonial = $(this);
        var $stars = $testimonial.find('.elementor-star-rating');
        var $name = $testimonial.find('.elementor-testimonial__name');

        // Move the star rating above the name
        $stars.insertBefore($name);
    });
});
