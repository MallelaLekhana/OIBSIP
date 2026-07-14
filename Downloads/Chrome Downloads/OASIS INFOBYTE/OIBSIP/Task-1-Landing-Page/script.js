// ========================================
// WANDERLY - LANDING PAGE INTERACTIONS
// ========================================


// ========================================
// MOBILE NAVIGATION
// ========================================

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-active");
});


const navigationLinks =
    document.querySelectorAll(".nav-link");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("mobile-active");

    });

});


// ========================================
// ACTIVE NAVIGATION
// ========================================

const sections =
    document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});


// ========================================
// DESTINATION DATA
// ========================================

const destinationInformation = {

    bali: {

        country: "INDONESIA",

        title: "Bali",

        subtitle: "Island of the Gods",

        duration: "7 DAYS",

        type: "TROPICAL ESCAPE",

        description:
            "Discover sacred temples, emerald rice terraces, hidden waterfalls and unforgettable sunsets on an island shaped by culture and nature.",

        image:
            "assets/images/bali.jpg",

        experiences: [

            {
                title: "Sacred Temple Trail",

                description:
                    "Explore ancient temples, spiritual traditions and peaceful sacred spaces hidden across the island."
            },

            {
                title: "Ubud Rice Terraces",

                description:
                    "Walk through emerald rice fields and discover the extraordinary landscapes surrounding Ubud."
            },

            {
                title: "Hidden Waterfall Escape",

                description:
                    "Journey through tropical forests to discover secluded waterfalls and natural swimming pools."
            }

        ]

    },


    santorini: {

        country: "GREECE",

        title: "Santorini",

        subtitle: "Aegean dreams",

        duration: "5 DAYS",

        type: "ISLAND ESCAPE",

        description:
            "Wander through whitewashed villages, watch golden sunsets over the Aegean Sea and discover the timeless charm of the Greek islands.",

        image:
            "assets/images/santorini.jpg",

        experiences: [

            {
                title: "Oia Sunset Walk",

                description:
                    "Walk through iconic white streets and watch the legendary Santorini sunset over the Aegean Sea."
            },

            {
                title: "Caldera Sailing",

                description:
                    "Sail across the volcanic caldera and discover dramatic cliffs, blue waters and hidden coastal views."
            },

            {
                title: "Greek Village Discovery",

                description:
                    "Explore traditional island villages, local architecture and the quiet culture beyond the famous viewpoints."
            }

        ]

    },


    switzerland: {

        country: "SWITZERLAND",

        title: "Swiss Alps",

        subtitle: "Beyond the peaks",

        duration: "8 DAYS",

        type: "ALPINE ADVENTURE",

        description:
            "Journey through dramatic mountain landscapes, peaceful alpine villages and breathtaking trails surrounded by the legendary Swiss Alps.",

        image:
            "assets/images/switzerland.jpg",

        experiences: [

            {
                title: "Alpine Hiking",

                description:
                    "Follow breathtaking mountain trails surrounded by dramatic peaks, green valleys and fresh alpine air."
            },

            {
                title: "Glacier View Journey",

                description:
                    "Experience panoramic viewpoints overlooking glaciers and some of Europe's most remarkable mountain landscapes."
            },

            {
                title: "Mountain Village Escape",

                description:
                    "Discover peaceful alpine villages, traditional chalets and the quiet rhythm of life in the mountains."
            }

        ]

    }

};


// ========================================
// MODAL ELEMENTS
// ========================================

const destinationButtons =
    document.querySelectorAll(".destination-open");

const destinationModal =
    document.getElementById("destinationModal");

const modalClose =
    document.getElementById("modalClose");

const modalBackdrop =
    document.querySelector(".modal-backdrop");

const overviewView =
    document.getElementById("overviewView");

const experienceView =
    document.getElementById("experienceView");

const modalImage =
    document.getElementById("modalImage");

const modalCountry =
    document.getElementById("modalCountry");

const modalTitle =
    document.getElementById("modalTitle");

const modalSubtitle =
    document.getElementById("modalSubtitle");

const modalDuration =
    document.getElementById("modalDuration");

const modalType =
    document.getElementById("modalType");

const modalDescription =
    document.getElementById("modalDescription");

const modalAction =
    document.getElementById("modalAction");

const experienceCountry =
    document.getElementById("experienceCountry");

const experienceDestination =
    document.getElementById("experienceDestination");

const destinationExperienceGrid =
    document.getElementById("destinationExperienceGrid");

const experienceBack =
    document.getElementById("experienceBack");


let currentDestination = null;


// ========================================
// OPEN DESTINATION
// ========================================

