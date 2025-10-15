document.addEventListener("DOMContentLoaded", () => {

  // ==========================
  // Responsive Menu
  // ==========================
  const hamburger = document.getElementById("hamburger-toggle");
  const navList = document.getElementById("nav-list");

  if (hamburger && navList) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      navList.classList.toggle("active");
    });
  }

  // ==========================
  // Show and Hide Menu Arrays
  // ==========================
  function showMenu(type) {
    const arrays = [
      document.querySelector('.food-array'),
      document.querySelector('.snack-array'),
      document.querySelector('.beverage')
    ];

    arrays.forEach(arr => {
      if (arr) {
        arr.style.transition = 'opacity 0.4s';
        arr.style.opacity = 0;
        setTimeout(() => {
          arr.style.display = 'none';
        }, 400);
      }
    });

    let target;
    if (type === 'food') target = document.querySelector('.food-array');
    if (type === 'snack') target = document.querySelector('.snack-array');
    if (type === 'beverage') target = document.querySelector('.beverage');

    if (target) {
      setTimeout(() => {
        target.style.display = 'block';
        void target.offsetWidth;
        target.style.opacity = 1;
      }, 400);
    }

    const buttons = [
      document.getElementById('food'),
      document.getElementById('snack'),
      document.getElementById('beverage')
    ];
    buttons.forEach(btn => {
      if (btn) {
        btn.style.backgroundColor = 'hsl(0, 0%, 0%)';
        btn.style.color = 'hsl(43, 100%, 50%)';
        btn.classList.remove('active-menu-btn');
      }
    });

    const activeBtn = document.getElementById(type);
    if (activeBtn) {
      activeBtn.style.backgroundColor = 'hsl(43, 100%, 50%)';
      activeBtn.style.color = 'hsl(0, 0%, 0%)';
      activeBtn.classList.add('active-menu-btn');
    }
  }

  // Initial display
  const foodArray = document.querySelector('.food-array');
  if (foodArray) {
    foodArray.style.opacity = 1;
    showMenu('food');
  }

  // Button events
  ['food', 'snack', 'beverage'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => showMenu(id));
      btn.addEventListener('mouseenter', () => {
        if (!btn.classList.contains('active-menu-btn')) {
          btn.style.backgroundColor = 'hsl(43, 100%, 50%)';
          btn.style.color = 'hsl(0, 0%, 0%)';
        }
      });
      btn.addEventListener('mouseleave', () => {
        if (!btn.classList.contains('active-menu-btn')) {
          btn.style.backgroundColor = 'hsl(0, 0%, 0%)';
          btn.style.color = 'hsl(43, 100%, 50%)';
        }
      });
    }
  });

  // ==========================
  // Video Display
  // ==========================
  const playBtn = document.getElementById("play-video");
  const info = document.getElementById("video-info");
  const video = document.getElementById("video-embed");

  if (playBtn && info && video) {
    playBtn.addEventListener("click", () => {
      info.style.display = "none";
      video.style.display = "block";
    });
  }

  // ==========================
  // Automatic Comment Carousel
  // ==========================
  function startCommentSlider(interval = 3000) {
    const slider = document.getElementById('comment-slider');
    const cards = document.querySelectorAll('.comment-card');
    if (!slider || cards.length === 0) return;

    const cardWidth = cards[0].offsetWidth + 32; // width + gap
    const totalCards = cards.length;

    cards.forEach(card => {
      const clone = card.cloneNode(true);
      slider.appendChild(clone);
    });

    let currentIndex = 0;
    const transitionTime = 600;

    function moveSlider() {
      currentIndex++;
      slider.style.transition = `transform ${transitionTime}ms ease-in-out`;
      slider.style.transform = `translateX(-${cardWidth * currentIndex}px)`;

      if (currentIndex >= totalCards) {
        setTimeout(() => {
          slider.style.transition = 'none';
          slider.style.transform = `translateX(0)`;
          currentIndex = 0;
        }, transitionTime);
      }
    }

    setInterval(moveSlider, interval);
  }

  startCommentSlider();

  // ==========================
  // Animate Statistics Numbers
  // ==========================
  function animateStatNumber(id, target, duration = 1500) {
    const el = document.getElementById(id);
    if (!el) return;

    let start = 0;
    const stepTime = Math.max(Math.floor(duration / target), 20);
    const increment = Math.ceil(target / (duration / stepTime));

    function update() {
      start += increment;
      if (start >= target) {
        el.textContent = target;
      } else {
        el.textContent = start;
        setTimeout(update, stepTime);
      }
    }
    update();
  }

  function handleStatsAnimation() {
    const statsSection = document.querySelector('.statistics');
    if (!statsSection) return;

    let animated = false;

    function onScroll() {
      const rect = statsSection.getBoundingClientRect();
      if (!animated && rect.top < window.innerHeight && rect.bottom > 0) {
        animateStatNumber('years-experience', 12);
        animateStatNumber('menu-variant', 24);
        animateStatNumber('restaurant-branch', 5);
        animated = true;
        window.removeEventListener('scroll', onScroll);
      }
    }

    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  handleStatsAnimation();
});
