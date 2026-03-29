
  // PROGRESS BAR
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';
  });

  // SCROLL FADE-IN + ALGORITHM TRIGGER
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.id === 'algo-block') triggerAlgo();
      }
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ALGORITHM ANIMATION
  let algoFired = false;
  function triggerAlgo() {
    if (algoFired) return;
    algoFired = true;
    setTimeout(() => document.getElementById('algo-1').classList.add('revealed'), 300);
    setTimeout(() => document.getElementById('algo-2').classList.add('revealed'), 950);
    setTimeout(() => document.getElementById('algo-3').classList.add('revealed'), 1600);
  }

  // DOSSIER MODAL
  function openDossier() {
    document.getElementById('dossier-overlay').classList.add('active');
    setTimeout(() => document.getElementById('conf-fill').classList.add('active'), 150);
  }

  function closeDossier() {
    document.getElementById('dossier-overlay').classList.remove('active');
    document.getElementById('conf-fill').classList.remove('active');
  }

  function handleOverlayClick(e) {
    if (e.target === document.getElementById('dossier-overlay')) closeDossier();
  }

  // MATRIX TYPEWRITER EFFECT
const phrases = [
  "Your behavior is being analyzed.",
`Session active: ${new Date().toLocaleTimeString()}`,
  "Every movement is data.",
  "Patterns detected.",
  "You are not anonymous.",
  "A profile is forming...",
];

const consoleEl = document.getElementById('matrix-console');

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = phrases[phraseIndex];

  if (!deleting) {
    consoleEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    consoleEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  const speed = deleting ? 35 : 60;
  setTimeout(typeLoop, speed);
}

// slight delay so it feels intentional
setTimeout(typeLoop, 800);
