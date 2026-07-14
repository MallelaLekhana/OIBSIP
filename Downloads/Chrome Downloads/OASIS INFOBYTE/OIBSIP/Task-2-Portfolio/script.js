const header = document.querySelector(".header");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");
const skillSection = document.getElementById("skills");
const skillBars = document.querySelectorAll(".skill-progress span");


// =============================
// HEADER SCROLL EFFECT
// =============================

function updateHeader() {
    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateHeader);

updateHeader();


// =============================
// MOBILE MENU
// =============================

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    navLinks.classList.toggle("open");
    document.body.classList.toggle("menu-open");
});


// =============================
// CLOSE MOBILE MENU
// =============================

navItems.forEach((item) => {
    item.addEventListener("click", () => {
        menuBtn.classList.remove("active");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");
    });
});


// =============================
// ACTIVE NAVIGATION ON SCROLL
// =============================

function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 180;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {
            navItems.forEach((item) => {
                item.classList.remove("active");

                if (
                    item.getAttribute("href") === `#${sectionId}`
                ) {
                    item.classList.add("active");
                }
            });
        }
    });
}

window.addEventListener(
    "scroll",
    updateActiveNavigation
);

updateActiveNavigation();


// =============================
// SKILL PROGRESS ANIMATION
// =============================

let skillsAnimated = false;

const skillObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (
                entry.isIntersecting &&
                !skillsAnimated
            ) {
                skillBars.forEach(
                    (bar, index) => {
                        const targetWidth =
                            bar.dataset.width;

                        setTimeout(() => {
                            bar.style.width =
                                targetWidth;
                        }, index * 120);
                    }
                );

                skillsAnimated = true;
            }
        });
    },
    {
        threshold: 0.25
    }
);

if (skillSection) {
    skillObserver.observe(skillSection);
}


// =============================
// REVEAL ANIMATION
// =============================

const revealElements =
    document.querySelectorAll(
        ".about-heading, " +
        ".about-content, " +
        ".stat, " +
        ".skills-heading, " +
        ".skill-row, " +
        ".projects-header, " +
        ".project-card, " +
        ".contact-content"
    );

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver =
    new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(
                        "revealed"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );
                }
            });
        },
        {
            threshold: 0.12
        }
    );

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// =============================
// PROJECT CARD MOUSE EFFECT
// =============================

const projectCards =
    document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
    card.addEventListener(
        "mousemove",
        (event) => {
            const visual =
                card.querySelector(
                    ".project-visual"
                );

            if (!visual) {
                return;
            }

            const rectangle =
                visual.getBoundingClientRect();

            const mouseX =
                event.clientX -
                rectangle.left;

            const mouseY =
                event.clientY -
                rectangle.top;

            const centerX =
                rectangle.width / 2;

            const centerY =
                rectangle.height / 2;

            const rotateX =
                ((mouseY - centerY) /
                    centerY) *
                -3;

            const rotateY =
                ((mouseX - centerX) /
                    centerX) *
                3;

            visual.style.transform =
                `perspective(900px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)`;
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {
            const visual =
                card.querySelector(
                    ".project-visual"
                );

            if (!visual) {
                return;
            }

            visual.style.transform =
                "perspective(900px) rotateX(0) rotateY(0)";
        }
    );
});


// =============================
// PREVENT EMPTY LINKS
// =============================

const emptyLinks =
    document.querySelectorAll('a[href="#"]');

emptyLinks.forEach((link) => {
    link.addEventListener(
        "click",
        (event) => {
            event.preventDefault();
        }
    );
});