function openDestinationModal(destinationName) {

    const destination =
        destinationInformation[destinationName];

    if (!destination) {
        return;
    }


    currentDestination = destinationName;


    modalImage.src =
        destination.image;

    modalImage.alt =
        `${destination.title} travel destination`;

    modalCountry.textContent =
        destination.country;

    modalTitle.textContent =
        destination.title;

    modalSubtitle.textContent =
        destination.subtitle;

    modalDuration.textContent =
        destination.duration;

    modalType.textContent =
        destination.type;

    modalDescription.textContent =
        destination.description;


    showOverview();


    destinationModal.classList.add("active");

    destinationModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add("modal-open");

}


// ========================================
// CLOSE MODAL
// ========================================

function closeDestinationModal() {

    destinationModal.classList.remove("active");

    destinationModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove("modal-open");

}


// ========================================
// SHOW OVERVIEW
// ========================================

function showOverview() {

    experienceView.classList.remove("active-view");

    overviewView.classList.add("active-view");

}


// ========================================
// SHOW DESTINATION EXPERIENCES
// ========================================

function showDestinationExperiences() {

    const destination =
        destinationInformation[currentDestination];

    if (!destination) {
        return;
    }


    experienceCountry.textContent =
        destination.country + " · CURATED EXPERIENCES";

    experienceDestination.textContent =
        destination.title;


    destinationExperienceGrid.innerHTML = "";


    destination.experiences.forEach(
        (experience, index) => {

            const experienceCard =
                document.createElement("article");


            experienceCard.className =
                "destination-experience-card";


            const number =
                String(index + 1).padStart(2, "0");


            experienceCard.innerHTML = `
                <span class="destination-experience-number">
                    ${number}
                </span>

                <h3>
                    ${experience.title}
                </h3>

                <p>
                    ${experience.description}
                </p>
            `;


            destinationExperienceGrid.appendChild(
                experienceCard
            );

        }
    );


    overviewView.classList.remove("active-view");

    experienceView.classList.add("active-view");

}


// ========================================
// DESTINATION BUTTON EVENTS
// ========================================

destinationButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const destinationName =
            button.dataset.destination;

        openDestinationModal(destinationName);

    });

});


modalAction.addEventListener(
    "click",
    showDestinationExperiences
);


experienceBack.addEventListener(
    "click",
    showOverview
);


modalClose.addEventListener(
    "click",
    closeDestinationModal
);


modalBackdrop.addEventListener(
    "click",
    closeDestinationModal
);


document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape"
        && destinationModal.classList.contains("active")
    ) {

        closeDestinationModal();

    }

});


// ========================================
// ANIMATED STATISTICS
// ========================================

const statisticsSection =
    document.querySelector(".statistics");

const counters =
    document.querySelectorAll(".stat-item h3");

let statisticsStarted = false;


function startCounters() {

    counters.forEach((counter) => {

        const target =
            Number(counter.dataset.target);

        let currentValue = 0;

        const increment =
            Math.max(
                1,
                Math.ceil(target / 60)
            );


        function updateCounter() {

            currentValue += increment;

            if (currentValue < target) {

                counter.textContent =
                    currentValue;

                requestAnimationFrame(
                    updateCounter
                );

            } else {

                counter.textContent =
                    target;

            }

        }


        updateCounter();

    });

}


const statisticsObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting
                    && !statisticsStarted
                ) {

                    statisticsStarted = true;

                    startCounters();

                }

            });

        },

        {
            threshold: 0.35
        }

    );


statisticsObserver.observe(
    statisticsSection
);


// ========================================
// NEWSLETTER
// ========================================

const newsletterForm =
    document.getElementById("newsletterForm");

const emailInput =
    document.getElementById("emailInput");

const formMessage =
    document.getElementById("formMessage");


newsletterForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        const email =
            emailInput.value.trim();


        if (email === "") {

            formMessage.textContent =
                "Please enter your email address.";

            return;

        }


        formMessage.textContent =
            "Welcome to Wanderly. Your next journey starts here.";

        emailInput.value = "";

    }
);


// ========================================
// DESTINATION CARD EFFECT
// ========================================

const destinationCards =
    document.querySelectorAll(".destination-card");


destinationCards.forEach((card) => {

    card.addEventListener(
        "mousemove",
        (event) => {

            const cardArea =
                card.getBoundingClientRect();

            const mouseX =
                event.clientX - cardArea.left;

            const mouseY =
                event.clientY - cardArea.top;

            const centerX =
                cardArea.width / 2;

            const centerY =
                cardArea.height / 2;

            const rotateX =
                (mouseY - centerY) / 45;

            const rotateY =
                (centerX - mouseX) / 45;


            card.style.transform =
                `perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        }
    );

});