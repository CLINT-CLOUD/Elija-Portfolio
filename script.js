// Get hamburger and nav
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Hamburger menu toggle
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active"); // toggle class for mobile menu
  menuToggle.classList.toggle("active"); // animate hamburger if needed
});

// Smooth scrolling for navbar links
document.querySelectorAll('nav li a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });

    // Close mobile menu after clicking
    if(navLinks.classList.contains('active')){
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
    }
  });
});

// Lightbox for gallery images
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    const lightbox = document.createElement('div');
    lightbox.style.position = 'fixed';
    lightbox.style.top = '0';
    lightbox.style.left = '0';
    lightbox.style.width = '100%';
    lightbox.style.height = '100%';
    lightbox.style.background = 'rgba(0,0,0,0.8)';
    lightbox.style.display = 'flex';
    lightbox.style.alignItems = 'center';
    lightbox.style.justifyContent = 'center';
    lightbox.style.cursor = 'pointer';

    const imgClone = img.cloneNode();
    imgClone.style.maxWidth = '80%';
    imgClone.style.maxHeight = '80%';
    imgClone.style.borderRadius = '8px';

    lightbox.appendChild(imgClone);
    document.body.appendChild(lightbox);

    lightbox.addEventListener('click', () => {
      document.body.removeChild(lightbox);
    });
  });
});