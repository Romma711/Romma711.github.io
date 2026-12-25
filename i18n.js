// El español vive en index.html; acá va solo la traducción al inglés.
// Cada clave corresponde a un atributo data-i18n del HTML.
const en = {
    "intro": "Back-end developer focused on building robust APIs, scalable systems and clean code with Java, Go and PHP.",
    "contact": "Contact me",
    "projects.cmd": "curl -i localhost:8080/projects",
    "projects.title": "Projects",
    "projects.foodies": "Full web application for restaurant reservations and reviews, with a portal for each role. Customers browse the catalog as a list or on a map, book tables and leave reviews; restaurants manage reservations, opening hours, capacity and menus; and administrators moderate content and check metrics. The back end is a REST API in Spring Boot with Spring Security, JWT and MySQL, and the front end is built in Angular.",
    "projects.deck": "Full web application for building Magic: The Gathering, Pokémon, Yu-Gi-Oh! and One Piece decks. Users can search for cards, validate each deck against the rules of its format, share it with the community and work in organizations with roles and invitations. The back end is a REST API in Go with Gin, JWT and PostgreSQL that syncs the card catalog from external sources, and the front end is built with Astro and React.",
    "projects.ozora": "E-commerce platform with a decoupled architecture. I developed the back end, implementing routing with Gorilla Mux, security with JWT and lightweight, optimized data persistence with SQLite in Go. Dynamic front end built in React.",
    "skills.cmd": "psql -c \"SELECT * FROM skills\"",
    "skills.title": "Skills",
    "skills.tech": "technologies",
    "skills.back": "Back end and frameworks",
    "skills.db": "Databases and tools",
    "skills.front": "Complementary front end",
    "skills.rows": "(3 rows)",
    "education.cmd": "cat education.md",
    "education.title": "Education",
    "education.utn": "Associate Degree in Programming",
    "education.utn.about": "Program focused on computer science, structured software development and object-oriented architectural design.",
    "education.utn.1": "Designed and implemented a hotel reservation system with a complete CRUD architecture in C.",
    "education.utn.2": "Developed an integrated management system for security forces in Java, applying strict OOP principles.",
    "education.utn.3": "Technical lead on the design of the \"Foodies\" restaurant management API with Spring Framework and MySQL.",
    "education.bootcamp": "Full-stack PHP developer bootcamp",
    "education.bootcamp.place": "DePC Suite, March to August 2023",
    "education.bootcamp.about": "Hands-on intensive program covering modern web development technologies and relational databases.",
    "education.bootcamp.1": "Designed and deployed a professional portfolio with semantic structure.",
    "education.bootcamp.2": "Developed a smart sales management and inventory control system using native PHP and MySQL databases.",
    "education.bootcamp.3": "Collaborated in distributed environments to create an e-commerce platform for food orders.",
    "footer": "© 2026 Andrés Roma. Built with a focus on simplicity and technical performance.",
    "nav.home": "home",
    "nav.projects": "projects",
    "nav.skills": "skills",
    "nav.education": "education",
};

const description = document.querySelector('meta[name="description"]');
const nav = document.querySelector('.tmux');
const button = document.querySelector('.lang');
const elements = document.querySelectorAll('[data-i18n]');

const es = {};
elements.forEach((el) => { es[el.dataset.i18n] = el.textContent; });

const page = {
    es: { description: description.content, nav: 'Secciones' },
    en: {
        description: 'Andrés Roma, back-end developer. Robust APIs and scalable systems with Java, Go and PHP.',
        nav: 'Sections',
    },
};

function setLanguage(lang) {
    const texts = lang === 'en' ? en : es;
    elements.forEach((el) => { el.textContent = texts[el.dataset.i18n]; });

    document.documentElement.lang = lang;
    description.content = page[lang].description;
    nav.setAttribute('aria-label', page[lang].nav);

    // El botón muestra el idioma al que se cambia
    button.textContent = lang === 'en' ? 'Español' : 'English';
    button.lang = lang === 'en' ? 'es' : 'en';
}

// localStorage puede estar bloqueado: en ese caso solo no se recuerda la elección
function savedLanguage() {
    try { return localStorage.getItem('lang'); } catch { return null; }
}

function saveLanguage(lang) {
    try { localStorage.setItem('lang', lang); } catch { /* sin persistencia */ }
}

button.addEventListener('click', () => {
    const next = document.documentElement.lang === 'en' ? 'es' : 'en';
    setLanguage(next);
    saveLanguage(next);
});

setLanguage(savedLanguage() === 'en' ? 'en' : 'es');
button.hidden = false;
