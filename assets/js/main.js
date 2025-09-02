$(document).ready(function () {
    // Smooth scrolling for nav links
    $('a.nav-link').on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70
            }, 800);
        }
    });

    // Animate features on scroll
    $(window).scroll(function () {
        $('.feature-card').each(function () {
            if ($(this).isInViewport()) {
                $(this).addClass('animate__animated animate__fadeInUp');
            }
        });
    });

    // Custom viewport checker
    $.fn.isInViewport = function () {
        var elementTop = $(this).offset().top;
        var elementBottom = elementTop + $(this).outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        return elementBottom > viewportTop && elementTop < viewportBottom;
    };
});

// -------------------- Services Icons Boxes Start --------------------

const servicesContainer = document.getElementById('services_container');

if (servicesContainer) {
    const services = [
        { icon: 'mobile.svg', name: 'Mobile<br>Recharge' },
        { icon: 'dth.svg', name: 'DTH' },
        { icon: 'electricity.svg', name: 'Electricity' },
        { icon: 'gas_cylinder.svg', name: 'Gas' },
        { icon: 'redeem_code.svg', name: 'Redeem<br>Code' },
        { icon: 'water.svg', name: 'Water' },
        { icon: 'piped_gas.svg', name: 'Piped<br>Gas' },
        { icon: 'fastag.svg', name: 'Fastag' },
        { icon: 'loan_repayment.svg', name: 'Loan<br>Repayment' },
        { icon: 'landline.svg', name: 'Landline' },
        { icon: 'broadband.svg', name: 'Broadband' },
        { icon: 'more.svg', name: 'More' },
    ];
    services.forEach(service => {
        const serviceHTML = `
            <div class="col">
                <div class="service-card redirect-link">
                    <img src="./assets/Main_style/assets/image/icons/${service.icon}" alt="${service.name}" class="mb-2" style="width: 64px; height: 64px;">
                    <p class="text-secondary fs-6 fw-semibold m-0">${service.name}</p>
                </div>
            </div>
        `;
        servicesContainer.innerHTML += serviceHTML;
    });
}

// -------------------- Services Icons Boxes End --------------------

// -------------------- Article Start --------------------

const articleContainer = document.getElementById('article_container');

