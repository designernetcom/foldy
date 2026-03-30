!function(a){"use strict";function e(){if(a(".main-header").length){var e=a(window).scrollTop(),t=a(".main-header"),s=a(".scroll-to-top");e>=200?(t.addClass("fixed-header"),s.fadeIn(300)):(t.removeClass("fixed-header"),s.fadeOut(300))}}if(e(),a(".main-header li.dropdown ul").length&&(a(".main-header li.dropdown").append('<div class="dropdown-btn"><span class="fa fa-angle-down"></span></div>'),a(".main-header li.dropdown .dropdown-btn").on("click",function(){a(this).prev("ul").slideToggle(500)}),a(".fullscreen-menu .navigation li.dropdown > a").on("click",function(){a(this).next("ul").slideToggle(500)}),a(".navigation li.dropdown > a").on("click",function(a){a.preventDefault()}),a(".main-header .navigation li.dropdown > a,.hidden-bar .side-menu li.dropdown > a").on("click",function(a){a.preventDefault()})),a(".hidden-bar,.fullscreen-menu").length){var t=a(".hidden-bar"),s=a(".nav-toggler"),n=a(".hidden-bar-closer,.close-menu");a(".hidden-bar-wrapper").mCustomScrollbar(),s.on("click",function(){a("body").addClass("visible-menu-bar"),t.addClass("visible-sidebar")}),n.on("click",function(){a("body").removeClass("visible-menu-bar"),t.removeClass("visible-sidebar")})}if(a(".custom-select-box").length&&a(".custom-select-box").selectmenu().selectmenu("menuWidget").addClass("overflow"),a(".filter-list").length&&a(".filter-list").mixItUp({}),a(".count-box").length&&a(".count-box").appear(function(){var e=a(this),t=e.find(".count-text").attr("data-stop"),s=parseInt(e.find(".count-text").attr("data-speed"),10);e.hasClass("counted")||(e.addClass("counted"),a({countNum:e.find(".count-text").text()}).animate({countNum:t},{duration:s,easing:"linear",step:function(){e.find(".count-text").text(Math.floor(this.countNum))},complete:function(){e.find(".count-text").text(this.countNum)}}))},{accY:0}),a(".main-slider-carousel").length&&a(".main-slider-carousel").owlCarousel({animateOut:"fadeOut",animateIn:"fadeIn",loop:!0,margin:0,nav:!0,autoHeight:!0,smartSpeed:500,autoplay:6e3,navText:['<span class="flaticon-back-5"></span>','<span class="flaticon-next-7"></span>'],responsive:{0:{items:1},600:{items:1},800:{items:1},1024:{items:1},1200:{items:1}}}),a(".team-carousel").length&&a(".team-carousel").owlCarousel({loop:!0,margin:30,nav:!0,autoHeight:!1,smartSpeed:500,autoplay:5e3,navText:['<span class="fa fa-angle-left"></span>','<span class="fa fa-angle-right"></span>'],responsive:{0:{items:1},600:{items:2},800:{items:3},1024:{items:3},1200:{items:3}}}),a(".widget-news-carousel").length&&a(".widget-news-carousel").owlCarousel({loop:!0,margin:0,nav:!0,autoHeight:!0,smartSpeed:500,autoplay:5e3,navText:['<span class="fa fa-angle-left"></span> Prev','Next <span class="fa fa-angle-right"></span>'],responsive:{0:{items:1},600:{items:1},800:{items:1},1024:{items:1},1200:{items:1}}}),a(".single-item-carousel").length&&a(".single-item-carousel").owlCarousel({loop:!0,margin:0,nav:!0,smartSpeed:500,autoplay:4e3,navText:['<span class="fa fa-angle-left"></span>','<span class="fa fa-angle-right"></span>'],responsive:{0:{items:1},480:{items:1},600:{items:1},800:{items:1},1024:{items:1}}}),a(".project-single-carousel").length&&a(".project-single-carousel").owlCarousel({animateOut:"slideOutDown",animateIn:"fadeIn",loop:!0,margin:0,nav:!0,smartSpeed:500,autoplay:4e3,navText:['<span class="fa fa-angle-left"></span>','<span class="fa fa-angle-right"></span>'],responsive:{0:{items:1},480:{items:1},600:{items:1},800:{items:1},1024:{items:1}}}),a(".three-item-carousel").length&&a(".three-item-carousel").owlCarousel({loop:!0,margin:30,nav:!0,smartSpeed:500,autoplay:4e3,navText:['<span class="fa fa-angle-left"></span>','<span class="fa fa-angle-right"></span>'],responsive:{0:{items:1},480:{items:1},600:{items:1},700:{items:2},800:{items:2},1024:{items:3}}}),a(".four-item-carousel").length&&a(".four-item-carousel").owlCarousel({loop:!0,margin:30,nav:!0,smartSpeed:500,autoplay:4e3,navText:['<span class="fa fa-angle-left"></span>','<span class="fa fa-angle-right"></span>'],responsive:{0:{items:1},480:{items:1},600:{items:2},800:{items:3},1024:{items:4}}}),a(".sponsors-carousel").length&&a(".sponsors-carousel").owlCarousel({loop:!0,margin:30,nav:!0,smartSpeed:500,autoplay:4e3,navText:['<span class="fa fa-angle-left"></span>','<span class="fa fa-angle-right"></span>'],responsive:{0:{items:1},480:{items:2},600:{items:3},800:{items:4},1024:{items:5}}}),a(".shop-page .image-carousel").length&&a(".shop-page .thumbs-carousel").length){var o=a(".shop-page .image-carousel"),i=a(".shop-page .thumbs-carousel"),l=!1;o.owlCarousel({loop:!0,items:1,margin:0,nav:!1,navText:['<span class="icon fa fa-angle-left"></span>','<span class="icon fa fa-angle-right"></span>'],dots:!1,autoplay:!0,autoplayTimeout:5e3}).on("changed.owl.carousel",function(a){l||(l=!1,i.trigger("to.owl.carousel",[a.item.index,500,!0]),l=!1)}),i.owlCarousel({loop:!0,margin:20,items:1,nav:!0,navText:['<span class="icon fa fa-angle-left"></span>','<span class="icon fa fa-angle-right"></span>'],dots:!1,center:!1,autoplay:!0,autoplayTimeout:5e3,responsive:{0:{items:2,autoWidth:!1},400:{items:2,autoWidth:!1},600:{items:3,autoWidth:!1},900:{items:5,autoWidth:!1},1e3:{items:4,autoWidth:!1}}}).on("click",".owl-item",function(){o.trigger("to.owl.carousel",[a(this).index(),500,!0])}).on("changed.owl.carousel",function(a){l||(l=!0,o.trigger("to.owl.carousel",[a.item.index,500,!0]),l=!1)})}a(".quantity-spinner").length&&a("input.quantity-spinner").TouchSpin({verticalbuttons:!0}),a(".project-tab").length&&a(".project-tab .product-tab-btns .p-tab-btn").on("click",function(e){e.preventDefault();var t=a(a(this).attr("data-tab"));if(a(t).hasClass("actve-tab"))return!1;a(".project-tab .product-tab-btns .p-tab-btn").removeClass("active-btn"),a(this).addClass("active-btn"),a(".project-tab .p-tabs-content .p-tab").removeClass("active-tab"),a(t).addClass("active-tab")}),a(".tabs-box").length&&a(".tabs-box .tab-buttons .tab-btn").on("click",function(e){e.preventDefault();var t=a(a(this).attr("data-tab"));if(a(t).is(":visible"))return!1;t.parents(".tabs-box").find(".tab-buttons").find(".tab-btn").removeClass("active-btn"),a(this).addClass("active-btn"),t.parents(".tabs-box").find(".tabs-content").find(".tab").fadeOut(0),t.parents(".tabs-box").find(".tabs-content").find(".tab").removeClass("active-tab"),a(t).fadeIn(300),a(t).addClass("active-tab")}),a(".project-carousel").length&&a(".project-carousel").owlCarousel({loop:!0,margin:0,nav:!0,smartSpeed:700,autoplay:5e3,navText:['<span class="fa fa-angle-left"></span>','<span class="fa fa-angle-right"></span>'],responsive:{0:{items:1},600:{items:2},800:{items:2},1024:{items:3},1200:{items:4},1400:{items:5}}}),a(".time-countdown").length&&a(".time-countdown").each(function(){var e=a(this),t=a(this).data("countdown");e.countdown(t,function(e){a(this).html(e.strftime('<div class="counter-column"><span class="count">%D</span>Days</div> <div class="counter-column"><span class="count">%H</span>Hours</div>  <div class="counter-column"><span class="count">%M</span>Minutes</div>  <div class="counter-column"><span class="count">%S</span>Seconds</div>'))})}),a(".accordion-box").length&&a(".accordion-box").on("click",".acc-btn",function(){var e=a(this).parents(".accordion-box"),t=a(this).parents(".accordion");if(!0!==a(this).hasClass("active")&&a(e).find(".accordion .acc-btn").removeClass("active"),a(this).next(".acc-content").is(":visible"))return!1;a(this).addClass("active"),a(e).children(".accordion").removeClass("active-block"),a(e).find(".accordion").children(".acc-content").slideUp(300),t.addClass("active-block"),a(this).next(".acc-content").slideDown(300)}),a(".lightbox-image").length&&a(".lightbox-image").fancybox({openEffect:"fade",closeEffect:"fade",helpers:{media:{}}}),a("#contact-form").length&&a("#contact-form").validate({rules:{firstname:{required:!0},email:{required:!0,email:!0},phone:{required:!0},subject:{required:!0},message:{required:!0}}}),a(".scroll-to-target").length&&a(".scroll-to-target").on("click",function(){var e=a(this).attr("data-target");a("html, body").animate({scrollTop:a(e).offset().top},1500)}),a(".wow").length&&new WOW({boxClass:"wow",animateClass:"animated",offset:0,mobile:!0,live:!0}).init(),a(window).on("scroll",function(){e()}),a(window).on("load",function(){a(".preloader").length&&a(".preloader").delay(200).fadeOut(500)})}(window.jQuery);


