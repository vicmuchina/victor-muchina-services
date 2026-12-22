/* Victor Muchina — portfolio interactions.
   Everything here is progressive enhancement: the page works without JS. */
(function () {
  'use strict';

  var doc = document;
  var header = doc.querySelector('.site-header');
  var toggle = doc.querySelector('.nav-toggle');
  var nav = doc.getElementById('site-nav');

  /* Mobile navigation ---------------------------------------------------- */
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target && event.target.closest && event.target.closest('a')) {
        setMenu(false);
      }
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    doc.addEventListener('click', function (event) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (event.target && event.target.closest && event.target.closest('a')) {
        setMenu(false);
        return;
      }
      if (header && !header.contains(event.target)) setMenu(false);
    });

    var desktop = window.matchMedia('(min-width: 901px)');
    var onBreakpoint = function (event) {
      if (event.matches) setMenu(false);
    };
    if (desktop.addEventListener) {
      desktop.addEventListener('change', onBreakpoint);
    } else if (desktop.addListener) {
      desktop.addListener(onBreakpoint);
    }
  }

  /* Header border once the page moves ------------------------------------ */
  if (header) {
    var ticking = false;
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });
    updateHeader();
  }

  /* Copy email address --------------------------------------------------- */
  var copyButtons = doc.querySelectorAll('[data-copy]');
  var copyStatus = doc.getElementById('copy-status');

  function legacyCopy(text) {
    var area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    area.style.opacity = '0';
    doc.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = doc.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    doc.body.removeChild(area);
    return ok;
  }

  function announceCopy(message) {
    if (copyStatus) copyStatus.textContent = message;
  }

  Array.prototype.forEach.call(copyButtons, function (button) {
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy') || '';
      var finish = function (ok) {
        var original = button.textContent;
        button.textContent = ok ? 'Copied' : 'Copy failed';
        button.classList.toggle('is-copied', ok);
        announceCopy(ok
          ? 'Email address copied to clipboard.'
          : 'Could not copy automatically. The address is ' + text + '.');
        window.setTimeout(function () {
          button.textContent = original;
          button.classList.remove('is-copied');
        }, 2200);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () {
          finish(true);
        }, function () {
          finish(legacyCopy(text));
        });
      } else {
        finish(legacyCopy(text));
      }
    });
  });

})();