if (articleContainer) {

    const articles = [
        {
            title: 'Mobile Recharge',
            p: [
                'TradGo simplifies online mobile recharge and bill payments across India, offering seamless services for all major telecom operators, including Airtel, Vodafone, Jio, and BSNL.',
                'With cutting-edge encryption technology, TradGo ensures secure transactions through multiple payment options like credit/debit cards, net banking, e-wallets, and UPI.'
            ],
            btnTitle: 'Recharge Now',
            operatorsImg: [
                './assets/Main_style/assets/image/operators/mobile/Jio.svg',
                './assets/Main_style/assets/image/operators/mobile/Airtel.svg',
                './assets/Main_style/assets/image/operators/mobile/Bsnl.svg',
                './assets/Main_style/assets/image/operators/mobile/vodafone.svg'
            ],
            src: './assets/Main_style/assets/image/mobile/01.png',
            alt: 'mobile'
        }, {
            title: 'DTH Recharge',
            p: [
                'TradGo is a rapidly growing platform designed to simplify your DTH (Direct to Home) recharge experience',
                'Enjoy fast, hassle-free recharges for all major operators, including Airtel DTH, Tata Sky, Videocon D2H, Dish TV, and more—all in one place!',
            ],
            btnTitle: 'Recharge Now',
            operatorsImg: [
                './assets/Main_style/assets/image/operators/dth/Airtel.svg',
                './assets/Main_style/assets/image/operators/dth/D2h_logo_Brand 1.svg',
                './assets/Main_style/assets/image/operators/dth/Group_10120.svg',
                './assets/Main_style/assets/image/operators/dth/image.svg',
                './assets/Main_style/assets/image/operators/dth/image-1.svg'
            ],
            src: './assets/Main_style/assets/image/mobile/02.png',
            alt: 'dth'
        }, {
            title: 'Electricity Bill Payment',
            p: [
                'With TradGo, paying your electricity bills is quick, secure, and hassle-free. We support a wide range of providers, including SBPDCL, BSES Rajdhani, TATA Power, BEST Mumbai, Adani Electricity, and many others.',
                'Pay your electricity bill instantly – avoid late fees and enjoy uninterrupted power. Just select the bill option, enter your consumer number, view details, and pay in seconds!',
            ],
            btnTitle: 'Bill Pay Now',
            operatorsImg: [
                './assets/Main_style/assets/image/operators/electricity_bill/torrent.svg',
                './assets/Main_style/assets/image/operators/electricity_bill/adani.svg',
                './assets/Main_style/assets/image/operators/electricity_bill/best.svg',
                './assets/Main_style/assets/image/operators/electricity_bill/mahavitaran.svg'
            ],
            src: './assets/Main_style/assets/image/mobile/03.png',
            alt: 'electricity'
        }
    ];

    articles.forEach((article) => {
        let articleHTML = `
        <section class="article-section">
            <div class="row align-items-centr p-4 article-bg">
                <div class="col my-auto">
                    <h1 class="fs-1">${article.title}</h1>
        `;
        article.p.forEach((p) => {
            articleHTML += `<p class="fs-6">${p}</p>`;
        });
        articleHTML += `
                    <button class="btn btn-primary fs-3">${article.btnTitle} <i class="fa fa-arrow-right" aria-hidden="true"></i></button>
                    <div class="d-flex mt-3 gap-3">
        `;
        article.operatorsImg.forEach((operatorsImg) => {
            articleHTML += `<img src="${operatorsImg}" class="rounded-circle operator-img" />`;
        });
        articleHTML += `</div>
                </div>
                <div class="d-none d-md-block col my-auto">
                    <div class="hero-image" data-aos="zoom-in" data-aos-delay="300">
                        <div class="image-wrapper">
                            <img src="${article.src}" class="operator-img-mobile img-fluid float-end pe-3" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
        `;
        articleContainer.innerHTML += articleHTML;
    });

    article();
}

function article() {
    init();

    var g_containerInViewport;
    function init() {
        setStickyContainersSize();
        bindEvents();
    }

    function bindEvents() {
        window.addEventListener("wheel", wheelHandler);
    }

    function setStickyContainersSize() {
        document.querySelectorAll('.sticky-container').forEach(function (container) {
            const stikyContainerHeight = container.querySelector('.article-main').scrollWidth;
            container.setAttribute('style', 'height: ' + stikyContainerHeight + 'px');
        });
    }

    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return rect.top <= 0 && rect.bottom > document.documentElement.clientHeight;
    }

    function wheelHandler(evt) {

        const containerInViewPort = Array.from(document.querySelectorAll('.sticky-container')).filter(function (container) {
            return isElementInViewport(container);
        })[0];

        if (!containerInViewPort) {
            return;
        }

        var isPlaceHolderBelowTop = containerInViewPort.offsetTop < document.documentElement.scrollTop;
        var isPlaceHolderBelowBottom = containerInViewPort.offsetTop + containerInViewPort.offsetHeight > document.documentElement.scrollTop;
        let g_canScrollHorizontally = isPlaceHolderBelowTop && isPlaceHolderBelowBottom;

        if (g_canScrollHorizontally) {
            containerInViewPort.querySelector('.article-main').scrollLeft += evt.deltaY;
        }
    }
};

// -------------------- Article End --------------------

// -------------------- Gift Card Section Start --------------------

