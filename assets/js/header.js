
const nav = document.getElementById("nav");




window.addEventListener("scroll", function(){
   var da = document.querySelectorAll(".da1");
      var de = document.querySelectorAll(".da2");
      var preto = document.querySelector(".preto");
        var branco =document.querySelector(".branco");

    if(this.window.scrollY>30){

        nav.classList.add("ativo");
        preto.style.display="block";
        branco.style.display="none";
      
        da.forEach(function(e){
          e.style.opacity=0;
          e.style.visibility="hidden";
          e.style.position="absolute";
        })
        de.forEach(function(i){
          i.style.opacity=1;
        })

        
         
    }else{
        // header.classList.remove("ativo");
          nav.classList.remove("ativo");
         preto.style.display="none";
        branco.style.display="block";
          
          da.forEach(function(e){
          e.style.opacity=1;
            e.style.visibility="visible";
          e.style.position="relative";
        })
        de.forEach(function(i){
          i.style.opacity=0;
          
        })   
         
    }
})




// preload

document.addEventListener('DOMContentLoaded', function() {
  var preloader = document.getElementById('preloader');
  var boxWrap = document.getElementById('box-wrap');

  setTimeout(function() {

    boxWrap.classList.add('hide');

    setTimeout(function() {

      preloader.classList.add('open');

    }, 300);

  }, 1600);
});






// barra de progresso

 const bars = document.querySelectorAll('.bar');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      bars.forEach((bar) => {
        bar.style.width = bar.dataset.width + '%';
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.4 });

observer.observe(document.querySelector('.skill-row'));


// PARTICULAS
  var canvas = document.getElementById('particles');
var ctx = canvas.getContext('2d');
var dots = [];
var numberOfDots = 60;
var hero = document.querySelector('.hero');
var heroImg = document.querySelector('.hero-img');

function setCanvasSize() {
  canvas.width = hero.offsetWidth;
  canvas.height = hero.offsetHeight;
}

function createDot() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 3 + 1,
    speedX: (Math.random() - 0.5) * 0.6,
    speedY: (Math.random() - 0.5) * 0.6,
    opacity: Math.random() * 0.5 + 0.2
  };
}

function createAllDots() {
  var i = 0;
  while (i < numberOfDots) {
    dots.push(createDot());
    i++;
  }
}

function drawDot(dot) {
  ctx.beginPath();
  ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, ' + dot.opacity + ')';
  ctx.fill();
}

