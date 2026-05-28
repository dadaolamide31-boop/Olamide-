/* ============================================================
   OLA BAKES – VANILLA JS
   ============================================================ */


/* ── A. Mobile Menu ───────────────────────────────────────── */
const hamburger = document.getElementById('hamburger-btn');
const mobileNav = document.getElementById('mobile-nav');

function closeMobileMenu() {
    mobileNav.hidden = true;
    hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
        closeMobileMenu();
    } else {
        mobileNav.hidden = false;
        hamburger.setAttribute('aria-expanded', 'true');
    }
});

const mobileLinks = document.querySelectorAll('.mobile-link');
mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
});


/* ── B. Auto-close Mobile Menu on Resize ─────────────────── */
const DESKTOP_BREAKPOINT = 768;

window.addEventListener('resize', function () {
    if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        closeMobileMenu();
    }
}, { passive: true });


/* ── C. Header Scroll Shadow ──────────────────────────────── */
const header = document.getElementById('site-header');

window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
        header.style.boxShadow = '0 2px 16px rgba(124, 74, 30, 0.12)';
    } else {
        header.style.boxShadow = 'none';
    }
}, { passive: true });


/* ── D. Baking Creations Data & Dynamic Cards ─────────────── */
const projects = [
    {
        title: 'Classic Sourdough Loaf',
        description: 'A long-ferment sourdough with a crackling crust and open, chewy crumb. Made with organic flour and a 48-hour cold proof.',
        image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=800&q=80',
        tags: ['Sourdough', 'Artisan Bread', 'Organic'],
        link: '#'
    },
    {
        title: 'Wedding Layer Cake',
        description: 'A four-tiered vanilla and lemon curd celebration cake, decorated with handcrafted sugar flowers and gold leaf accents.',
        image: 'https://images.unsplash.com/photo-1568051243858-533a607809a5?w=800&q=80',
        tags: ['Celebration Cake', 'Wedding', 'Custom'],
        link: '#'
    },
    {
        title: 'Butter Croissants',
        description: 'Classic French croissants laminated with 84% European butter, folded 27 layers deep for the perfect honeycomb interior.',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80',
        tags: ['Pastry', 'French', 'Laminated Dough'],
        link: '#'
    },
    {
        title: 'Chocolate Lava Cakes',
        description: 'Individual dark chocolate fondants with a molten centre — served warm with vanilla bean ice cream and a dusting of cocoa.',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80',
        tags: ['Chocolate', 'Dessert', 'Fondant'],
        link: '#'
    },
    {
        title: 'French Macarons',
        description: 'Delicate almond meringue shells paired with seasonal ganache and buttercream fillings in a rainbow of flavours.',
        image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&q=80',
        tags: ['Macaron', 'French Pastry', 'Petit Fours'],
        link: '#'
    },
    {
        title: 'Cinnamon Rolls',
        description: 'Pillowy enriched dough swirled with brown sugar and cinnamon, topped with a generous pour of cream cheese frosting.',
        image: 'https://images.unsplash.com/photo-1609428697907-3c07acad7166?w=800&q=80',
        tags: ['Rolls', 'Sweet Bread', 'Comfort Bake'],
        link: '#'
    }
];

function createProjectCard(project) {
    const tagsHTML = project.tags
        .map(function (tag) {
            return '<span class="tag">' + tag + '</span>';
        })
        .join('');

    const card = document.createElement('article');
    card.className = 'project-card';

    card.innerHTML = `
    <div class="project-img-wrap">
      <img
        src="${project.image}"
        alt="${project.title}"
        width="800"
        height="480"
        loading="lazy"
      />
      <a href="${project.link}" class="project-link-icon" aria-label="View ${project.title}">
        🔗
      </a>
    </div>
    <div class="project-info">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tags">${tagsHTML}</div>
    </div>
  `;

    return card;
}

const projectsGrid = document.getElementById('projects-grid');

projects.forEach(function (project) {
    projectsGrid.appendChild(createProjectCard(project));
});


/* ── E. Footer Copyright Year ─────────────────────────────── */
const footerCopy = document.getElementById('footer-copy');
footerCopy.textContent = '© ' + new Date().getFullYear() + ' Ola Bakes. All rights reserved.';