document.addEventListener("DOMContentLoaded", function () {
    const giftcardContainer = document.getElementById('carouselInner');
    if (giftcardContainer) {

        const items = [
            { src: './assets/Main_style/assets/image/brands_gift_card/arrow.svg', name: 'arrow' },
            { src: './assets/Main_style/assets/image/brands_gift_card/bigbasket.svg', name: 'bigbasket' },
            { src: './assets/Main_style/assets/image/brands_gift_card/himalya.svg', name: 'himalya' },
            { src: './assets/Main_style/assets/image/brands_gift_card/makemytrip_holiday.svg', name: 'makemytrip_holiday' },
            { src: './assets/Main_style/assets/image/brands_gift_card/myntra.svg', name: 'myntra' },
            { src: './assets/Main_style/assets/image/brands_gift_card/pizza_hut.svg', name: 'pizza_hut' },
            { src: './assets/Main_style/assets/image/brands_gift_card/pvr_inox_cinemas.svg', name: 'pvr_inox_cinemas' },
            { src: './assets/Main_style/assets/image/brands_gift_card/sony_liv_6_month_subscription.svg', name: 'sony_liv_6_month_subscription' },
            { src: './assets/Main_style/assets/image/brands_gift_card/starbucks.svg', name: 'starbucks' },
            { src: './assets/Main_style/assets/image/brands_gift_card/tanishq_studded.svg', name: 'tanishq_studded' },
            { src: './assets/Main_style/assets/image/brands_gift_card/trends_man.svg', name: 'trends_man' },
            { src: './assets/Main_style/assets/image/brands_gift_card/westside.svg', name: 'westside' }
        ];

        // Run twice to create continuous scroll effect
        items.forEach((item) => {
            const giftcardHTML = `
            <div class="multi-carousel-item">
                <div class="img-container">
                    <img src="${item.src}" alt="Image 1">
                </div>
            </div>`;
            giftcardContainer.innerHTML += giftcardHTML;
        });
        carousel();
    }
});

