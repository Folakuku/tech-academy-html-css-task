const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", function () {
  const isOpen = navMenu.classList.toggle("open");
  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});

function closeOtherDropdowns(dropdowns, current) {
  dropdowns.forEach(function (dropdown) {
    if (dropdown !== current) dropdown.open = false;
  });
}

function makeDropdownsExclusive(dropdowns) {
  dropdowns.forEach(function (dropdown) {
    dropdown.addEventListener("toggle", function () {
      if (dropdown.open) closeOtherDropdowns(dropdowns, dropdown);
    });
  });
}

makeDropdownsExclusive(document.querySelectorAll(".nav-list > li > details"));

const demos = [
  { title: "Landing NOKIA", subtitle: "(Nokia 5)", image: "home-landing-nokia.jpg", alt: "Landing NOKIA" },
  { title: "Digital Agency", subtitle: "(Technext, Green Chameleon)", image: "home-digital-agency.jpg", alt: "Digital Agency" },
  { title: "Travel Agency", subtitle: "(ireland.com)", image: "home-travel-agency.jpg", alt: "Travel Agency" },
  { title: "Conference", subtitle: "(Chain React)", image: "home-conference.jpg", alt: "Conference" },
  { title: "Education", subtitle: "(American University, Stanford)", image: "home-education.jpg", alt: "Education" },
  { title: "Hospital", subtitle: "(Northwestern Medicine, Columbus Regional Health)", image: "home-hospital.jpg", alt: "Hospital" },
  { title: "Hotel", subtitle: "(The Peninsula, Trump Hotels)", image: "home-hotel.jpg", alt: "Hotel" },
  { title: "Landing Software", subtitle: "(Skype, Dropbox)", image: "home-landing-software-b5.png", alt: "Landing Software" },
  { title: "Personal", subtitle: "", image: "home-personal.jpg", alt: "Personal" },
  { title: "Restaurant", subtitle: "(The Smoke Haus, Yung Kee)", image: "home-restaurant.jpg", alt: "Restaurant" },
  { title: "Shop", subtitle: "(Aliexpress, Sammy Dress)", image: "home-shop.jpg", alt: "Shop" },
  { title: "About Company", subtitle: "", image: "page-about-company.jpg", alt: "About Company" },
  { title: "About Team", subtitle: "", image: "page-about-team.jpg", alt: "About Team" },
  { title: "Careers", subtitle: "", image: "page-careers.jpg", alt: "Careers" },
  { title: "Contact 1", subtitle: "", image: "page-contact-1.jpg", alt: "Contact 1" },
  { title: "Contact 2", subtitle: "", image: "page-contact-2.jpg", alt: "Contact 2" },
  { title: "Contact 3", subtitle: "", image: "page-contact-3.jpg", alt: "Contact 3" },
  { title: "Pricing 1", subtitle: "", image: "page-pricing-1.jpg", alt: "Pricing 1" },
  { title: "Pricing 2", subtitle: "", image: "page-pricing-2.jpg", alt: "Pricing 2" },
  { title: "Services 1", subtitle: "", image: "page-services-1.jpg", alt: "Services 1" },
  { title: "Services 2", subtitle: "", image: "page-services-2.jpg", alt: "Services 2" },
  { title: "Services 3", subtitle: "", image: "page-services-3.jpg", alt: "Services 3" },
  { title: "Log in (Simple)", subtitle: "", image: "page-log-in.jpg", alt: "Log in" },
  { title: "Log in (With Social)", subtitle: "", image: "page-log-in-social.jpg", alt: "Log in with social" },
  { title: "Profile", subtitle: "", image: "page-profile.jpg", alt: "Profile" },
  { title: "Settings", subtitle: "", image: "page-settings.jpg", alt: "Settings" },
  { title: "Account Recovery", subtitle: "", image: "page-recovery.jpg", alt: "Account Recovery" },
  { title: "Maintenance", subtitle: "", image: "page-maintenance.jpg", alt: "Maintenance" },
  { title: "Products List", subtitle: "", image: "shop-products-list.jpg", alt: "Products List" },
  { title: "Products Grid", subtitle: "", image: "shop-products-grid.jpg", alt: "Products Grid" },
  { title: "Product Details", subtitle: "", image: "shop-product-details.jpg", alt: "Product Details" },
  { title: "Cart", subtitle: "", image: "shop-cart.jpg", alt: "Cart" },
  { title: "List Title inside", subtitle: "", image: "portfolio-1.jpg", alt: "List Title inside" },
  { title: "List Title Outside", subtitle: "", image: "portfolio-2.jpg", alt: "List Title Outside" },
  { title: "List Title hover", subtitle: "", image: "portfolio-3.jpg", alt: "List Title hover" },
  { title: "Portfolio Details", subtitle: "", image: "portfolio-details.jpg", alt: "Portfolio Details" },
  { title: "Blog list", subtitle: "", image: "blog-list.jpg", alt: "Blog list" },
  { title: "Article", subtitle: "", image: "blog-article.jpg", alt: "Article" },
  { title: "Case Study", subtitle: "", image: "portfolio-case-study.jpg", alt: "Case Study" },
];

