(function(){
  // ---- Theme ----
  var root = document.documentElement;
  var saved = localStorage.getItem('naynay-theme');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var initial = saved || (prefersDark ? 'dark' : 'light');
  if(initial === 'dark') root.setAttribute('data-theme','dark');

  function updateToggleIcon(){
    var isDark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.theme-toggle').forEach(function(btn){
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }
  updateToggleIcon();

  document.addEventListener('click', function(e){
    var btn = e.target.closest('.theme-toggle');
    if(!btn) return;
    var isDark = root.getAttribute('data-theme') === 'dark';
    if(isDark){ root.removeAttribute('data-theme'); localStorage.setItem('naynay-theme','light'); }
    else { root.setAttribute('data-theme','dark'); localStorage.setItem('naynay-theme','dark'); }
    updateToggleIcon();
  });

  // ---- Mobile nav ----
  document.addEventListener('click', function(e){
    var burger = e.target.closest('.nav-burger');
    if(burger){
      document.querySelector('.nav-links').classList.toggle('mobile-open');
      return;
    }
    var link = e.target.closest('.nav-links a');
    if(link){ document.querySelector('.nav-links').classList.remove('mobile-open'); }
  });

  // ---- Pricing audience toggle (Owners / Barns / Pros) ----
  document.addEventListener('click', function(e){
    var btn = e.target.closest('.toggle-opt');
    if(!btn) return;
    var group = btn.closest('.pricing-toggle');
    if(group){
      group.querySelectorAll('.toggle-opt').forEach(function(b){ b.classList.toggle('active', b === btn); });
    }

    var audience = btn.getAttribute('data-audience');
    if(audience){
      document.querySelectorAll('[data-audience-panel]').forEach(function(panel){
        panel.hidden = panel.getAttribute('data-audience-panel') !== audience;
      });
    }
  });

  // ---- Features audience toggle (Owners / Barns / Pros) ----
  document.addEventListener('click', function(e){
    var btn = e.target.closest('[data-feature-audience]');
    if(!btn) return;
    var aud = btn.getAttribute('data-feature-audience');
    btn.parentNode.querySelectorAll('[data-feature-audience]').forEach(function(b){
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
    });
    document.querySelectorAll('[data-feature-panel]').forEach(function(panel){
      panel.hidden = panel.getAttribute('data-feature-panel') !== aud;
    });
  });

  // ---- Screenshot carousel ----
  var modal = document.getElementById('shot-modal');
  if(modal){
    var track = modal.querySelector('.carousel-track');
    var slides = Array.prototype.slice.call(modal.querySelectorAll('[data-shot-slide]'));
    var dots = Array.prototype.slice.call(modal.querySelectorAll('[data-shot-dot]'));
    var lastTrigger = null;

    function current(){
      var w = track.clientWidth || 1;
      return Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / w)));
    }
    function go(i, smooth){
      i = (i + slides.length) % slides.length;
      track.scrollTo({ left: i * track.clientWidth, behavior: (smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'smooth' : 'auto' });
      mark(i);
    }
    function mark(i){
      dots.forEach(function(d, k){ d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      slides.forEach(function(s, k){
        s.querySelectorAll('img').forEach(function(img){ if(Math.abs(k - i) <= 1) img.loading = 'eager'; });
      });
    }
    function open(name){
      var i = slides.findIndex(function(s){ return s.getAttribute('data-shot-slide') === name; });
      if(typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
      document.documentElement.classList.add('modal-open');
      requestAnimationFrame(function(){ go(i < 0 ? 0 : i, false); track.focus({ preventScroll: true }); });
    }
    function close(){
      if(typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
    }

    document.addEventListener('click', function(e){
      var t = e.target.closest('[data-shot]');
      if(t){ lastTrigger = t; open(t.getAttribute('data-shot')); }
    });
    modal.addEventListener('close', function(){
      document.documentElement.classList.remove('modal-open');
      if(lastTrigger) lastTrigger.focus({ preventScroll: true });
    });
    modal.addEventListener('click', function(e){
      if(e.target === modal || e.target.closest('.shot-close')) close();
      else if(e.target.closest('.carousel-nav.prev')) go(current() - 1, true);
      else if(e.target.closest('.carousel-nav.next')) go(current() + 1, true);
      else {
        var d = e.target.closest('[data-shot-dot]');
        if(d) go(dots.indexOf(d), true);
      }
    });
    modal.addEventListener('keydown', function(e){
      if(e.key === 'ArrowLeft'){ e.preventDefault(); go(current() - 1, true); }
      if(e.key === 'ArrowRight'){ e.preventDefault(); go(current() + 1, true); }
    });
    var scrollTimer;
    track.addEventListener('scroll', function(){
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function(){ mark(current()); }, 80);
    });
  }

  // ---- FAQ accordion ----
  document.addEventListener('click', function(e){
    var q = e.target.closest('.faq-q');
    if(!q) return;
    var item = q.closest('.faq-item');
    item.classList.toggle('open');
  });
})();