function carousel() {
    // Configuration - dynamic based on screen size
    let itemsPerSlide = window.innerWidth < 720 ? 1 : 3; // Responsive items per slide
    const totalItems = document.querySelectorAll(".multi-carousel-item:not(.clone)").length; // Total real items (without clones)
    let slideBy = window.innerWidth < 720 ? 1 : 1; // How many items to advance/retreat per click

    // DOM elements
    const carousel = document.getElementById("multiCarousel");
    const carouselInner = document.getElementById("carouselInner");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    // Function to update configuration based on screen size
    function updateConfig() {
        const width = window.innerWidth;
        if (width < 425) {
            itemsPerSlide = 1;
            slideBy = 1;
        } else if (width < 720) {
            itemsPerSlide = 2;
            slideBy = 1;
        } else {
            itemsPerSlide = 3;
            slideBy = 1;
        }
    }

    // Dynamically add clone elements
    function initializeClones() {
        const originalItems = Array.from(
            document.querySelectorAll(".multi-carousel-item:not(.clone)")
        );

        // Clear existing clones
        document.querySelectorAll(".clone").forEach((clone) => clone.remove());

        // Prepend clones of last items
        const lastClones = originalItems
            .slice(-itemsPerSlide)
            .map((item) => {
                const clone = item.cloneNode(true);
                clone.classList.add("clone");
                return clone;
            })
            .reverse();
        lastClones.forEach((clone) => carouselInner.prepend(clone));

        // Append clones of first items
        const firstClones = originalItems.slice(0, itemsPerSlide).map((item) => {
            const clone = item.cloneNode(true);
            clone.classList.add("clone");
            return clone;
        });
        firstClones.forEach((clone) => carouselInner.append(clone));
    }

    // Calculate and set the height for carousel items (without heading dependency)
    function setCarouselHeight() {
        // Calculate available height without depending on heading element
        const windowHeight = window.innerHeight;
        const carouselContainer = carousel.closest(".container-fluid");

        // Get the carousel container's offset from top
        const containerRect = carouselContainer
            ? carouselContainer.getBoundingClientRect()
            : { top: 0 };
        const availableHeight = windowHeight - containerRect.top - 100; // 100px for padding/margins

        // Set a minimum height to ensure carousel is always visible
        const carouselHeight = Math.max(availableHeight, 300);

        document.documentElement.style.setProperty(
            "--carousel-height",
            `${carouselHeight}px`
        );
    }

    // Initial setup
    updateConfig();
    initializeClones();
    setCarouselHeight();

    // Start with the first real set of images
    let currentIndex = 0; // Index of current visible center image (0 to totalItems-1)
    let position = itemsPerSlide; // Real position considering clones
    let isAnimating = false;

    // Update carousel position
    function updateCarouselPosition(animate = true) {
        if (animate) {
            carouselInner.style.transition = "transform 0.5s ease";
        } else {
            carouselInner.style.transition = "none";
        }

        const translateX = (position * -100) / itemsPerSlide;
        carouselInner.style.transform = `translateX(${translateX}%)`;
    }

    // Initialize position
    updateCarouselPosition(false);

    // Handle transition end
    carouselInner.addEventListener("transitionend", function () {
        isAnimating = false;

        // Handle infinite loop logic
        if (position >= totalItems + itemsPerSlide) {
            position = itemsPerSlide + (position - (totalItems + itemsPerSlide));
            updateCarouselPosition(false);
        } else if (position < itemsPerSlide) {
            position = totalItems + position;
            updateCarouselPosition(false);
        }

        currentIndex = (position - itemsPerSlide) % totalItems;
    });

    // Navigation functions
    function next() {
        if (isAnimating) return;
        isAnimating = true;
        position += slideBy;
        updateCarouselPosition();
    }

    function prev() {
        if (isAnimating) return;
        isAnimating = true;
        position -= slideBy;
        updateCarouselPosition();
    }

    // Event listeners for buttons
    nextBtn.addEventListener("click", next);
    prevBtn.addEventListener("click", prev);

    // Mouse drag functionality
    let isDragging = false;
    let startX = 0;
    let startPosition = 0;

    // Prevent image drag
    const carouselImages = document.querySelectorAll("#carouselInner img");
    carouselImages.forEach((img) => {
        img.addEventListener("dragstart", (e) => {
            e.preventDefault();
        });
        img.style.pointerEvents = "none";
    });

    carousel.addEventListener("mousedown", startDrag);
    carousel.addEventListener("touchstart", startDrag, { passive: true });

    carousel.addEventListener("mousemove", drag);
    carousel.addEventListener("touchmove", drag, { passive: true });

    carousel.addEventListener("mouseup", endDrag);
    carousel.addEventListener("touchend", endDrag);
    carousel.addEventListener("mouseleave", endDrag);

    function startDrag(e) {
        if (e.target.tagName === "IMG") {
            e.preventDefault();
        }

        if (isAnimating) return;

        isDragging = true;
        startX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
        startPosition = position;
        carousel.classList.add("dragging");
        carouselInner.style.transition = "none";
        document.body.style.cursor = "grabbing";
        document.body.style.userSelect = "none";
        registerUserActivity();
    }

    function drag(e) {
        if (!isDragging) return;

        const x = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
        const walk = ((x - startX) / carousel.offsetWidth) * itemsPerSlide;
        const newPosition = startPosition - walk;
        const translateX = (newPosition * -100) / itemsPerSlide;
        carouselInner.style.transform = `translateX(${translateX}%)`;
    }

    function endDrag(e) {
        if (!isDragging) return;

        isDragging = false;
        carousel.classList.remove("dragging");
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
        carouselInner.style.transition = "transform 0.5s ease";

        const x = e.type?.includes("mouse")
            ? e.clientX
            : e.changedTouches
                ? e.changedTouches[0].clientX
                : startX;
        const walk = ((x - startX) / carousel.offsetWidth) * itemsPerSlide;

        if (walk > 0.2) {
            prev();
        } else if (walk < -0.2) {
            next();
        } else {
            updateCarouselPosition();
        }

        registerUserActivity();
    }

    // Keyboard navigation
    document.addEventListener("keydown", function (e) {
        if (
            carousel.offsetParent === null ||
            document.activeElement.tagName === "INPUT" ||
            document.activeElement.tagName === "TEXTAREA" ||
            document.activeElement.isContentEditable
        ) {
            return;
        }

        switch (e.key) {
            case "ArrowLeft":
                e.preventDefault();
                prev();
                registerUserActivity();
                break;
            case "ArrowRight":
                e.preventDefault();
                next();
                registerUserActivity();
                break;
        }
    });

    // Auto-advance system
    let autoAdvanceInterval;
    let userActivityTimeout;

    function startAutoAdvance() {
        clearInterval(autoAdvanceInterval);
        autoAdvanceInterval = setInterval(next, 1000);
    }

    function resetAutoAdvanceTimer() {
        clearTimeout(userActivityTimeout);
        clearInterval(autoAdvanceInterval);
        userActivityTimeout = setTimeout(startAutoAdvance, 1);
    }

    function registerUserActivity() {
        resetAutoAdvanceTimer();
    }

    startAutoAdvance();

    carousel.addEventListener("mouseenter", () => {
        clearInterval(autoAdvanceInterval);
    });

    carousel.addEventListener("mouseleave", () => {
        resetAutoAdvanceTimer();
    });

    carousel.addEventListener("click", registerUserActivity);
    carousel.addEventListener("wheel", registerUserActivity);

    // Handle window resize
    window.addEventListener("resize", function () {
        const wasMobile = itemsPerSlide === 1;
        updateConfig();
        setCarouselHeight();

        // Only reinitialize if mobile state changed
        if (
            (wasMobile && itemsPerSlide > 1) ||
            (!wasMobile && itemsPerSlide === 1)
        ) {
            initializeClones();
            position = itemsPerSlide; // Reset position
            updateCarouselPosition(false);
        }
    });
}

