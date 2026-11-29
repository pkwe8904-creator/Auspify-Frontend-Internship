const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault(); // Prevents page reload

  const name = document.getElementById('name').value.trim();
  formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
  
  contactForm.reset(); // Clears the form fields
});