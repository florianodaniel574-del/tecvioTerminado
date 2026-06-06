// EFEITO RIPPLE
var buttonsb = document.querySelectorAll('.yes');

buttonsb.forEach(function(btn) {
  var rippleyes = null;

  btn.addEventListener('mousemove', function(e) {
    var rect = btn.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;

    if (!rippleyes) {
      rippleyes = document.createElement('span');
      rippleyes.classList.add('rippleyes');
      btn.appendChild(rippleyes);

      setTimeout(function() {
        rippleyes.classList.add('growyes');
      }, 10);
    }

    rippleyes.style.left = x + 'px';
    rippleyes.style.top = y + 'px';
  });

  btn.addEventListener('mouseleave', function(e) {
    if (!rippleyes) {
      return;
    }

    var rect = btn.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;

    rippleyes.style.left = x + 'px';
    rippleyes.style.top = y + 'px';

    rippleyes.classList.remove('growyes');
    rippleyes.classList.add('shrinkyes');

    var oldRipple = rippleyes;
    rippleyes = null;

    setTimeout(function() {
      if (oldRipple.parentNode) {
        oldRipple.remove();
      }
    }, 400);
  });
});


// ripple 1
// EFEITO RIPPLE
var buttonsc = document.querySelectorAll('.yes1');

buttonsc.forEach(function(btn) {
  var rippleyes1 = null;

  btn.addEventListener('mousemove', function(e) {
    var rect = btn.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;

    if (!rippleyes1) {
      rippleyes1 = document.createElement('span');
      rippleyes1.classList.add('rippleyes1');
      btn.appendChild(rippleyes1);

      setTimeout(function() {
        rippleyes1.classList.add('growyes1');
      }, 10);
    }

    rippleyes1.style.left = x + 'px';
    rippleyes1.style.top = y + 'px';
  });

  btn.addEventListener('mouseleave', function(e) {
    if (!rippleyes1) {
      return;
    }

    var rect = btn.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;

    rippleyes1.style.left = x + 'px';
    rippleyes1.style.top = y + 'px';

    rippleyes1.classList.remove('growyes1');
    rippleyes1.classList.add('shrinkyes1');

    var oldRipple = rippleyes1;
    rippleyes1 = null;

    setTimeout(function() {
      if (oldRipple.parentNode) {
        oldRipple.remove();
      }
    }, 400);
  });
});









