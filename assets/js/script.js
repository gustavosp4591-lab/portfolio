/* =============================================
   CURSOR PERSONALIZADO
============================================= */

var cursorDot  = document.createElement('div');
var cursorRing = document.createElement('div');
cursorDot.className  = 'cursor-dot';
cursorRing.className = 'cursor-ring';
document.body.appendChild(cursorDot);
document.body.appendChild(cursorRing);

var mouseX = 0;
var mouseY = 0;
var ringX  = 0;
var ringY  = 0;

document.addEventListener('mousemove', function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.10;
  ringY += (mouseY - ringY) * 0.10;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

document.addEventListener('mouseover', function (e) {
  if (e.target.closest('a, button, .skill-card, .projeto-card')) {
    cursorRing.classList.add('cursor-ring--hover');
    cursorDot.classList.add('cursor-dot--hover');
  }
});

document.addEventListener('mouseout', function (e) {
  if (e.target.closest('a, button, .skill-card, .projeto-card')) {
    cursorRing.classList.remove('cursor-ring--hover');
    cursorDot.classList.remove('cursor-dot--hover');
  }
});

/* =============================================
   LOADER
   Mostra cada palavra uma por vez usando
   setTimeout — funciona sem internet
============================================= */

var loader = document.getElementById('loader');
var words  = document.querySelectorAll('.loader__word');

/* Trava scroll enquanto loader está ativo */
document.body.style.overflow = 'hidden';

/* Começa com todas as palavras invisíveis */
for (var i = 0; i < words.length; i++) {
  words[i].style.opacity   = '0';
  words[i].style.transform = 'translateY(50px)';
}

/* Duração de cada etapa em milissegundos */
var tempoEntrada = 250;
var tempoVisivel = 280;
var tempoSaida   = 180;
var tempoEntrePalavras = 40;

/* Calcula quando cada palavra começa */
function getStartTime(index) {
  var ciclo = tempoEntrada + tempoVisivel + tempoSaida + tempoEntrePalavras;
  return index * ciclo;
}

/* Mostra cada palavra */
for (var j = 0; j < words.length; j++) {
  (function(idx, word) {

    var inicio = getStartTime(idx);
    var isUltima = idx === words.length - 1;

    /* ENTRADA */
    setTimeout(function() {
      word.style.transition = 'opacity ' + tempoEntrada + 'ms cubic-bezier(0.16,1,0.3,1), transform ' + tempoEntrada + 'ms cubic-bezier(0.16,1,0.3,1)';
      word.style.opacity    = '1';
      word.style.transform  = 'translateY(0)';
    }, inicio);

    /* SAÍDA — só as palavras que não são a última */
    if (!isUltima) {
      setTimeout(function() {
        word.style.transition = 'opacity ' + tempoSaida + 'ms ease-in, transform ' + tempoSaida + 'ms ease-in';
        word.style.opacity    = '0';
        word.style.transform  = 'translateY(-40px)';
      }, inicio + tempoEntrada + tempoVisivel);
    }

  })(j, words[j]);
}

/* Tempo total até a última palavra aparecer e sumir */
var tempoTotal = getStartTime(words.length - 1) + tempoEntrada + tempoVisivel + 300;

/* Sai do loader após todas as palavras */
setTimeout(function() {

  /* Última palavra some */
  var ultima = words[words.length - 1];
  ultima.style.transition = 'opacity 280ms ease-in, transform 280ms ease-in';
  ultima.style.opacity    = '0';
  ultima.style.transform  = 'translateY(-36px)';

  /* Loader sobe e sai da tela */
  setTimeout(function() {
    loader.style.transition = 'transform 0.7s cubic-bezier(0.76,0,0.24,1)';
    loader.style.transform  = 'translateY(-100%)';

    setTimeout(function() {
      loader.style.display      = 'none';
      document.body.style.overflow = '';

      /* Inicia animações do hero se GSAP estiver disponível */
      if (typeof gsap !== 'undefined') {
        initHero();
      }

      /* Inicia marquee */
      startMarquee();

    }, 750);
  }, 350);

}, tempoTotal);

/* =============================================
   HERO — animações de entrada (com GSAP)
============================================= */

function initHero() {
  gsap.registerPlugin(ScrollTrigger);

  var heroPhoto = document.querySelector('.hero__photo-wrap');

  if (heroPhoto) {
    gsap.fromTo(heroPhoto,
      { scale: 1.08, opacity: 0.5 },
      { scale: 1, opacity: 1, duration: 1.4, ease: 'power3.out' }
    );
    window.addEventListener('scroll', function () {
      requestAnimationFrame(function () {
        heroPhoto.style.transform = 'translateY(' + (window.scrollY * -0.4) + 'px)';
      });
    });
  }

  gsap.fromTo('.nav',
    { opacity: 0, y: -16 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.10 }
  );
  gsap.fromTo('.hero__cargo',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.25 }
  );
  gsap.fromTo('.marquee-wrap',
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.30 }
  );
  gsap.fromTo('.divider',
    { scaleX: 0 },
    { scaleX: 1, duration: 0.9, ease: 'power3.out', transformOrigin: 'left', delay: 0.40 }
  );
  gsap.fromTo('.hero__footer',
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.45 }
  );
  gsap.fromTo('.scroll-label',
    { opacity: 0 },
    { opacity: 1, duration: 0.6, delay: 0.60 }
  );

  /* Scroll reveals das seções */
  gsap.from('.skills__tag', {
    scrollTrigger: { trigger: '.skills', start: 'top 80%' },
    opacity: 0, y: 20, duration: 0.6, ease: 'power3.out'
  });
  gsap.from('.skills__headline', {
    scrollTrigger: { trigger: '.skills', start: 'top 75%' },
    opacity: 0, y: 40, duration: 0.8, ease: 'power3.out', delay: 0.1
  });
  gsap.from('.skill-card', {
    scrollTrigger: { trigger: '.skills__grid', start: 'top 82%' },
    opacity: 0, y: 40, scale: 0.97, duration: 0.6, ease: 'power3.out', stagger: 0.08
  });
  gsap.from('.projetos__header', {
    scrollTrigger: { trigger: '.projetos', start: 'top 80%' },
    opacity: 0, y: 30, duration: 0.7, ease: 'power3.out'
  });
  gsap.from('.stack-card', {
    scrollTrigger: { trigger: '.stack-wrapper', start: 'top 90%' },
    opacity: 0, duration: 0.5, ease: 'power3.out', stagger: 0.1
  });
  gsap.from('.contato__tag', {
    scrollTrigger: { trigger: '.contato', start: 'top 80%' },
    opacity: 0, y: 20, duration: 0.6, ease: 'power3.out'
  });
  gsap.from('.contato__headline', {
    scrollTrigger: { trigger: '.contato', start: 'top 78%' },
    opacity: 0, y: 50, duration: 0.9, ease: 'power3.out', delay: 0.1
  });
  gsap.from('.contato__sub', {
    scrollTrigger: { trigger: '.contato', start: 'top 75%' },
    opacity: 0, y: 30, duration: 0.7, ease: 'power3.out', delay: 0.25
  });
  gsap.from('.contato__cta-wrap', {
    scrollTrigger: { trigger: '.contato', start: 'top 72%' },
    opacity: 0, y: 20, duration: 0.6, ease: 'power3.out', delay: 0.35
  });
  gsap.from('.contato__link', {
    scrollTrigger: { trigger: '.contato__links', start: 'top 85%' },
    opacity: 0, x: -30, duration: 0.6, ease: 'power3.out', stagger: 0.1
  });
  gsap.from('.contato__bg-word', {
    scrollTrigger: { trigger: '.contato', start: 'top bottom', end: 'bottom top', scrub: 1.5 },
    x: 100, ease: 'none'
  });
}

