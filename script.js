
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

const toggleDarkMode = () => {
    body.classList.toggle('dark-mode');
    
    // Ubah teks tombol sesuai mode aktif
    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = '☀️ Light Mode';
    } else {
        themeToggleBtn.textContent = '🌙 Dark Mode';
    }
};

themeToggleBtn.addEventListener('click', toggleDarkMode);



const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', (event) => {
    
    event.preventDefault();
    
    const userName = document.getElementById('name').value;
    
   
    formMessage.textContent = `Halo ${userName}, pesan Anda berhasil terkirim!`;
    formMessage.style.display = 'block';
    
 
    contactForm.reset();
});


const navLinks = document.querySelectorAll('nav a[href^="#"]');

navLinks.forEach((link) => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