// -------------------- Gift Card Section End --------------------

// -------------------- Shopping Product Start --------------------

const shoppingProductContainer = document.getElementById('shopping_product_container');

if (shoppingProductContainer) {

    const items = [
        { src: './assets/Main_style/assets/image/product/earbuds_1.png', title: 'boAt Airdopes Drift', bg_color: "#F9F9F9", text: 'boAt Airdopes Drift TWS in Ear Earbuds, 40hrs Playback, Beast Mode (40ms Low Latency), Quad Mics with ENx Technology, Car-Shaped ID Design, ASAP Charge, IPX4 Water Resistance, Bluetooth v5.3' },
        { src: './assets/Main_style/assets/image/product/headphones_1.png', title: 'boAt - Rockerz 650', bg_color: "#F4F4F4", text: 'boAt Rockerz 650 Pro Bluetooth Wireless Headphones, Touch/Swipe Controls, Dolby Audio, Up to 80Hrs Battery, Dual Mics with ENx Technology, Fast Charge (10min = 12Hrs Playback), App Support, Dual Pairing, Bluetooth v5.3' },
        { src: './assets/Main_style/assets/image/product/neckband_1.png', title: 'OnePlus Bullets', bg_color: "#EAEAEA", text: 'OnePlus Bullets Wireless Z in-Ear Bluetooth Earphones with Mic' },
        { src: './assets/Main_style/assets/image/product/smartwatch_1.png', title: 'Noise ColorFit', bg_color: "#DDDDDD", text: 'Noise Icon Buzz 1.69" Display with Bluetooth Calling, Built-In Games, Voice Assistant Smartwatch ' }
    ];

    // Run twice to create continuous scroll effect
    items.forEach((item) => {
        const itemHTML = `
        <div class="col-12 col-md-6 col-lg-3 p-0 d-flex align-items-stretch">
            <div class="card text-start rounded-0 border border-0" style="background-color: ${item.bg_color}; width: 100%;">
                <img src="${item.src}" class="card-img-top" alt="...">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fs-3">${item.title}</h5>
                    <p class="card-text fs-6 mb-2 text-ellipsis-3">${item.text}</p>
                    <a href="#" class="btn border border-dark mt-auto align-self-start">Shop Now</a>
                </div>
            </div>
        </div>`;
        shoppingProductContainer.innerHTML += itemHTML;
    });
}

// -------------------- Shopping Product End --------------------

// -------------------- Testimonials Start --------------------

const aboutUsContainer = document.getElementById('testimonials_container');

