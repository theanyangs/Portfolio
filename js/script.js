const createBlurBackground = () => {
    const blurContainer = document.createElement('div');
    blurContainer.className = 'blur-background';
    
    // Create three animated blur circles
    for (let i = 1; i <= 3; i++) {
        const circle = document.createElement('div');
        circle.className = `blur-circle blur-circle-${i}`;
        blurContainer.appendChild(circle);
    }
    
    document.body.insertBefore(blurContainer, document.body.firstChild);
};

// Initialize blur background
createBlurBackground();
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.getElementById("menu-icon");
  const navLinks = document.getElementById("nav-links");

  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});


// Contact form submission handler
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Show success message
    alert(`Thank you ${name}! Your message has been sent successfully. I will get back to you at ${email} soon.`);
    
    // Reset form
    e.target.reset();
});

// Add scroll reveal animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});
const texts = ["Frontend Web Developer"];
let index = 0;
let charIndex = 0;
const speed = 120;
const delayBetweenWords = 1500;

const typingText = document.getElementById("typing-text");

function typeEffect() {
  if (charIndex < texts[index].length) {
    typingText.textContent += texts[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, speed);
  } else {
    setTimeout(deleteEffect, delayBetweenWords);
  }
}

function deleteEffect() {
  if (charIndex > 0) {
    typingText.textContent = texts[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(deleteEffect, speed / 2);
  } else {
    index = (index + 1) % texts.length;
    setTimeout(typeEffect, 500);
  }
}

typeEffect();

// Initialize first section as visible
document.querySelector('.hero').style.opacity = '1';
document.querySelector('.hero').style.transform = 'translateY(0)';