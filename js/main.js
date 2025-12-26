// main.js

// Smooth Scroll
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    if(this.getAttribute('href').startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Gallery Modal
const galleryImages = document.querySelectorAll('.gallery-img');
galleryImages.forEach(img => {
  img.addEventListener('click', function() {
    const modalImg = document.createElement('div');
    modalImg.classList.add('modal-img-overlay');
    modalImg.innerHTML = `<span class="close-btn">&times;</span>
                          <img src="${this.src}" class="img-fluid">`;
    document.body.appendChild(modalImg);
    modalImg.querySelector('.close-btn').addEventListener('click', () => {
      modalImg.remove();
    });
  });
});
