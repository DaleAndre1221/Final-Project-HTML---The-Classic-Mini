// *****************************************************************************
// 200508613 - D A Jayaweera
// *****************************************************************************
// Index: 
// 1.1 Site & Nav Bar
// 1.2 Title & Description
// 1.3 Header Components
// 2.0 footer
// 2.2 Card Components
// 2.3 Render if site fails
// *****************************************************************************

// 1.1 Header Navigation
const siteName = "The Classic Mini";
// An Array of objects: one per Nav Item
const navLinks = [
    {label: "Home", href: "index.html", page:"home"},
    {label: "About", href: "about.html", page:"about"},
    {label: "Contact", href: "contact.html", page:"contact"},
    {label: "Shop", href: "shop.html", page:"shop"}
];

function escapeAttribute(text){
    return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
// 1.2 Title & Description
function createMetadata(title, description, robots = "index, nofollow"){
    //Title of Page"
    const fullTitle = `${title} | ${siteName}`;
    return `
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="robots" content="${escapeAttribute(robots)}">
        <meta name="description" content="${escapeAttribute(description)}">
        <link rel="icon" type="logo" href="img/logo.png">
        <title> ${escapeAttribute(fullTitle)}</title>
        `;
}
//1.3 Header Components : Learnt from CodeCamp Youtube
function createHeader(currentPage){
    const links = navLinks
    .map((link) => {
        const current = link.page === currentPage ? 'aria-current="page"' : "";
        return`<li><a href="${link.href}" ${current}>${link.label}</a> </li>`;
    })
    .join("");
    return`
    <a class="logo" href="index.html">${siteName}</a>
    <button class="nav-toggle" id="nav-toggle" aria-label="Open navigation menu" aria-expanded="false" aria-controls="site-navigation">
    <span></span>
    <span></span>
    <span></span>
    </button>
    <nav id="site-navigation">
    <menu class="nav-menu"> ${links} </menu>
    </nav>
    `;
}

//2.0 footer
function createFooter(name, year = new Date().getFullYear()){
    return`
        <p>&copy; ${year} ${name}. All rights Reserved.</p>
        <p> 555 Anderson St, Barrie, ON L4M 1A1, Canada</p>
    `;
}

//2.1 Call to action Components
function createCallToAction(content){
    return `
        <h2>${content.heading} </h2>
        <p> ${content.text}</p>
        <a class="button" href="${content.link}">${content.buttonText} </a>  
    `;                              // this is where it's linked ^^^^^^
}

// 2.2 Card Components
function createCard(title, text){
    return`
        <article class="card">
            <h3> ${title} </h3>
            <p> ${text} </p>
        </article>
    `;
}
// 2.3 Render if site fails
function render(selector, html){
   const element = document.querySelector(selector); 
   if(element === null){
    console.log("Could not find " + selector + " on this page.");
    return;
   }
   element.innerHTML = html;
}

function renderHead(html){
    document.head.insertAdjacentHTML("afterbegin", html);
}

