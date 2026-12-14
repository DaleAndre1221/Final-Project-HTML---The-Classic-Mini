// *****************************************************************************
// 200508613 - D A Jayaweera
// *****************************************************************************
// Index: 
// 1.1 Meta Data
// 1.2 Called to Action
// 1.3 metadata in the <head>
// 1.4 Fill Header and Footer
// 1.5 Array into a card
// 1.6 Mobile menu toggler
// *****************************************************************************
const page = document.body.dataset.page;
// 1.1 Metadata
const pageMeta = {
    home: {
        title: "Home",
        description: "this is a description"
    },
    about: {
        title: "About",
        description: "this is about description"
    },
    contact: {
        title: "Contact",
        description: "this is a contact description"
    },
    shop: {
        title: "Shop",
        description: "this is a shop description"
    },
    original: {
    title: "Original Mini",
    description: "Discover the original Classic Mini."
    },
    "cooper-s": {
    title: "Mini Cooper S",
    description: "Discover the performance-focused Mini Cooper S."
    },
    clubman: {
    title: "Mini Clubman",
    description: "Discover the classic Mini Clubman."
    }

};
// 1.2 Called to Action
const ctaContent = {
    home: {
        heading: "Discover the Classic Mini",
        text: "Explore the car that changed the history of British motoring.",
        buttonText: "Explore Models",
        link: "shop.html"
    },
    about: {
        heading: "A Little Car With A Big History",
        text: "Discover how the Mini became one of Britains most recognizable cars.",
        buttonText: "Explore Its History",
        link: "index.html"
    },
    contact: {
        heading: "Want To Know More?",
        text: "Have questions about the Classic Mini? We would love to hear from you.",
        buttonText: "Get In Touch",
        link: "contact.html"
    },
    shop: {
        heading: "Find Your Favourite Mini",
        text: "Take a closer look at three iconic Mini models.",
        buttonText: "View Original Mini",
        link: "mini-original.html"
    }
};

// 1.3 metadata goes in the <head>
const meta = pageMeta[page];
renderHead(createMetadata(meta.title, meta.description, meta.robots));

// 1.4 Fill Header and Footer
render("#site-header", createHeader(page));
render("#site-footer", createFooter(siteName));
render("#cta", createCallToAction(ctaContent[page]));


// 1.6 Mobile navigation toggle : learnt from CodeCamp Youtube
const menuToggle = document.querySelector("#nav-toggle");
const mainNav = document.querySelector("#site-navigation");
if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const menuOpen = mainNav.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", menuOpen);
    });
    
    // Close nav after click
    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