function moveDot(dot) {
  dot.x = dot.x + dot.speedX;
  dot.y = dot.y + dot.speedY;

  if (dot.x < 0 || dot.x > canvas.width) {
    dot.speedX = dot.speedX * -1;
  }

  if (dot.y < 0 || dot.y > canvas.height) {
    dot.speedY = dot.speedY * -1;
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  dots.forEach(function(dot) {
    drawDot(dot);
    moveDot(dot);
  });

  requestAnimationFrame(animate);
}


// hero
var mar = document.querySelector(".hero-img-wrap");

mar.addEventListener('mousemove', function(e) {
  var rect = mar.getBoundingClientRect();
  var centerX = rect.width / 2;
  var centerY = rect.height / 2;
  var mouseX = e.clientX - rect.left;
  var mouseY = e.clientY - rect.top;
  var rotateY = ((mouseX - centerX) / centerX) * 12;
  var rotateX = ((mouseY - centerY) / centerY) * 12;

  heroImg.style.transform = 'rotateX(' + (-rotateX) + 'deg) rotateY(' + rotateY + 'deg)';
});

mar.addEventListener('mouseleave', function() {
  heroImg.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
  heroImg.style.transform = 'rotateX(0deg) rotateY(0deg)';
});

mar.addEventListener('mouseenter', function() {
  heroImg.style.transition = 'transform 0.1s ease-out';
});

window.addEventListener('resize', function() {
  setCanvasSize();
});

setCanvasSize();
createAllDots();
animate();




// carocell


        var section = document.getElementById('section');
var track = document.getElementById('track');
var cards = Array.from(track.querySelectorAll('.testimonial-card'));
var total = cards.length;
var current = 0;
var isAnimating = false;
var gap = 24;

function getVisible() {
  var width = window.innerWidth;
  if (width <= 600) {
    return 1;
  }
  if (width <= 900) {
    return 2;
  }
  return 3;
}

function getCardWidth() {
  var visible = getVisible();
  return (section.offsetWidth - (gap * (visible - 1))) / visible;
}

function getStepWidth() {
  return getCardWidth() + gap;
}

function setup() {
  var cardWidth = getCardWidth();

  cards.forEach(function(card) {
    card.style.minWidth = cardWidth + 'px';
    card.style.maxWidth = cardWidth + 'px';
    card.style.marginRight = gap + 'px';
  });

  cards.forEach(function(card) {
    var clone = card.cloneNode(true);
    track.appendChild(clone);
  });

  var allCards = track.querySelectorAll('.testimonial-card');
  var trackWidth = 0;
  allCards.forEach(function() {
    trackWidth = trackWidth + getCardWidth() + gap;
  });
  track.style.width = trackWidth + 'px';
}

function slideNext() {
  if (isAnimating) {
    return;
  }

  isAnimating = true;

  var next = current + 1;
  var stepWidth = getStepWidth();

  track.style.transition = 'transform 0.6s cubic-bezier(0.76, 0, 0.24, 1)';
  track.style.transform = 'translateX(-' + (next * stepWidth) + 'px)';

  setTimeout(function() {
    if (next >= total) {
      track.style.transition = 'none';
      track.style.transform = 'translateX(0px)';
      current = 0;
    } else {
      current = next;
    }
    isAnimating = false;
  }, 650);
}

function recalculate() {
  current = 0;
  var cardWidth = getCardWidth();
  var allCards = track.querySelectorAll('.testimonial-card');
  var trackWidth = 0;

  allCards.forEach(function(card) {
    card.style.minWidth = cardWidth + 'px';
    card.style.maxWidth = cardWidth + 'px';
    card.style.marginRight = gap + 'px';
    trackWidth = trackWidth + cardWidth + gap;
  });

  track.style.width = trackWidth + 'px';
  track.style.transition = 'none';
  track.style.transform = 'translateX(0px)';
}

window.addEventListener('resize', function() {
  recalculate();
});

setup();

setInterval(function() {
  slideNext();
}, 4000);


// menu humbuerger
  var navmobilie = document.getElementById("mom");
var menu = document.querySelector(".menu").addEventListener("click", function(){
  navmobilie.classList.toggle("acto");
  
})





// CONTACT

const form = document.getElementById("formulario");

form.addEventListener("submit", function(e){
e.preventDefault();

    var nome = document.getElementById("nome").value.trim();
    var email = document.getElementById("email").value.trim();
    var number = document.getElementById("number").value.trim();
     var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();
    var sucess=document.getElementById("sucess");
    
    if(nome !=="" && email !=="" && number !=="" && subject !=="" && message !=="" ){

        sucess.classList.add("ar");
       
         form.reset();
    }else{
        alert("Error");
    }

})









// EFEITO RIPPLE
var buttonsa = document.querySelectorAll('.bean');

buttonsa.forEach(function(btn) {
  var ripple = null;

  btn.addEventListener('mousemove', function(e) {
    var rect = btn.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;

    if (!ripple) {
      ripple = document.createElement('span');
      ripple.classList.add('ripple');
      btn.appendChild(ripple);

      setTimeout(function() {
        ripple.classList.add('grow');
      }, 10);
    }

    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
  });

  btn.addEventListener('mouseleave', function(e) {
    if (!ripple) {
      return;
    }

    var rect = btn.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;

    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';

    ripple.classList.remove('grow');
    ripple.classList.add('shrink');

    var oldRipple = ripple;
    ripple = null;

    setTimeout(function() {
      if (oldRipple.parentNode) {
        oldRipple.remove();
      }
    }, 400);
  });
});



// port
(function () {
  'use strict';

  var root = document.querySelector('[data-pf="root"]');
  if (!root) return;

  var grid  = root.querySelector('[data-pf="grid"]');
  var btns  = Array.from(root.querySelectorAll('[data-pf="btn"]'));
  var cards = Array.from(grid.querySelectorAll('[data-pf="card"]'));

  function applyFilter(cat) {
    btns.forEach(function (b) {
      if (b.getAttribute('data-pf-filter') === cat) {
        b.setAttribute('data-pf-active', '');
      } else {
        b.removeAttribute('data-pf-active');
      }
    });

    var visible = cards.filter(function (c) {
      return cat === 'all' || c.getAttribute('data-pf-cats').split(' ').indexOf(cat) !== -1;
    });
    var hidden = cards.filter(function (c) { return visible.indexOf(c) === -1; });

    /* 1. FIRST */
    var firstPos = new Map();
    visible.forEach(function (c) {
      firstPos.set(c, c.getBoundingClientRect());
    });

    /* 2. Reordena no DOM */
    visible.forEach(function (c) {
      c.style.opacity = '1';
      c.style.pointerEvents = '';
      grid.appendChild(c);
    });
    hidden.forEach(function (c) {
      c.style.opacity = '0';
      c.style.pointerEvents = 'none';
      grid.appendChild(c);
    });

    /* 3. LAST + FLIP */
    visible.forEach(function (c) {
      var first = firstPos.get(c);
      var last  = c.getBoundingClientRect();
      var dx = first.left - last.left;
      var dy = first.top  - last.top;

      if (dx !== 0 || dy !== 0) {
        c.style.transition = 'none';
        c.style.transform  = 'translate(' + dx + 'px, ' + dy + 'px)';
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            c.style.transition = 'transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.35s ease';
            c.style.transform  = '';
          });
        });
      } else {
        c.style.transition = '';
        c.style.transform  = '';
      }
    });

    /* 4. Fade nos ocultos */
    hidden.forEach(function (c) {
      c.style.transition = 'opacity 0.25s ease';
    });
  }

  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      applyFilter(b.getAttribute('data-pf-filter'));
    });
  });

}());









// counter

(() => {
  const section = document.querySelector("#counterSection");
  const counters = document.querySelectorAll(".fx-number");

  let hasStarted = false;
  const duration = 3000;

  const animate = (el, end) => {
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      el.textContent = Math.floor(progress * end);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = end;
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];

    if (entry.isIntersecting && !hasStarted) {
      hasStarted = true;

      counters.forEach(el => {
        const target = Number(el.dataset.fxTarget);
        animate(el, target);
      });

      observer.disconnect();
    }
  }, {
    threshold: 0.5
  });

  observer.observe(section);
})();


// botao do drop

const drop = document.querySelectorAll(".dropp-mobile");
const bot = document.querySelectorAll(".s");

bot.forEach(function(bet, index){

  bet.addEventListener("click", 
    function(){

    drop.forEach(function(drip){
      drip.classList.remove("luz");
    });
     drop[index].classList.add("luz");
  })
 
})