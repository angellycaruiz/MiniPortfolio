// Load XML and populate sections
document.addEventListener("DOMContentLoaded", () => {
  fetch('static/data.xml')
    .then(response => response.text())
    .then(str => (new window.DOMParser()).parseFromString(str, "text/xml"))
    .then(xml => {
      populateHome(xml);
      populatePortfolio(xml);
      populateSkillsTalents(xml);
      populateOrganizations(xml);
      populateServices(xml);
      populateTestimonials(xml);
      populateContact(xml);
    })
    .catch(err => console.error("Failed to load XML:", err));
});


// HOME
function populateHome(xml) {
  const home = xml.querySelector('home');
  if (!home) return;

  // Profile Photo
  document.getElementById('home-photo').src = home.querySelector('profilePhoto')?.textContent || '';

  // Elements
  const nameEl = document.getElementById('home-name');
  const taglineEl = document.getElementById('home-tagline');
  const locationEl = document.getElementById('home-location');

  const name = home.querySelector('name')?.textContent || '';
  const tagline = home.querySelector('tagline')?.textContent || '';
  const location = home.querySelector('location')?.textContent || '';

  // Clear existing text
  nameEl.textContent = '';
  taglineEl.textContent = '';
  locationEl.textContent = '';

  // Typing animation function
  function typeText(element, text, speed = 50, callback) {
    let index = 0;
    function type() {
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        setTimeout(type, speed);
      } else {
        element.classList.add('typed-done'); // 👈 Add this when typing is finished
        if (callback) callback();
      }
    }
    type();
  }
  

  // Sequential typing: Name -> Tagline -> Location
  typeText(nameEl, name, 50, () => {
    setTimeout(() => {
      typeText(taglineEl, tagline, 40, () => {
        setTimeout(() => {
          typeText(locationEl, location, 40);
        }, 400);
      });
    }, 500);
  });

  // Social Icons
  const socialIconsDiv = document.getElementById('social-icons');
  socialIconsDiv.innerHTML = ''; // Clear any existing

  const links = home.querySelectorAll('socialMedia > link');
  links.forEach(link => {
    const platform = link.getAttribute('platform')?.toLowerCase();
    const url = link.textContent;
    if (!platform || !url) return;

    const iconClassMap = {
      facebook: 'fab fa-facebook-f',
      instagram: 'fab fa-instagram',
      tiktok: 'fab fa-tiktok',
      twitter: 'fab fa-twitter',
      linkedin: 'fab fa-linkedin-in',
      youtube: 'fab fa-youtube',
    };

    const iconClass = iconClassMap[platform] || 'fas fa-globe';

    const a = document.createElement('a');
    a.href = url;
    a.className = 'social-circle';
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = platform.charAt(0).toUpperCase() + platform.slice(1);

    const i = document.createElement('i');
    i.className = iconClass;

    a.appendChild(i);
    socialIconsDiv.appendChild(a);
  });

  // "More About Me" Button
  const moreAboutMeText = home.querySelector('moreAboutMe')?.textContent || '';
  const moreWrapper = document.getElementById('more-about-me-wrapper');
  moreWrapper.innerHTML = ''; // Clear any existing

  if (moreAboutMeText.trim()) {
    const btn = document.createElement('button');
    btn.id = 'more-about-me-button';
    btn.textContent = moreAboutMeText;
    btn.className = 'more-btn';

    btn.addEventListener('click', () => {
      const target = document.getElementById('portfolio');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });

    moreWrapper.appendChild(btn);
  }
}


