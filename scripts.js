// scripts.js

window.addEventListener('load', function() {
  const loader = document.getElementById('loader');

  if (!localStorage.getItem('effectShown')) {
    localStorage.setItem('effectShown', 'true');
    setTimeout(function() {
      loader.classList.add('fade-out');
    }, 1500);
  } else {
    // Effect already shown before, hide loader immediately
    loader.style.display = 'none';
  }
});


  const images = document.querySelectorAll('#slideshow img');
  const dotsContainer = document.getElementById('dots');
  const prevArrow = document.getElementById('prev');
  const nextArrow = document.getElementById('next');

  let currentIndex = 0;

  // Create dots
  images.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      showSlide(index);
    });
    dotsContainer.appendChild(dot);
  });
  const dots = document.querySelectorAll('.dot');

  function showSlide(index) {
    images.forEach((img, i) => {
      img.classList.toggle('active', i === index);
      dots[i].classList.toggle('active', i === index);
    });
    currentIndex = index;
  }

  function nextSlide() {
    const newIndex = (currentIndex + 1) % images.length;
    showSlide(newIndex);
  }

  function prevSlide() {
    const newIndex = (currentIndex - 1 + images.length) % images.length;
    showSlide(newIndex);
  }

  // Keyboard arrow keys
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  });

  // Arrow click controls
  prevArrow.addEventListener('click', prevSlide);
  nextArrow.addEventListener('click', nextSlide);

  // Auto slide every 12 seconds
  setInterval(nextSlide, 12000);

});