function runWhenIdle(fn) {
  if ("requestIdleCallback" in window) {
    requestIdleCallback(fn);
  } else {
    setTimeout(fn, 200);
  }
}

// Example
runWhenIdle(() => {
  initSliders();
  initCounters();
  initObservers();
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".animate").forEach(el => {
  observer.observe(el);
});

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      loadSection(e.target);
      sectionObserver.unobserve(e.target);
    }
  });
});

document.querySelectorAll(".lazy-section").forEach(s => {
  sectionObserver.observe(s);
});

$('.owl-carousel').owlCarousel({
  items: 3,
  smartSpeed: 600,
  responsiveRefreshRate: 200, // reduces reflows
  autoWidth: false
});


// CRITICAL only
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initHero();
});

// NON-CRITICAL
window.addEventListener('load', () => {
  initSliders();
  initCounters();
  initAnimations();
});

let mapLoaded = false;

function loadMap() {
  if (mapLoaded) return;
  mapLoaded = true;

  const s = document.createElement('script');
  s.src = 'https://maps.googleapis.com/maps/api/js?key=KEY';
  s.defer = true;
  document.body.appendChild(s);
}


self.addEventListener('fetch', event => {
  if (event.request.url.includes('maps.googleapis.com')) {
    event.respondWith(
      caches.open('maps-cache').then(cache =>
        cache.match(event.request).then(resp =>
          resp || fetch(event.request).then(networkResp => {
            cache.put(event.request, networkResp.clone());
            return networkResp;
          })
        )
      )
    );
  }
});

