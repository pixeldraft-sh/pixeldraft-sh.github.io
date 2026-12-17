/* Pixel Draft — homepage behaviour */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Team data — photos live in assets/img/team/ ---------- */
  var TEAM = [
    { name: 'Siddhi',   role: 'Founder',           team: 'Leadership',  yrs: '3 yrs', loves: 'Turning a founder’s rough sketch into a product people love to use.', bg: '#E3F4E6', img: 'siddhi.jpg',   pos: '50% 20%' },
    { name: 'Harshit',  role: 'Founder',           team: 'Leadership',  yrs: '3 yrs', loves: 'Shipping fast, clean builds that launch exactly when promised.',            bg: '#E7EEFF', img: 'harshit.jpg',  pos: '45% 30%' },
    { name: 'Claude',   role: 'AI Teammate',       team: 'AI',          yrs: '24/7',  loves: 'Code, copy and ideas — at any hour, without a coffee break.',               bg: '#FFFFFF', img: 'claude.jpg',   pos: '50% 50%' },
    { name: 'ChatGPT',  role: 'AI Teammate',       team: 'AI',          yrs: '24/7',  loves: 'Quick research, first drafts and prompts that actually solve problems.',     bg: '#FFFFFF', img: 'chatgpt.jpg',  pos: '50% 62%' },
    { name: 'Piyush',   role: 'Full Stack Dev',    team: 'Engineering', yrs: '2 yrs', loves: 'APIs and dashboards that turn messy data into decisions.',                  bg: '#FFFFFF', img: 'piyush.jpg',   pos: '50% 22%' },
    { name: 'Siddhant', role: 'IoT & Backend',     team: 'Engineering · Research', yrs: '2 yrs', loves: 'Connected hardware, solid backends — and market research that tells us what to build.', bg: '#FFFFFF', img: 'siddhant.jpg', pos: '50% 40%' }
  ];
  var track = document.getElementById('btrack');
  if (track) {
    track.innerHTML = TEAM.map(function (p, i) {
      var id = String(i + 1).padStart(3, '0');
      return '' +
        '<div class="badge">' +
          '<span class="badge__pin" aria-hidden="true"></span><span class="badge__cord" aria-hidden="true"></span>' +
          '<button type="button" class="badge__btn swing" aria-label="Flip ' + p.name + '’s badge">' +
            '<span class="flip">' +
              '<span class="face">' +
                '<span class="face__top"><span>PIXELDRAFT</span><i></i><span>#' + id + '</span></span>' +
                (p.img
                  ? '<span class="face__img" style="background:' + p.bg + '"><img src="assets/img/team/' + p.img + '" alt="' + p.name + '" loading="lazy" draggable="false" style="object-position:' + p.pos + ';' + (p.zoom || '') + '" /></span>'
                  : '<span class="face__img ph" style="--ph-bg:' + p.bg + '" data-label="Photo"></span>') +
                '<span class="face__name">' + p.name + '</span>' +
                '<span class="face__role"><span>' + p.role + '</span><i></i></span>' +
              '</span>' +
              '<span class="face face--back">' +
                '<span><span class="face__name">' + p.name + '</span><br><small>' + p.role + '</small></span>' +
                '<span><small>Loves building</small><p>' + p.loves + '</p></span>' +
                '<span class="stat"><b>' + p.yrs + '</b><span>' + p.team + ' · at Pixel Draft</span></span>' +
                '<span class="site">@pixeldraft.sh</span>' +
              '</span>' +
            '</span>' +
          '</button>' +
        '</div>';
    }).join('');
    // tap to flip on touch
    track.addEventListener('click', function (e) {
      var b = e.target.closest('.badge');
      if (b) b.classList.toggle('is-flipped');
    });
  }

  /* ---------- Duplicate marquee tracks for a seamless loop ---------- */
  document.querySelectorAll('[data-clone]').forEach(function (el) {
    el.innerHTML += el.innerHTML.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ');
  });

  /* ---------- Mobile nav ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('mainNav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- Scroll reveal ---------- */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('on'); });
  }

  /* ---------- Count-up ---------- */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = +el.getAttribute('data-count');
    var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
    if (reduce || !('IntersectionObserver' in window)) { el.textContent = fmt(target); return; }
    el.textContent = '0';
    var o = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      o.disconnect();
      var t0 = performance.now(), dur = 1600;
      (function step(t) {
        var p = Math.min((t - t0) / dur, 1);
        el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: 0.5 });
    o.observe(el);
  });

  /* ---------- Drag-to-scroll helper ---------- */
  function dragScroll(el) {
    var down = false, sx = 0, sl = 0, moved = false;
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      if (el.scrollWidth <= el.clientWidth) return;
      down = true; moved = false; sx = e.clientX; sl = el.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 4) { moved = true; el.classList.add('drag'); }
      el.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      el.classList.remove('drag');
      if (el.snapAfterDrag) el.snapAfterDrag();
    });
    el.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
  }

  /* ---------- Work coverflow ---------- */
  var cfr = document.getElementById('cfr');
  if (cfr) {
    // shuffle the cards on every load so the order feels fresh
    var kids = Array.prototype.slice.call(cfr.children);
    for (var s = kids.length - 1; s > 0; s--) {
      var j = Math.floor(Math.random() * (s + 1));
      cfr.appendChild(kids[j]); kids.splice(j, 1);
    }
    var cards = Array.prototype.slice.call(cfr.querySelectorAll('.cf'));
    var cap = document.getElementById('cfCap');
    var active = -1;

    var centerOf = function (c) { return c.offsetLeft + c.offsetWidth / 2 - cfr.clientWidth / 2; };
    var goTo = function (i, smooth) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      cfr.scrollTo({ left: centerOf(cards[i]), behavior: smooth === false || reduce ? 'auto' : 'smooth' });
    };
    var nearest = function () {
      var best = 0, bd = Infinity;
      cards.forEach(function (c, i) {
        var d = Math.abs(centerOf(c) - cfr.scrollLeft);
        if (d < bd) { bd = d; best = i; }
      });
      return best;
    };
    var setActive = function (i) {
      if (i === active) return;
      active = i;
      cards.forEach(function (c, j) { c.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      var c = cards[i];
      cap.innerHTML = '<b>' + c.getAttribute('data-name') + '</b> <span>— ' + c.getAttribute('data-desc') + '</span>';
      var visit = document.getElementById('cfVisit');
      if (visit) {
        var url = c.getAttribute('data-url');
        visit.href = url || 'work.html';
        visit.style.display = url ? '' : 'none';
      }
    };

    var raf;
    cfr.addEventListener('scroll', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { setActive(nearest()); });
    }, { passive: true });
    cards.forEach(function (c, i) { c.addEventListener('click', function () { goTo(i); }); });
    document.querySelector('.cfa--prev').addEventListener('click', function () { goTo(active - 1); });
    document.querySelector('.cfa--next').addEventListener('click', function () { goTo(active + 1); });
    cfr.snapAfterDrag = function () { goTo(nearest()); };
    dragScroll(cfr);

    // start on the second card so there's something on both sides
    window.addEventListener('load', function () { goTo(1, false); setActive(1); });
    setActive(0);
  }

  var bs = document.getElementById('bscroll');
  if (bs) dragScroll(bs);

  var vg = document.querySelector('.vg');
  if (vg) dragScroll(vg);

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq__q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var open = !item.classList.contains('open');
      document.querySelectorAll('.faq.open').forEach(function (f) {
        f.classList.remove('open');
        f.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
      });
      if (open) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------- Slot picker ---------- */
  document.querySelectorAll('.slot').forEach(function (s) {
    s.addEventListener('click', function () {
      document.querySelectorAll('.slot.is-sel').forEach(function (x) { x.classList.remove('is-sel'); });
      s.classList.add('is-sel');
    });
  });

  /* ---------- Custom cursor ---------- */
  var cur = document.querySelector('.cursor');
  if (cur && window.matchMedia('(hover: hover)').matches && !reduce) {
    var x = 0, y = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY; cur.classList.add('is-on');
      cur.classList.toggle('is-big', !!e.target.closest('a, button'));
    });
    document.addEventListener('mouseleave', function () { cur.classList.remove('is-on'); });
    (function loop() {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Video cards: play on view, tap for sound ---------- */
  document.querySelectorAll('.vcard').forEach(function (card) {
    var v = card.querySelector('video');
    if (!v) return;
    var btn = card.querySelector('.vcard__snd');
    var lab = card.querySelector('.vcard__sndl');

    var setLabel = function () {
      card.classList.toggle('is-loud', !v.muted);
      if (lab) lab.textContent = v.muted ? 'Tap for sound' : 'Tap to mute';
    };

    var toggle = function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (v.muted) {
        // only one card plays with sound at a time
        document.querySelectorAll('.vcard video').forEach(function (o) {
          if (o !== v && !o.muted) {
            o.muted = true;
            var c = o.closest('.vcard');
            if (c) {
              c.classList.remove('is-loud');
              var l = c.querySelector('.vcard__sndl');
              if (l) l.textContent = 'Tap for sound';
            }
          }
        });
        v.muted = false;
        v.play();
      } else {
        v.muted = true;
      }
      setLabel();
    };

    if (btn) btn.addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    v.addEventListener('volumechange', setLabel);
    setLabel();

    // play / pause button
    var pbtn = card.querySelector('.vcard__play');
    var mark = function () { card.classList.toggle('is-playing', !v.paused); };
    if (pbtn) {
      pbtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (v.paused) {
          card.dataset.held = '';
          v.play().catch(function () {});
        } else {
          card.dataset.held = '1';
          v.pause();
        }
        mark();
        pbtn.setAttribute('aria-label', v.paused ? 'Pause video' : 'Play video');
      });
    }
    v.addEventListener('play', function () { card.dataset.held = ''; mark(); });
    v.addEventListener('pause', mark);
    mark();

    // autoplay muted while the card is on screen
    if ('IntersectionObserver' in window && !reduce) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          if (e.isIntersecting) { if (card.dataset.held !== '1') v.play().catch(function () {}); }
          else { v.pause(); if (!v.muted) { v.muted = true; setLabel(); } }
        });
      }, { threshold: 0.4 }).observe(v);
    }
  });

  /* ---------- Studio intro video: autoplay silently ---------- */
  var studio = document.getElementById('studioVideo');
  if (studio) {
    var sv = studio.querySelector('video');
    if (sv) {
      var startStudio = function () { sv.play().catch(function () {}); };
      if (sv.readyState >= 2) startStudio();
      else sv.addEventListener('loadeddata', startStudio, { once: true });
      window.addEventListener('load', startStudio);
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) startStudio();
      });
    }
  }

  /* ---------- Year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Reels: only load the embeds that are actually on screen.
     The marquee clones the track, so loading every iframe at once (12 of
     them) wedges Instagram's rate limit and the cards stay empty. ---------- */
  var reels = document.querySelectorAll('.reel');
  var loadReel = function (card) {
    var fr = card.querySelector('iframe');
    if (!fr || fr.getAttribute('src')) return;
    fr.setAttribute('src', fr.getAttribute('data-src'));
  };
  reels.forEach(function (card) {
    var fr = card.querySelector('iframe');
    if (!fr) return;
    fr.addEventListener('load', function () { card.classList.add('is-live'); });
  });
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) loadReel(e.target); });
    }, { rootMargin: '200px' });
    reels.forEach(function (card) { ro.observe(card); });
  } else {
    reels.forEach(loadReel);
  }
})();