if (aboutUsContainer) {

    const aboutUs = [
        { icon: 'pk.svg', name: 'Parmar Kinjal', star: 4.5, msg: 'Tradgo makes my life so much easier! 🌟 Quick recharges, seamless bill payments, and amazing cashback offers—everything I need in one app. The interface is super user-friendly, and transactions are always secure. Highly recommend for anyone looking for a reliable payment solution!' },
        { icon: 'kd.svg', name: 'Kartik Dholakiya', star: 4, msg: 'TradGo is a highly-rated app that offers a comprehensive solution for all types of mobile recharges, bill payments, and money transfers. Users appreciate its seamless user experience, quick transaction processing, and robust security measures. The app supports a wide range of payment methods and offers attractive cashback and rewards for its users. Its intuitive design and reliable customer support have contributed to its top ratings, making it a favorite among users seeking efficient and hassle' },
        { icon: 'rg.svg', name: 'Rahul Gohel', star: 5, msg: 'Tradgo Bus Booking is fantastic! User-friendly interface, easy booking process, and reliable service. Great for hassle-free travel planning. Highly recommended!' },
    ];

    aboutUs.forEach(about => {
        const aboutHTML = `
        <div class="col">
            <div class="comment_card shadow h-100">
                <div class="d-flex align-items-center justify-content-start gap-3">
                    <img src="./assets/Main_style/assets/image/users/${about.icon}" alt="${about.name}" class="comment_user_img">
                    <p class="text-center fw-bold mb-0" style="font-size: 1rem;">${about.name}</p>
                </div>
                <div class="rate">
                    <div class="rating" data-rating="${about.star}">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="far fa-star"></i>
                        <i class="far fa-star"></i>
                        <span class="rating-value">${about.star}</span>
                    </div>
                </div>
                <p class="text-black">${about.msg}</p>
            </div>
        </div>
    `;
        aboutUsContainer.innerHTML += aboutHTML;
    });
}

document.querySelectorAll('.rating').forEach(ratingDiv => {
    const rating = parseFloat(ratingDiv.dataset.rating);
    setRating(ratingDiv.parentElement, rating);
});

function setRating(container, rating) {
    const ratingDiv = container.querySelector('.rating');
    const stars = ratingDiv.querySelectorAll('i');
    const ratingValue = ratingDiv.querySelector('.rating-value');

    // Reset all stars to empty
    stars.forEach(star => {
        star.className = 'far fa-star';
    });

    // Calculate full and partial stars
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Set full stars
    for (let i = 0; i < fullStars; i++) {
        stars[i].className = 'fas fa-star';
    }

    // Set half star if needed
    if (hasHalfStar && fullStars < 5) {
        stars[fullStars].className = 'fas fa-star-half-alt';
    }

    // Update rating text
    ratingValue.textContent = rating.toFixed(1);
}

// -------------------- Testimonials End --------------------

// -------------------- Footer Start --------------------

document.addEventListener("DOMContentLoaded", () => {
    const qr = document.querySelector(".qr_code");
    const footer = document.getElementById("footer"); // Change selector if needed

    function checkFooterVisible() {
        const footerRect = footer.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;

        if (footerRect.top < windowHeight && footerRect.bottom > 0) {
            qr.classList.add("hide");
        } else {
            qr.classList.remove("hide");
        }
    }

    window.addEventListener("scroll", checkFooterVisible);
    checkFooterVisible(); // Initial check
});

// -------------------- Footer End --------------------

// add this *once*, after your last ".service-card" has been rendered
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', function (e) {
        const card = e.target.closest('.redirect-link');
        if (!card) return;

        // ---------- platform detection ----------
        const ua = navigator.userAgent || '';
        const hints = navigator.userAgentData || {};
        const brands = hints.brands?.map(b => b.brand) || [];

        const isIOS = /iPad|iPhone|iPod/.test(ua);
        const isAndroid = /Android/.test(ua);
        const isSafari = /Safari/.test(ua) && !/Chrome|Chromium/.test(ua);
        const isChrome = brands.includes('Chromium') || /Chrome/.test(ua);

        const PLAY = 'https://play.google.com/store/apps/details?id=com.tradgo&hl=en_IN';
        const APP = 'https://apps.apple.com/in/app/tradgo-recharge-bill-payment/id6478166235';
        const WEB = 'https://tradgo.in/app';

        const url = (isIOS || isSafari) ? APP
            : (isAndroid || isChrome) ? PLAY
            : WEB;

        window.open(url, '_blank', 'noopener');
    });
});







