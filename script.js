// script.js

document.addEventListener('DOMContentLoaded', () => {

    /* --- Sticky Header --- */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --- Mobile Menu Toggle --- */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('open');
            // Toggle hamburger icon animation
            const spans = mobileMenuBtn.querySelectorAll('span');
            if (mainNav.classList.contains('open')) {
                spans[0].style.transform = 'translateY(8px) rotate(45deg)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    mainNav.classList.remove('open');
                    const spans = mobileMenuBtn.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });
    }

    /* --- Countdown Timer --- */
    // Set match date (Target: e.g. next Sunday at 16:00)
    const getNextSunday = () => {
        const d = new Date();
        d.setDate(d.getDate() + (0 + 7 - d.getDay()) % 7);
        if (d.getDay() === new Date().getDay()) { d.setDate(d.getDate() + 7); } // if today is sunday, get next one
        d.setHours(16, 0, 0, 0);
        return d;
    };

    const targetDate = getNextSunday().getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            // Match has started
            const cd = document.getElementById('countdown');
            if(cd) cd.innerHTML = "Match is LIVE!";
            return;
        }

        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const elDays = document.getElementById("cd-days");
        const elHours = document.getElementById("cd-hours");
        const elMins = document.getElementById("cd-mins");
        const elSecs = document.getElementById("cd-secs");

        if (elDays) elDays.innerHTML = days < 10 ? '0' + days : days;
        if (elHours) elHours.innerHTML = hours < 10 ? '0' + hours : hours;
        if (elMins) elMins.innerHTML = minutes < 10 ? '0' + minutes : minutes;
        if (elSecs) elSecs.innerHTML = seconds < 10 ? '0' + seconds : seconds;
    };

    if (document.getElementById('countdown')) {
        setInterval(updateCountdown, 1000);
        updateCountdown(); // Initial call
    }
});
