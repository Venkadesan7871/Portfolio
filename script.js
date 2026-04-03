/* ----- NAVIGATION BAR FUNCTION ----- */
function myMenuFunction(){
    let menuBtn = document.getElementById("myNavMenu");

    if(menuBtn.className === "nav-menu"){
      menuBtn.className += " responsive";
    } else {
      menuBtn.className = "nav-menu";
    }
  }

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
  window.onscroll = function() {headerShadow()};

  function headerShadow() {
    const navHeader =document.getElementById("header");

    if (document.body.scrollTop > 50 || document.documentElement.scrollTop >  50) {

      navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
      navHeader.style.height = "70px";
      navHeader.style.lineHeight = "70px";

    } else {

      navHeader.style.boxShadow = "none";
      navHeader.style.height = "90px";
      navHeader.style.lineHeight = "90px";

    }
  }


/* ----- TYPING EFFECT ----- */
 let typingEffect = new Typed(".typedText",{
    strings : ["React JS Developer","3.2 Years Experience"],
    loop : true,
    typeSpeed : 100, 
    backSpeed : 80,
    backDelay : 2000
 })


/* ----- ## -- SCROLL REVEAL ANIMATION -- ## ----- */
 const sr = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 2000,
        reset: true     
 })

/* -- HOME -- */
sr.reveal('.featured-text-card',{})
sr.reveal('.featured-name',{delay: 100})
sr.reveal('.featured-text-info',{delay: 200})
sr.reveal('.featured-text-btn',{delay: 200})
sr.reveal('.social_icons',{delay: 200})
sr.reveal('.featured-image',{delay: 300})


/* -- PROJECT BOX -- */
sr.reveal('.project-box',{interval: 200})

/* -- HEADINGS -- */
sr.reveal('.top-header',{})

/* ----- ## -- SCROLL REVEAL LEFT_RIGHT ANIMATION -- ## ----- */

/* -- ABOUT INFO & CONTACT INFO -- */
const srLeft = ScrollReveal({
  origin: 'left',
  distance: '80px',
  duration: 2000,
  reset: true
})

srLeft.reveal('.about-info',{delay: 100})
srLeft.reveal('.contact-info',{delay: 100})

/* -- ABOUT SKILLS & FORM BOX -- */
const srRight = ScrollReveal({
  origin: 'right',
  distance: '80px',
  duration: 2000,
  reset: true
})

srRight.reveal('.skills-box',{delay: 100})
srRight.reveal('.form-control',{delay: 100})

/* -- OTHERS SECTION -- */
const srBottom = ScrollReveal({
  origin: 'bottom',
  distance: '60px',
  duration: 2000,
  reset: true
})

srBottom.reveal('.small-project-card',{interval: 200, delay: 100})



/* ----- CHANGE ACTIVE LINK ----- */

const sections = document.querySelectorAll('section[id]')

function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach(current =>{
    const sectionHeight = current.offsetHeight,
        sectionTop = current.offsetTop - 50,
      sectionId = current.getAttribute('id')

    if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) { 

        document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active-link')

    }  else {

      document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active-link')

    }
  })
}

window.addEventListener('scroll', scrollActive)

const icons = document.querySelectorAll(".float-icon");

icons.forEach(icon => {
  const randomLeft = Math.random() * 100;
  const randomDuration = 5 + Math.random() * 10;
  const randomDelay = Math.random() * 5;

  icon.style.left = randomLeft + "%";
  icon.style.animationDuration = randomDuration + "s";
  icon.style.animationDelay = randomDelay + "s";
});

document.addEventListener("DOMContentLoaded", () => {
  const stack = document.querySelector(".projects-stack");
  const nextBtn = document.getElementById("nextProject");
  const prevBtn = document.getElementById("prevProject");

  if (!stack) return;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TRANSITION_MS = prefersReducedMotion ? 0 : 620;
  let isAnimating = false;

  function getCards() {
    return Array.from(stack.querySelectorAll(":scope > .project-card"));
  }

  function clearStateClasses(card) {
    card.classList.remove(
      "is-active",
      "is-next",
      "is-next-2",
      "is-hidden",
      "is-exit-left",
      "is-exit-right"
    );
  }

  function applyStackClasses() {
    const cards = getCards();
    cards.forEach((card) => {
      clearStateClasses(card);
    });

    cards.forEach((card, index) => {
      if (index === 0) card.classList.add("is-active");
      else if (index === 1) card.classList.add("is-next");
      else if (index === 2) card.classList.add("is-next-2");
      else card.classList.add("is-hidden");
    });
  }

  function goNext() {
    if (isAnimating) return;
    const cards = getCards();
    if (cards.length <= 1) return;
    isAnimating = true;

    const front = cards[0];
    front.classList.add("is-exit-left");

    window.setTimeout(() => {
      stack.appendChild(front);
      applyStackClasses();
      isAnimating = false;
    }, TRANSITION_MS);
  }

  function goPrev() {
    if (isAnimating) return;
    const cards = getCards();
    if (cards.length <= 1) return;
    isAnimating = true;

    const last = cards[cards.length - 1];
    stack.insertBefore(last, cards[0]);
    applyStackClasses();

    last.classList.add("is-exit-right");
    window.setTimeout(() => {
      last.classList.remove("is-exit-right");
      isAnimating = false;
    }, prefersReducedMotion ? 0 : 50);
  }

  if (nextBtn) nextBtn.addEventListener("click", goNext);
  if (prevBtn) prevBtn.addEventListener("click", goPrev);

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();
  });

  applyStackClasses();
});

