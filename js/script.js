// Mobile Menu Toggle

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

    });

}

// ================= COUNTER ANIMATION =================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {

            counter.innerText = `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

            // Add +
            if (target === 5000 || target === 150 || target === 20) {

                counter.innerText += "+";

            }

            // Add %
            if (target === 98) {

                counter.innerText += "%";

            }

        }

    };

    updateCounter();

});

// AOS Init

AOS.init({

    duration: 1000,
    once: true

});

// Sticky Navbar

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    navbar.classList.toggle("sticky-nav", window.scrollY > 50);

});


// Scroll Top Button

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

});

if (scrollBtn) {

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

// ================= ABOUT DROPDOWN =================

// const aboutToggle = document.getElementById("aboutToggle");

// const aboutDropdown = document.getElementById("aboutDropdown");

// const aboutArrow = document.getElementById("aboutArrow");

// // OPEN DROPDOWN ON CLICK

// if(aboutToggle && aboutDropdown && aboutArrow){

//     aboutToggle.addEventListener("click", (e) => {

//         e.stopPropagation();

//         aboutDropdown.classList.remove("opacity-0");
//         aboutDropdown.classList.remove("invisible");
//         aboutDropdown.classList.remove("translate-y-4");

//         aboutArrow.classList.add("rotate-180");

//     });

//     aboutDropdown.addEventListener("mouseleave", () => {

//         aboutDropdown.classList.add("opacity-0");
//         aboutDropdown.classList.add("invisible");
//         aboutDropdown.classList.add("translate-y-4");

//         aboutArrow.classList.remove("rotate-180");

//     });

// }

// // HIDE WHEN MOUSE LEAVES DROPDOWN AREA

// aboutDropdown.addEventListener("mouseleave", () => {

//     // HIDE DROPDOWN
//     aboutDropdown.classList.add("opacity-0");
//     aboutDropdown.classList.add("invisible");
//     aboutDropdown.classList.add("translate-y-4");

//     // RESET ARROW
//     aboutArrow.classList.remove("rotate-180");

// });



// ================= ABOUT DROPDOWN =================

const aboutToggle = document.getElementById("aboutToggle");
const aboutDropdown = document.getElementById("aboutDropdown");
const aboutArrow = document.getElementById("aboutArrow");

if (aboutToggle && aboutDropdown && aboutArrow) {

    aboutToggle.addEventListener("click", (e) => {

        e.stopPropagation();

        const isHidden =
            aboutDropdown.classList.contains("invisible");

        // CLOSE
        aboutDropdown.classList.add("opacity-0");
        aboutDropdown.classList.add("invisible");
        aboutDropdown.classList.add("translate-y-4");

        aboutArrow.classList.remove("rotate-180");

        // OPEN AGAIN
        if (isHidden) {

            aboutDropdown.classList.remove("opacity-0");
            aboutDropdown.classList.remove("invisible");
            aboutDropdown.classList.remove("translate-y-4");

            aboutArrow.classList.add("rotate-180");

        }

    });

    // OUTSIDE CLICK CLOSE
    document.addEventListener("click", (e) => {

        if (
            !aboutDropdown.contains(e.target) &&
            !aboutToggle.contains(e.target)
        ) {

            aboutDropdown.classList.add("opacity-0");
            aboutDropdown.classList.add("invisible");
            aboutDropdown.classList.add("translate-y-4");

            aboutArrow.classList.remove("rotate-180");

        }

    });

}


// ================= DIRECTOR MESSAGE VIDEO MODAL =================

document.addEventListener("DOMContentLoaded", () => {

    const openVideo = document.getElementById("openVideo");
    const closeVideo = document.getElementById("closeVideo");
    const videoModal = document.getElementById("videoModal");
    const directorVideo = document.getElementById("directorVideo");

    // Safety Check
    if (!openVideo || !closeVideo || !videoModal || !directorVideo) {
        console.warn("Director video elements not found.");
        return;
    }

    // ===== OPEN MODAL =====
    openVideo.addEventListener("click", () => {

        videoModal.classList.remove("hidden");
        videoModal.classList.add("flex");

        document.body.style.overflow = "hidden";

        directorVideo.play();

    });

    // ===== CLOSE MODAL FUNCTION =====
    const closeVideoModal = () => {

        videoModal.classList.add("hidden");
        videoModal.classList.remove("flex");

        directorVideo.pause();
        directorVideo.currentTime = 0;

        document.body.style.overflow = "auto";

    };

    // ===== CLOSE BUTTON =====
    closeVideo.addEventListener("click", closeVideoModal);

    // ===== OUTSIDE CLICK CLOSE =====
    videoModal.addEventListener("click", (e) => {

        if (e.target === videoModal) {
            closeVideoModal();
        }

    });

    // ===== ESC KEY CLOSE =====
    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape" && !videoModal.classList.contains("hidden")) {
            closeVideoModal();
        }

    });

});