/* =============================================
   MARQUEE
============================================= */

function startMarquee() {
  var track = document.getElementById('marqueeTrack');
  if (!track) return;

  if (typeof gsap !== 'undefined') {
    var half = track.scrollWidth / 2;
    gsap.to(track, {
      x: -half,
      duration: 18,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(function (v) {
          return parseFloat(v) % half;
        })
      }
    });
  } else {
    track.style.animation = 'marqueeScroll 18s linear infinite';
  }
}

/* =============================================
   SOBRE — reveal sem GSAP
============================================= */

document.querySelectorAll(
  '.sobre__tag, .sobre__headline, .sobre__divider, .sobre__bottom'
).forEach(function (el) {
  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.15 }).observe(el);
});

/* =============================================
   PROJETOS — STACKING SCROLL
============================================= */

var cards  = document.querySelectorAll('.stack-card');
var total  = cards.length;
var bar    = document.getElementById('progressBar');
var dots   = [];

for (var pi = 0; pi < total; pi++) {
  var pd = document.createElement('div');
  pd.className = 'progress-dot' + (pi === 0 ? ' active' : '');
  bar.appendChild(pd);
  dots.push(pd);
}

function onStackScroll() {
  if (!cards.length) return;

  var winH      = window.innerHeight;
  var firstRect = cards[0].getBoundingClientRect();
  var lastRect  = cards[total - 1].getBoundingClientRect();
  var inSection = firstRect.top <= 0 && lastRect.bottom > 0;

  bar.classList.toggle('visible', inSection);

  cards.forEach(function(card, idx) {
    var rect     = card.getBoundingClientRect();
    var buried   = Math.max(0, -rect.top);
    var progress = Math.min(buried / winH, 1);

    if (idx < total - 1) {
      var scale  = 1 - progress * 0.07;
      var bright = 1 - progress * 0.55;
      card.style.transform = 'scale(' + scale + ')';
      card.style.filter    = 'brightness(' + bright + ')';
    }

    if (rect.top <= 1 && rect.bottom > winH * 0.5) {
      dots.forEach(function(dot, di) {
        dot.classList.toggle('active', di === idx);
      });
    }
  });
}

window.addEventListener('scroll', onStackScroll, { passive: true });
onStackScroll();

/* =============================================
   RELÓGIO no footer
============================================= */

var footerTime = document.getElementById('footerTime');

function updateTime() {
  if (!footerTime) return;
  footerTime.textContent = new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    timeZone: 'America/Sao_Paulo'
  }) + ' BRT';
}

updateTime();
setInterval(updateTime, 1000);