/* ----- OTHERS SECTION PROJECT MODAL ----- */
const projectData = {
  'tic-tac-toe': {
    title: 'Tic Tac Toe Game',
    description: 'A fully functional Tic Tac Toe game with two-player mode, win detection, and score tracking. Features smooth animations and a clean, intuitive interface.',
    features: [
      'Two-player gameplay with X and O markers',
      'Automatic win detection for rows, columns, and diagonals',
      'Draw detection when all cells are filled',
      'Score tracking for multiple rounds',
      'Reset game functionality',
      'Smooth hover effects and animations',
      'Responsive design for mobile devices'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'text-to-image': {
    title: 'Text to Image Generator',
    description: 'An innovative application that converts text descriptions into generated images using AI APIs. Users can input creative prompts and receive unique visual outputs.',
    features: [
      'AI-powered image generation from text prompts',
      'Multiple image style options',
      'Real-time generation progress indicator',
      'Image download functionality',
      'Prompt history and favorites',
      'Responsive gallery view',
      'API integration with error handling'
    ],
    technologies: ['React', 'JavaScript', 'API Integration', 'CSS3', 'Async/Await'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'quiz-game': {
    title: 'Interactive Quiz Game',
    description: 'An engaging quiz application with multiple categories, timed questions, and comprehensive scoring system. Perfect for learning and entertainment.',
    features: [
      'Multiple quiz categories',
      'Timed questions with countdown timer',
      'Multiple choice question format',
      'Instant feedback on answers',
      'Final score with performance analysis',
      'Leaderboard functionality',
      'Progress tracking',
      'Responsive design'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage', 'JSON'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'user-login': {
    title: 'User Authentication System',
    description: 'A secure and modern user authentication system with login, registration, password reset, and session management. Includes comprehensive validation and security features.',
    features: [
      'User registration with email verification',
      'Secure login with JWT authentication',
      'Password reset functionality',
      'Session management and persistence',
      'Form validation and error handling',
      'Protected routes and middleware',
      'OAuth integration ready',
      'Security best practices'
    ],
    technologies: ['React', 'Node.js', 'Express', 'JWT', 'MongoDB', 'Bcrypt'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'guessing-game': {
    title: 'Number Guessing Game',
    description: 'A fun and challenging number guessing game where players try to guess a random number within a range. Features hints, scoring, and difficulty levels.',
    features: [
      'Random number generation',
      'Multiple difficulty levels',
      'Hint system for guidance',
      'Attempt tracking and scoring',
      'Visual feedback for guesses',
      'Game statistics and history',
      'Sound effects (optional)',
      'Mobile-responsive interface'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Game Logic', 'Local Storage'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'card-memory': {
    title: 'Card Memory Game',
    description: 'A classic memory card matching game that tests and improves memory skills. Features various themes, difficulty levels, and engaging animations.',
    features: [
      'Card flipping animations',
      'Multiple themes and card sets',
      'Difficulty levels with grid sizes',
      'Move counter and timer',
      'Best score tracking',
      'Match detection logic',
      'Smooth animations and transitions',
      'Touch-friendly for mobile'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'CSS Grid', 'Animations'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'sorting-visualizer': {
    title: 'Sorting Algorithm Visualizer',
    description: 'An educational tool that visualizes various sorting algorithms in real-time. Helps users understand how different algorithms work through visual representation.',
    features: [
      'Multiple sorting algorithms (Bubble, Quick, Merge, etc.)',
      'Real-time visualization with animations',
      'Speed control for visualization',
      'Array size customization',
      'Step-by-step algorithm explanation',
      'Performance comparison',
      'Color-coded operations',
      'Educational tooltips'
    ],
    technologies: ['React', 'JavaScript', 'Algorithms', 'CSS Animations', 'State Management'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'stone-paper-scissors': {
    title: 'Stone Paper Scissors',
    description: 'A modern take on the classic hand game with computer opponent, scoring system, and engaging animations. Perfect for quick entertainment.',
    features: [
      'Player vs Computer gameplay',
      'Animated hand gestures',
      'Score tracking and rounds',
      'Win/lose/draw detection',
      'Game statistics and history',
      'Sound effects (optional)',
      'Smooth animations',
      'Mobile-optimized interface'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Game Logic', 'Animations'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'pnr-status': {
    title: 'PNR Status Checker',
    description: 'A practical utility for checking railway PNR status with real-time data integration. Features clean interface and quick status updates.',
    features: [
      'Real-time PNR status checking',
      'Train journey details',
      'Passenger information display',
      'Booking status updates',
      'Chart preparation status',
      'Recent PNR history',
      'Error handling for invalid PNRs',
      'Fast and responsive interface'
    ],
    technologies: ['React', 'API Integration', 'JavaScript', 'CSS3', 'Async/Await'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'words-counter': {
    title: 'Words Counter Tool',
    description: 'A comprehensive text analysis tool that counts words, characters, sentences, and provides reading time estimates. Essential for writers and content creators.',
    features: [
      'Real-time word counting',
      'Character count with/without spaces',
      'Sentence and paragraph counting',
      'Reading time estimation',
      'Text density analysis',
      'Copy and clear functions',
      'Word frequency analysis',
      'Export functionality'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Text Processing', 'Regular Expressions'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  },
  'portfolio': {
    title: 'Personal Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing projects, skills, and professional experience. Features smooth animations and interactive elements.',
    features: [
      'Responsive design for all devices',
      'Smooth scroll animations',
      'Interactive project showcase',
      'Contact form integration',
      'Social media links',
      'Skill visualization',
      'Professional typography',
      'SEO optimized',
      'Fast loading performance'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'ScrollReveal', 'Typed.js', 'Responsive Design'],
    liveLink: '#',
    githubLink: 'https://github.com/Venkadesan7871?tab=repositories'
  }
};

// Modal functionality
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

// Function to open modal with project details
function openModal(projectKey) {
  const project = projectData[projectKey];
  if (!project) return;

  const modalContent = `
    <h3>${project.title}</h3>
    <div class="project-description">
      <p>${project.description}</p>
    </div>
    
    <div class="project-features">
      <h4>Key Features</h4>
      <ul>
        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
      </ul>
    </div>
    
    <div class="project-tech">
      <h4>Technologies Used</h4>
      <div class="tech-stack">
        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
    </div>
    
    <div class="project-actions">
      ${project.liveLink !== '#' ? `
        <a href="${project.liveLink}" target="_blank" class="btn primary-btn">
          <i class="uil uil-external-link-alt"></i>
          Live Demo
        </a>
      ` : ''}
      ${project.githubLink !== '#' ? `
        <a href="${project.githubLink}" target="_blank" class="btn secondary-btn">
          <i class="uil uil-github"></i>
          View Code
        </a>
      ` : ''}
      <button class="btn" onclick="closeModalFunc()">
        <i class="uil uil-times"></i>
        Close
      </button>
    </div>
  `;

  modalBody.innerHTML = modalContent;
  modal.classList.add('show');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Function to close modal
function closeModalFunc() {
  modal.classList.remove('show');
  document.body.style.overflow = 'auto'; // Restore scrolling
}

// Event listeners for project cards
document.addEventListener('DOMContentLoaded', () => {
  // Add click event to all "View Details" buttons
  const viewDetailsButtons = document.querySelectorAll('.view-details');
  viewDetailsButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectCard = button.closest('.small-project-card');
      const projectKey = projectCard.dataset.project;
      openModal(projectKey);
    });
  });

  // Add click event to all "Source" buttons
  const sourceButtons = document.querySelectorAll('.source-btn');
  sourceButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectCard = button.closest('.small-project-card');
      const projectKey = projectCard.dataset.project;
      const project = projectData[projectKey];
      
      // For now, show an alert. You can replace this with actual GitHub links later
      if (project && project.githubLink !== '#') {
        window.open(project.githubLink, '_blank');
      } else {
        alert(`Source code for ${project.title} will be available soon!`);
      }
    });
  });

  // Add click event to project cards (click anywhere on card)
  const projectCards = document.querySelectorAll('.small-project-card');
  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't open modal if clicking on buttons (handled above)
      if (!e.target.classList.contains('view-details') && !e.target.classList.contains('source-btn')) {
        const projectKey = card.dataset.project;
        openModal(projectKey);
      }
    });
  });

  // Close modal when clicking the X button
  if (closeModal) {
    closeModal.addEventListener('click', closeModalFunc);
  }

  // Close modal when clicking outside the modal content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModalFunc();
    }
  });

  // Close modal when pressing Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeModalFunc();
    }
  });
});