const demoGrid = document.querySelector(".demo-grid");

demos.forEach(function (demo) {
  const item = document.createElement("a");
  item.className = "demo-item";
  item.href = "#";

  const heading = document.createElement("h6");
  heading.textContent = demo.title;
  if (demo.subtitle) {
    const subtitle = document.createElement("span");
    subtitle.textContent = demo.subtitle;
    heading.appendChild(subtitle);
  }

  const image = document.createElement("img");
  image.src = "images/screenshots/" + demo.image;
  image.alt = demo.alt;

  item.append(heading, image);
  demoGrid.appendChild(item);
});

const pageCategories = [
  { label: "About", links: ["About Company", "About Team"] },
  { label: "Career", links: ["Careers", "Job Details"] },
  { label: "Contacts", links: ["Contact 1", "Contact 2", "Contact 3"] },
  { label: "Pricing", links: ["Pricing 1", "Pricing 2"] },
  { label: "Services", links: ["Services 1", "Services 2", "Services 3"] },
  { label: "Accounts", links: ["Log in (Simple)", "Log in (With Social)", "Profile", "Settings", "Account Recovery"] },
  { label: "Utility", links: ["404", "500", "Maintenance"] },
  { label: "Shop", links: ["Products List", "Products Grid", "Product Details", "Cart"] },
  { label: "Portfolio", links: ["List Title Inside", "List Title Outside", "List Title Hover", "Portfolio Details", "Case Study"] },
  { label: "Blog", links: ["Blog list", "Article"] },
];

const pagesMenu = document.querySelector(".pages-menu");
const pageSubmenus = [];

pageCategories.forEach(function (category) {
  const summary = document.createElement("summary");
  summary.textContent = category.label;

  const linkList = document.createElement("ul");
  category.links.forEach(function (linkText) {
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = linkText;

    const linkItem = document.createElement("li");
    linkItem.appendChild(link);
    linkList.appendChild(linkItem);
  });

  const details = document.createElement("details");
  details.append(summary, linkList);

  const item = document.createElement("li");
  item.appendChild(details);
  pagesMenu.appendChild(item);

  pageSubmenus.push(details);
});

makeDropdownsExclusive(pageSubmenus);

const componentColumns = [
  ["Accordion", "Alerts", "Backgrounds", "Badge", "Border & Radius", "Buttons", "Cards", "Carousel", "Colors", "Dropdown & Dropup", "Filter"],
  ["Form elements", "Form processor", "Grid system", "Layout helpers", "Icons", "Lightbox", "Maps", "Masonry grid", "Modal video", "Modals", "Navigations"],
  ["Navigation in page", "Parallax", "Scrollspy", "Swiper", "Spacing", "Tables", "Tabs", "Tooltips", "Typed Text", "Typography"],
];

document.querySelectorAll(".mega-col").forEach(function (column, index) {
  componentColumns[index].forEach(function (linkText) {
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = linkText;
    column.appendChild(link);
  });
});

const words = ["beautiful", "gorgeous", "outstanding", "remarkable", "stunning"];
const wordEl = document.getElementById("rotate-word");
let wordIndex = 0;

setInterval(function () {
  wordIndex = (wordIndex + 1) % words.length;
  wordEl.style.opacity = 0;

  setTimeout(function () {
    wordEl.textContent = words[wordIndex];
    wordEl.style.opacity = 1;
  }, 200);
}, 2200);
