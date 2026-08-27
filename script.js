document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // PRELOADER
    // =========================
    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add("hide");
            }
        }, 400);
    });


    // =========================
    // MOBILE MENU
    // =========================
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();

            navLinks.classList.toggle("open");

            // Change hamburger to X
            if (navLinks.classList.contains("open")) {
                menuToggle.innerHTML = "✕";
            } else {
                menuToggle.innerHTML = "☰";
            }
        });


        // Close menu when clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.innerHTML = "☰";
            });
        });


        // Close menu when clicking outside
        document.addEventListener("click", (e) => {
            if (
                navLinks.classList.contains("open") &&
                !navLinks.contains(e.target) &&
                !menuToggle.contains(e.target)
            ) {
                navLinks.classList.remove("open");
                menuToggle.innerHTML = "☰";
            }
        });
    }


    // =========================
    // ACTIVE PAGE
    // =========================
    const currentPage =
        location.pathname.split("/").pop() || "index.html";

    if (navLinks) {
        navLinks.querySelectorAll("a").forEach(link => {

            const href = link.getAttribute("href");

            if (href === currentPage) {
                link.classList.add("active");
            }

        });
    }


    // =========================
    // SCROLL REVEAL
    // =========================
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );


    document.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
    });


    // =========================
    // BACK TO TOP
    // =========================
    const topButton = document.querySelector(".to-top");

    window.addEventListener("scroll", () => {

        if (!topButton) return;

        if (window.scrollY > 600) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }

    });


    if (topButton) {
        topButton.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // =========================
    // CURRENT YEAR
    // =========================
    document.querySelectorAll("[data-year]").forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    // =========================
    // BOOKING FORM
    // =========================
    const bookingForm = document.querySelector("#booking-form");

    if (bookingForm) {

        bookingForm.addEventListener("submit", (e) => {

            e.preventDefault();

            const button = bookingForm.querySelector("button");

            if (!button) return;

            const originalText = button.textContent;

            button.textContent = "Request received ✓";
            button.disabled = true;

            setTimeout(() => {

                button.textContent = originalText;
                button.disabled = false;

            }, 2500);

        });

    }

});