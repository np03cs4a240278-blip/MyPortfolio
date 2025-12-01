const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

function toggleMenu() {
  navbar.classList.toggle('open');
  const isExpanded = navbar.classList.contains('open');
  menuIcon.setAttribute('aria-expanded', isExpanded);
  menuIcon.innerHTML = isExpanded ? '✕' : '☰';
}

menuIcon.addEventListener('click', toggleMenu);

// Close on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    menuIcon.setAttribute('aria-expanded', 'false');
    menuIcon.innerHTML = '☰';
  });
});


// Form Submission Handling
const contactForm = document.getElementById('contact-form');
const messageDiv = document.getElementById('form-message');

if (contactForm && messageDiv) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const nameInput = document.getElementById('name').value;
    const emailInput = document.getElementById('email').value;
    if (nameInput === '' || emailInput === '') {
      messageDiv.textContent = 'Please fill out all required fields.'; 
    } else {
      messageDiv.textContent = 'Thank you for your message, I will get back to you soon...';
      contactForm.reset(); // Clear the form fields
    }
  });
}