//PORTFOLIO
function populatePortfolio(xml) {
  const projectsDiv = document.getElementById('projects');
  projectsDiv.innerHTML = '';

  const projects = xml.querySelectorAll('portfolio > project');
  projects.forEach(proj => {
    const title = proj.querySelector('title')?.textContent || '';
    const desc = proj.querySelector('description')?.textContent || '';
    const tech = proj.querySelector('technologies')?.textContent || '';
    const link = proj.querySelector('link')?.textContent || '#';
    const imgSrc = proj.querySelector('image')?.textContent || '';

    // Create project card with flip effect
    const card = document.createElement('div');
    card.className = 'project-card';

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">
          <img src="${imgSrc}" alt="${title} image" />
        </div>
        <div class="card-back">
          <h3>${title}</h3>
          <p>${desc}</p>
          <p><strong>Technologies:</strong> ${tech}</p>
          <p><a href="${link}" target="_blank" rel="noopener noreferrer" style="color: #fff;">View Project</a></p>
        </div>
      </div>
    `;

    projectsDiv.appendChild(card);
  });
}



 //SKILLS
  function populateSkillsTalents(xml) {
    const skillsDiv = document.getElementById('skills');
    const talentsDiv = document.getElementById('talents');

    skillsDiv.innerHTML = '<h3>Skills</h3>';
    talentsDiv.innerHTML = '<h3>Talents</h3>';

 // Skills with progress bars
  const skills = xml.querySelectorAll('skills > skill');
  skills.forEach(skill => {
    const name = skill.querySelector('name')?.textContent || '';
    const level = skill.querySelector('level')?.textContent || '0';

    const skillCard = document.createElement('div');
    skillCard.className = 'skill-card';

    skillCard.innerHTML = `
      <div class="skill-header">
        <p class="skill-name">${name}</p>
        <p class="skill-level">${level}%</p>
      </div>
      <div class="progress-bar" style="--skill-level: ${level}%; ">
        <div class="progress-fill" data-target="${level}"></div>
      </div>
    `;

  // Get the progress fill element
  const fill = skillCard.querySelector('.progress-fill');

  // Animate the progress fill width after appending (optional)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const target = fill.getAttribute('data-target');
      fill.style.width = `${target}%`;
    });
  });

  skillsDiv.appendChild(skillCard);
});


  // Talents list
  const talents = xml.querySelectorAll('talents > talent');
    talents.forEach(talent => {
  const name = talent.querySelector('name')?.textContent || '';
  if (name) {
    const className = 'talent-' + name.toLowerCase().replace(/\s+/g, '-'); // e.g. talent-dancing
    const talentCard = document.createElement('div');
    talentCard.className = `talent-card ${className}`;
    // Leave the icon empty here, CSS will handle it with ::before
    talentCard.innerHTML = `<p>${name}</p>`;
    talentsDiv.appendChild(talentCard);
  }
});
  
}


//ORGANIZATIONS
function populateOrganizations(xml) {
  const orgDiv = document.getElementById('organizations-list');
  orgDiv.innerHTML = ''; // Clear existing content

  const orgs = xml.querySelectorAll('organizations > organization');
  orgs.forEach(org => {
    const name = org.querySelector('name')?.textContent || '';
    const role = org.querySelector('role')?.textContent || '';
    const years = org.querySelector('years')?.textContent || '';

    const card = document.createElement('div');
    card.className = 'organization-card';

    // Insert only plain text wrapped in tags with classes
    card.innerHTML = `
      <h3 class="org-name">${name}</h3>
      <p class="org-role">${role}</p>
      <p class="org-years">${years}</p>
    `;

    orgDiv.appendChild(card);
  });
}


//SERVICES
function populateServices(xml) {
  const servicesDiv = document.getElementById('services-list');
  servicesDiv.innerHTML = '';

  const services = xml.querySelectorAll('services > service');
  services.forEach(service => {
    const name = service.querySelector('name')?.textContent || '';
    const desc = service.querySelector('description')?.textContent || '';

    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `
      <div class="service-icon"></div>
      <h3>${name}</h3>
      <p>${desc}</p>
    `;
    servicesDiv.appendChild(card);
  });
}



//TESTIMONIALS
let testimonialIndex = 0;
const cardsPerView = 3;

function populateTestimonials(xml) {
  const track = document.getElementById('testimonial-track');
  const dotsContainer = document.getElementById('testimonial-dots');
  track.innerHTML = '';
  dotsContainer.innerHTML = '';

  const tests = xml.querySelectorAll('testimonials > testimonial');

  tests.forEach((test, index) => {
    const name = test.querySelector('name')?.textContent || '';
    const rel = test.querySelector('relationship')?.textContent || '';
    const msg = test.querySelector('message')?.textContent || '';
    const img = test.querySelector('photo')?.textContent || '';
    const rating = parseInt(test.querySelector('star')?.textContent || '5');
  
    let starsHTML = '';
    for (let i = 0; i < 5; i++) {
      starsHTML += `<i class="fa-star ${i < rating ? 'fas' : 'far'}"></i>`;
    }
  
    const card = document.createElement('div');
    const colorClass = `testimonial-color-${(index % 5) + 1}`; // rotate 5 colors
    card.className = `testimonial-card ${colorClass}`;


    card.innerHTML = `
      <div class="testimonial-header">
        <img src="${img}" alt="${name}'s photo" class="testimonial-photo" />
        <div class="testimonial-name-rel">
          <p class="testimonial-name">${name}</p>
          <p class="testimonial-rel">${rel}</p>
        </div>
      </div>
      <p class="testimonial-message">"${msg}"</p>
      <div class="testimonial-rating">${starsHTML}</div>
    `;
    track.appendChild(card);
  });

  track.style.width = `calc(${tests.length} * (100% / ${cardsPerView}))`;

  const totalPages = Math.ceil(tests.length / cardsPerView);

  if (totalPages > 1) {
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.className = 'testimonial-dot';
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => slideTestimonials(i));
      dotsContainer.appendChild(dot);
    }
  } else {
    dotsContainer.style.display = 'none'; // Hide the dots container if not needed
  }
}

function slideTestimonials(pageIndex) {
  testimonialIndex = pageIndex;
  updateSlider();
}

function updateSlider() {
  const track = document.getElementById('testimonial-track');
  const dots = document.querySelectorAll('.testimonial-dot');

  const translateXPercent = -(testimonialIndex * (100 / cardsPerView));
  track.style.transform = `translateX(${translateXPercent}%)`;

  dots.forEach(dot => dot.classList.remove('active'));
  if (dots[testimonialIndex]) dots[testimonialIndex].classList.add('active');
}



// CONTACT
function populateContact(xml) {
  // Socials code (no changes)
  const socials = xml.querySelectorAll('contact > socials > social');
  const socialContainer = document.getElementById('contact-socials');
  socialContainer.innerHTML = '';

  socials.forEach(s => {
    const platform = s.querySelector('platform')?.textContent || '';
    const url = s.querySelector('url')?.textContent || '';

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'social-icon';
    a.innerHTML = `<i class="fab fa-${platform}"></i>`;

    socialContainer.appendChild(a);
  });

  // Contact info text only, no inline styles
  const info = xml.querySelector('contact > info');
  if (info) {
    const location = info.querySelector('location')?.textContent || '';
    const email = info.querySelector('email')?.textContent || '';
    const phone = info.querySelector('phone')?.textContent || '';

    const infoDiv = document.getElementById('contact-info');
    infoDiv.innerHTML = `
      <p class="location"><strong>Location:</strong> <span>${location}</span></p>
      <p class="email"><strong>Email:</strong> <span>${email}</span></p>
      <p class="phone"><strong>Phone:</strong> <span>${phone}</span></p>
    `;
  }
}

// Dummy submit handler for contact form
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const popup = document.getElementById('popup-message');

  if (form && popup) {
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      this.reset();
      popup.style.display = 'block';

      setTimeout(() => {
        popup.style.display = 'none';
      }, 3000);
    });
  }
});










// Updated Burger Menu JavaScript with accessibility
document.addEventListener('DOMContentLoaded', function() {
  const burgerMenu = document.getElementById('burger-menu');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const navLinks = document.querySelectorAll('.sidebar a');

  // Toggle menu function
  function toggleMenu() {
      const isOpen = sidebar.classList.contains('open');
      
      burgerMenu.classList.toggle('active');
      sidebar.classList.toggle('open');
      overlay.classList.toggle('active');
      
      // Update aria-expanded for accessibility
      burgerMenu.setAttribute('aria-expanded', !isOpen);
      
      // Prevent body scroll when menu is open
      if (!isOpen) {
          document.body.style.overflow = 'hidden';
      } else {
          document.body.style.overflow = '';
      }
  }

  // Close menu function
  function closeMenu() {
      burgerMenu.classList.remove('active');
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
      burgerMenu.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
  }

  // Event listeners
  burgerMenu.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);

  // Close menu when clicking on navigation links (mobile)
  navLinks.forEach(link => {
      link.addEventListener('click', () => {
          if (window.innerWidth <= 768) {
              closeMenu();
          }
      });
  });

  // Handle window resize
  window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
          closeMenu();
      }
  });
});
