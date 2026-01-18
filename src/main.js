import './style.css'
import { NeuralNetwork } from './neural-network.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Background
  new NeuralNetwork();

  // Name Font Cycling (Seamless Cross-Fade)
  const activeLayer = document.querySelector('.name-layer.active');
  const hiddenLayer = document.querySelector('.name-layer.hidden');

  if (activeLayer && hiddenLayer) {
    const fonts = [
      "'Inter', sans-serif",
      "'Roboto Mono', monospace",
      "'Playfair Display', serif",
      "'Oswald', sans-serif"
    ];
    let fontIndex = 0;

    // Initial State
    activeLayer.style.fontFamily = fonts[0];
    hiddenLayer.style.fontFamily = fonts[1];

    setInterval(() => {
      // 1. Prepare next font on the hidden layer
      fontIndex = (fontIndex + 1) % fonts.length;
      const nextFont = fonts[fontIndex];

      const currentActive = document.querySelector('.name-layer.active');
      const currentHidden = document.querySelector('.name-layer.hidden');

      // Set the font on the hidden layer BEFORE fading it in
      currentHidden.style.fontFamily = nextFont;

      // 2. Trigger the cross-fade
      currentActive.classList.replace('active', 'hidden');
      currentHidden.classList.replace('hidden', 'active');

    }, 3000);
  }

  // Sound Toggle Logic
  const audio = document.getElementById('bg-music');
  const soundToggle = document.getElementById('sound-toggle');

  if (audio && soundToggle) {
    audio.volume = 0.5; // Set volume to 50%

    soundToggle.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => {
          soundToggle.classList.add('playing');
        }).catch(err => console.error("Audio playback failed:", err));
      } else {
        audio.pause();
        soundToggle.classList.remove('playing');
      }
    });
  }

  const sections = document.querySelectorAll('.section');
  let currentSectionIndex = 0;
  let isScrolling = false;

  // Manual Scroll Handling (Debounced)
  const handleScroll = (event) => {
    // Prevent default scrolling
    event.preventDefault();

    if (isScrolling) return;

    if (event.deltaY > 0) {
      // Scroll Down
      if (currentSectionIndex < sections.length - 1) {
        currentSectionIndex++;
        scrollToSection();
      }
    } else {
      // Scroll Up
      if (currentSectionIndex > 0) {
        currentSectionIndex--;
        scrollToSection();
      }
    }
  };

  const scrollToSection = () => {
    isScrolling = true;
    sections[currentSectionIndex].scrollIntoView({ behavior: 'smooth' });

    // Cooldown matched to transition duration (roughly 1s in CSS)
    setTimeout(() => {
      isScrolling = false;
    }, 1000);
  };

  window.addEventListener('wheel', handleScroll, { passive: false });

  // Update index on Nav Click
  document.querySelectorAll('.hero-nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      // Update index based on target
      sections.forEach((sec, index) => {
        if (sec.id === targetId) {
          currentSectionIndex = index;
        }
      });

      scrollToSection();
    });
  });

  const options = {
    threshold: 0.5,
    rootMargin: "0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Toggle 'active' class based on visibility
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      } else {
        entry.target.classList.remove('active');
      }
    });
  }, options);

  sections.forEach(section => {
    observer.observe(section);
  });

  // Dynamic Year in Footer
  const footerYear = document.querySelector('.copyright');
  if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = `&copy; ${currentYear} AI Engineer. Built with Precision.`;
  }
});
