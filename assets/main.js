/* Korea Café Edit — site behaviour
   Vanilla JS, no dependencies.

   SITE_ARTICLES is the single source for search, topic counts, the
   "Latest guides" list and the auto-filled "Related" grid at the foot of
   every article. To publish a new guide: add its HTML file under
   articles/ and add one entry here. Older articles pick it up
   automatically — no need to edit their related sections. */

(function () {
  'use strict';

  var SITE_ARTICLES = [
    {
      slug: 'korean-cafe-culture-guide.html',
      category: 'culture',
      categoryLabel: 'Café Culture',
      kicker: 'Café culture',
      title: 'Korean Café Culture Explained: Ordering, “1 Drink Per Person,” Study Spots & Etiquette',
      shortTitle: 'Korean café culture, explained',
      excerpt: 'How to order at a counter or kiosk, what the “one drink per person” rule really means, why the iced americano is everywhere, when you get a mug or a disposable cup, and how to study, sit and behave like a local.',
      image: 'images/cafe-window-cup.webp',
      imageAlt: 'A white coffee cup and saucer on a pale wooden café window bar beside a small vase of flowers',
      date: '2026-12-24T09:00:00+09:00',
      displayDate: '24 December 2026',
      readTime: '14 min read'
    },
    {
      slug: 'korean-desserts-bakery-guide.html',
      category: 'desserts',
      categoryLabel: 'Desserts & Bakery',
      kicker: 'Sweet staples',
      title: 'Guide to Korean Desserts & Bakery Staples: Bingsu, Salt Bread, Yakgwa, Croffle & Rice Cakes',
      shortTitle: 'Korean desserts & bakery staples',
      excerpt: 'What each Korean sweet actually tastes like, when it is in season, how it is eaten and whether it travels — bingsu, salt bread, yakgwa, croffle, rice cakes and the winter street snacks beyond them.',
      image: 'images/dessert-patbingsu-bowl.webp',
      imageAlt: 'A bowl of Korean patbingsu shaved ice topped with sweet red beans and rice cake in a dark ceramic bowl',
      date: '2026-12-24T15:00:00+09:00',
      displayDate: '24 December 2026',
      readTime: '14 min read'
    },
    {
      slug: 'korean-traditional-tea-guide.html',
      category: 'tea',
      categoryLabel: 'Tea & Tradition',
      kicker: 'The slow cup',
      title: 'Korean Traditional Tea Guide: Omija, Yuja, Ssanghwa, Nokcha & Hanok Teahouses',
      shortTitle: 'Korean traditional tea guide',
      excerpt: 'What each Korean traditional tea is and how it tastes — omija-cha, yuja-cha, ssanghwa-cha, daechu-cha, saenggang-cha, nokcha and the everyday grain teas — plus caffeine, hanok teahouses, pairings and how to order.',
      image: 'images/tea-yuja-bowl.webp',
      imageAlt: 'A white ceramic bowl of golden yuja tea, Korean citron tea, on a dark wooden tray',
      date: '2026-12-24T20:30:00+09:00',
      displayDate: '24 December 2026',
      readTime: '15 min read'
    },
    {
      slug: 'korean-coffee-guide.html',
      category: 'coffee',
      categoryLabel: 'Coffee',
      kicker: 'The daily cup',
      title: 'Korean Coffee Guide: Iced Americano, Specialty Roasters, Einspänner & Seoul’s Coffee Culture',
      shortTitle: 'Korean coffee guide',
      excerpt: 'Why iced americano is drunk all year, how grab-and-go chains, mainstream chains and specialty roasters compare, the signature drinks to try — Einspänner, cream latte, black sesame, mugwort, dalgona and sweet corn — plus five coffee neighbourhoods and how to order like a local.',
      image: 'images/coffee-iced-americano.webp',
      imageAlt: 'An iced americano with layered espresso in a glass, beside a small espresso sidecar, on a metal café tray',
      date: '2026-12-25T20:30:00+09:00',
      displayDate: '25 December 2026',
      readTime: '16 min read'
    },
    {
      slug: 'korean-cafe-neighborhoods-architecture-guide.html',
      category: 'culture',
      categoryLabel: 'Café Culture',
      kicker: 'Space & neighbourhoods',
      title: 'Korean Café Neighborhoods & Architecture Guide: Hanok Courtyards, Seongsu Factories, Rooftops & Waiting Culture',
      shortTitle: 'Korean café neighbourhoods & architecture',
      excerpt: 'How to read the rooms that define Korean café culture — hanok courtyards in Ikseon-dong, Bukchon and Seochon, converted factories in Seongsu and Mullae, minimal, gallery and rooftop cafés in Hannam and Yeonnam — plus waiting lists, time limits, seasonal terraces and photo etiquette.',
      image: 'images/arch-hanok-lawn.webp',
      imageAlt: 'A traditional Korean hanok building with a tiled roof and a courtyard of bean-bag seats and low tables in Seoul',
      date: '2026-12-26T20:30:00+09:00',
      displayDate: '26 December 2026',
      readTime: '18 min read'
    },
    {
      slug: 'korean-tteok-hangwa-rice-cakes-guide.html',
      category: 'desserts',
      categoryLabel: 'Desserts & Bakery',
      kicker: 'Rice cakes & hangwa',
      title: 'Korean Tteok & Hangwa Guide: Rice Cakes, Traditional Sweets, Modern Café Twists & Gift Boxes',
      shortTitle: 'Korean tteok & hangwa guide',
      excerpt: 'The four families of Korean rice cake — steamed sirutteok, pounded injeolmi, shaped songpyeon and pan-fried hwajeon — plus hangwa sweets (yugwa, yakgwa, gangjeong, dasik, jeonggwa), how Seoul cafés remade them, and how to buy, store, gift and travel home with them.',
      image: 'images/tteok-hangwa-box.webp',
      imageAlt: 'A wooden gift box of assorted Korean hangwa — puffed yugwa, gangjeong, pressed dasik and honey-glazed jeonggwa — on pink cloth',
      date: '2026-12-27T20:30:00+09:00',
      displayDate: '27 December 2026',
      readTime: '20 min read'
    },
    {
      slug: 'korean-matcha-green-tea-jeju-boseong-guide.html',
      category: 'tea',
      categoryLabel: 'Tea & Tradition',
      kicker: 'Leaf to bowl',
      title: 'Korean Green Tea & Matcha Guide: Jeju vs. Boseong, Harvest Grades, Dado Etiquette & Modern Tea Bars',
      shortTitle: 'Korean green tea & matcha guide',
      excerpt: 'How Jeju, Boseong and Hadong compare, what ujeon, sejak, jungjak and daejak mean, how Korean dado and darye etiquette works, how to brew leaf tea and whisk matcha, and where modern tea bars and matcha dessert cafés fit in.',
      image: 'images/matcha-boseong-field.webp',
      imageAlt: 'Terraced rows of green tea bushes curving over a hillside in Boseong, South Korea',
      date: '2026-12-28T20:30:00+09:00',
      displayDate: '28 December 2026',
      readTime: '20 min read'
    },
    {
      slug: 'korean-instant-coffee-dalgona-rtd-guide.html',
      category: 'coffee',
      categoryLabel: 'Coffee',
      kicker: 'Mix sticks & ice cups',
      title: 'Korean Instant Coffee, Dalgona & Convenience Store Pouches: How Mix Sticks, RTD Cups & Home Café Culture Work',
      shortTitle: 'Korean instant coffee, dalgona & pouch coffee guide',
      excerpt: 'What is actually inside a Korean coffee-mix stick, how dabang coffee and vending machines work, how to make dalgona coffee, how convenience-store pouch coffee and ice cups work, and how RTD cans, cold-brew concentrate, drip bags, caffeine and sugar fit in.',
      image: 'images/instant-dalgona-coffee.webp',
      imageAlt: 'A top-down view of a glass of dalgona coffee covered in a glossy caramel-coloured whipped coffee foam on a wicker table',
      date: '2026-12-29T20:30:00+09:00',
      displayDate: '29 December 2026',
      readTime: '20 min read'
    },
    {
      slug: 'korean-study-cafes-book-cafes-late-night-guide.html',
      category: 'culture',
      categoryLabel: 'Café Culture',
      kicker: 'Study, books & late nights',
      title: 'Korean Study Cafés, Book Cafés & Late-Night Work Spots: How Study Cafés (스터디카페), Reading Rooms, Comic Cafés & 24-Hour Spots Work',
      shortTitle: 'Korean study cafés, book cafés & late-night work spots',
      excerpt: 'How paid study cafés (스터디카페) and old reading rooms work, what hourly, day, time and four-week passes cost, the rules inside the room, café study (카공) and no-study zones, book cafés and public libraries, comic cafés (만화카페), and where to find a seat after midnight in Seoul.',
      image: 'images/study-carrel-lamps.webp',
      imageAlt: 'A row of individual study stations with wooden desks, black chairs, monitors and bankers’ lamps in a quiet study room',
      date: '2027-01-01T20:30:00+09:00',
      displayDate: '1 January 2027',
      readTime: '21 min read'
    },
    {
      slug: 'korean-street-pastries-market-snacks-guide.html',
      category: 'desserts',
      categoryLabel: 'Desserts & Bakery',
      kicker: 'Winter stalls & market pastries',
      title: 'Korean Street Pastries & Traditional Market Snacks: Bungeoppang, Hotteok, Hodu-gwaja, Kkwabaegi, Gyeran-ppang & How Winter Stalls Work',
      shortTitle: 'Korean street pastries & traditional market snacks',
      excerpt: 'What Korea’s winter street pastries are and how the stalls work — bungeoppang and its fillings, hotteok and Busan’s seed hotteok, Cheonan’s hodu-gwaja, market kkwabaegi and gyeran-ppang — plus 2025–26 prices, how bungeoppang differs from Japanese taiyaki, where to go and how to order.',
      image: 'images/street-bungeoppang-rack.webp',
      imageAlt: 'Pale golden bungeoppang, fish-shaped Korean pastries, cooling on a wire rack, one broken open to show the soft batter inside',
      date: '2027-01-02T20:40:00+09:00',
      displayDate: '2 January 2027',
      readTime: '22 min read'
    }
  ];

  var PAGES = [
    { title: 'About Korea Café Edit and our editorial policy', categoryLabel: 'About', url: 'about.html', excerpt: 'Who writes this, how we choose topics, what we will not do.' },
    { title: 'Contact the editors', categoryLabel: 'Contact', url: 'contact.html', excerpt: 'Corrections, questions, press and partnerships.' },
    { title: 'Privacy policy, cookies and advertising', categoryLabel: 'Legal', url: 'privacy.html', excerpt: 'How we handle data and advertising cookies.' }
  ];

  var root = document.body.getAttribute('data-root') || '';

  /* ---------- Seoul clock ---------- */
  var clocks = document.querySelectorAll('[data-clock]');
  function tickClock() {
    if (!clocks.length) return;
    var now = new Date();
    var time;
    try {
      time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
    } catch (e) {
      time = now.toTimeString().slice(0, 5);
    }
    clocks.forEach(function (el) {
      var isFooter = el.classList.contains('foot__clock');
      el.textContent = (isFooter ? 'Seoul ' : '') + time + ' KST';
    });
  }
  tickClock();
  setInterval(tickClock, 30000);

  /* ---------- Sticky header ---------- */
  var head = document.getElementById('siteHead');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Helpers ---------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function articleUrl(item) {
    return root + 'articles/' + item.slug;
  }

  function byNewest(a, b) {
    return new Date(b.date) - new Date(a.date);
  }

  /* ---------- Topic counts & guide counts ---------- */
  document.querySelectorAll('[data-topic-count]').forEach(function (el) {
    var cat = el.getAttribute('data-topic-count');
    var n = SITE_ARTICLES.filter(function (a) { return a.category === cat; }).length;
    el.textContent = n < 10 ? '0' + n : String(n);
  });
  document.querySelectorAll('[data-guide-count]').forEach(function (el) {
    var n = SITE_ARTICLES.length;
    var words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
    el.textContent = n < words.length ? words[n] : String(n);
  });

  /* ---------- "Latest guides" lists (data-latest-list) ---------- */
  document.querySelectorAll('[data-latest-list]').forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-limit') || '3', 10);
    var current = (window.location.pathname.split('/').pop() || '').toLowerCase();
    var items = SITE_ARTICLES.slice().sort(byNewest).filter(function (a) {
      return a.slug.toLowerCase() !== current;
    });
    if (!items.length) items = SITE_ARTICLES.slice().sort(byNewest);
    items = items.slice(0, limit);
    list.innerHTML = items.map(function (item, i) {
      var num = (i + 1) < 10 ? '0' + (i + 1) : String(i + 1);
      return '<li><span>' + num + '</span><a href="' + articleUrl(item) + '">' +
        escapeHtml(item.shortTitle || item.title) + '</a></li>';
    }).join('');
  });

  /* ---------- Auto-filled related grid (data-related-auto) ----------
     Same-category guides come first, then the newest remaining guides,
     never the article being read, up to data-limit (default 3). */
  document.querySelectorAll('[data-related-auto]').forEach(function (grid) {
    var limit = parseInt(grid.getAttribute('data-limit') || '3', 10);
    var current = (grid.getAttribute('data-current') || window.location.pathname.split('/').pop() || '').toLowerCase();
    var cat = (grid.getAttribute('data-category') || '').toLowerCase();

    var pool = SITE_ARTICLES.slice().filter(function (a) {
      return a.slug.toLowerCase() !== current;
    });
    var same = pool.filter(function (a) { return a.category === cat; }).sort(byNewest);
    var rest = pool.filter(function (a) { return a.category !== cat; }).sort(byNewest);
    var picked = same.concat(rest).slice(0, limit);

    if (!picked.length) {
      grid.innerHTML = '<p class="related__empty">New guides are on the way — browse every topic from the <a href="' + root + 'index.html#notes">index</a>.</p>';
      return;
    }
    grid.innerHTML = picked.map(function (item) {
      return '<article class="note-card">' +
        '<a href="' + articleUrl(item) + '">' +
          '<div class="note-card__media">' +
            '<img src="' + root + escapeHtml(item.image) + '" alt="' + escapeHtml(item.imageAlt) + '" width="1600" height="1067" loading="lazy">' +
            '<span class="note-card__tag">' + escapeHtml(item.categoryLabel) + '</span>' +
          '</div>' +
          '<div class="note-card__body">' +
            '<span class="meta">' + escapeHtml(item.displayDate) + ' · ' + escapeHtml(item.readTime) + '</span>' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
          '</div>' +
        '</a>' +
      '</article>';
    }).join('');
  });

  /* ---------- Overlay, search and menu ---------- */
  var overlay = document.querySelector('[data-overlay]');
  var searchPanel = document.getElementById('searchPanel');
  var menuPanel = document.getElementById('menuPanel');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');

  var searchIndex = SITE_ARTICLES.map(function (a) {
    return {
      title: a.title,
      category: a.categoryLabel,
      url: articleUrl(a),
      excerpt: a.excerpt
    };
  }).concat(PAGES.map(function (p) {
    return { title: p.title, category: p.categoryLabel, url: root + p.url, excerpt: p.excerpt };
  }));

  function lockBody(locked) {
    document.body.classList.toggle('is-locked', locked);
  }

  function closeAll() {
    if (searchPanel) {
      searchPanel.classList.remove('is-open');
      searchPanel.setAttribute('aria-hidden', 'true');
    }
    if (menuPanel) {
      menuPanel.classList.remove('is-open');
      menuPanel.setAttribute('aria-hidden', 'true');
    }
    if (overlay) overlay.classList.remove('is-open');
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openSearch() {
    if (!searchPanel) return;
    closeAll();
    searchPanel.classList.add('is-open');
    searchPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    renderResults('');
    window.setTimeout(function () { if (searchInput) searchInput.focus(); }, 260);
  }

  function openMenu() {
    if (!menuPanel) return;
    closeAll();
    menuPanel.classList.add('is-open');
    menuPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function renderResults(query) {
    if (!searchResults) return;
    var q = (query || '').trim().toLowerCase();
    var matches = searchIndex.filter(function (item) {
      if (!q) return true;
      return (item.title + ' ' + item.category + ' ' + item.excerpt).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">Nothing for “' + escapeHtml(query) + '” yet. Try “americano”, “bingsu”, “salt bread” or “study”.</p>';
      return;
    }
    searchResults.innerHTML = matches.map(function (item) {
      return '<div class="search-result"><a href="' + item.url + '">' +
        '<h4>' + escapeHtml(item.title) + '</h4>' +
        '<p>' + escapeHtml(item.excerpt) + '</p>' +
        '<span>' + escapeHtml(item.category) + '</span>' +
        '</a></div>';
    }).join('');
  }

  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', openSearch);
  });
  document.querySelectorAll('[data-search-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  document.querySelectorAll('[data-menu-open]').forEach(function (btn) {
    btn.addEventListener('click', openMenu);
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  if (overlay) overlay.addEventListener('click', closeAll);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () { renderResults(this.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = searchResults && searchResults.querySelector('a');
        if (first) window.location.href = first.getAttribute('href');
      }
    });
    renderResults('');
  }

  /* ---------- Category filter: tabs, ?cat= links and the header menu ---------- */
  var FILTERS = ['all', 'culture', 'desserts', 'tea', 'coffee'];
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-filter]'));
  var notesGrid = document.getElementById('notesGrid');
  var noteCards = Array.prototype.slice.call(document.querySelectorAll('#notesGrid [data-category]'));
  var notesSection = document.getElementById('notes');

  function samePage(pathname) {
    var norm = function (p) {
      p = String(p || '').replace(/\/index\.html$/, '/');
      return p === '' ? '/' : p;
    };
    return norm(pathname) === norm(window.location.pathname);
  }

  function setFilter(filter, updateUrl) {
    if (FILTERS.indexOf(filter) === -1) filter = 'all';
    if (!tabs.length) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-filter') === filter;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var shown = 0;
    noteCards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    if (notesGrid) {
      var empty = notesGrid.querySelector('.empty-state');
      if (!shown) {
        if (!empty) {
          empty = document.createElement('p');
          empty.className = 'empty-state';
          empty.textContent = 'New guides in this section are on the way — the editors are working on them now.';
          notesGrid.appendChild(empty);
        }
      } else if (empty && empty.parentNode) {
        empty.parentNode.removeChild(empty);
      }
    }
    if (updateUrl && window.history && history.replaceState) {
      var url = window.location.pathname +
        (filter === 'all' ? '' : '?cat=' + filter) + (window.location.hash || '');
      try { history.replaceState(null, '', url); } catch (e) {}
    }
  }

  function scrollToNotes() {
    if (!notesSection) return;
    var offset = notesSection.getBoundingClientRect().top + window.pageYOffset -
      (head ? head.offsetHeight : 0) - 10;
    window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  }

  if (tabs.length) {
    var initialCat = '';
    try {
      initialCat = (new URLSearchParams(window.location.search).get('cat') || '').toLowerCase();
    } catch (e) {
      initialCat = '';
    }
    if (initialCat) setFilter(initialCat, false);

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setFilter(tab.getAttribute('data-filter'), true);
      });
    });

    /* Header and mobile-menu topic links point at index.html?cat=…#notes.
       On the homepage, switch the filter in place instead of reloading. */
    document.addEventListener('click', function (e) {
      var node = e.target;
      while (node && node !== document && node.tagName !== 'A') node = node.parentNode;
      if (!node || node.tagName !== 'A') return;
      var href = node.getAttribute('href') || '';
      if (href.indexOf('cat=') === -1) return;
      var url;
      try {
        url = new URL(href, window.location.href);
      } catch (err) {
        return;
      }
      if (!samePage(url.pathname)) return;
      var cat = (url.searchParams.get('cat') || '').toLowerCase();
      if (!cat) return;
      e.preventDefault();
      closeAll();
      setFilter(cat, false);
      if (url.hash === '#notes' || !url.hash) scrollToNotes();
      if (window.history && history.replaceState) {
        try {
          history.replaceState(null, '', window.location.pathname + '?cat=' + cat + '#notes');
        } catch (err2) {}
      }
    });
  }

  /* ---------- Reading progress ---------- */
  var progress = document.querySelector('.progress');
  if (progress) {
    var updateProgress = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* ---------- Table of contents highlight ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length) {
    var targets = tocLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);

    if (targets.length && 'IntersectionObserver' in window) {
      var tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      targets.forEach(function (t) { tocObserver.observe(t); });
    }
  }

  /* ---------- Share buttons ---------- */
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-share');
      var url = window.location.href;
      var title = document.title;
      if (type === 'copy') {
        var done = function () {
          var original = btn.getAttribute('aria-label');
          btn.setAttribute('aria-label', 'Link copied');
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.setAttribute('aria-label', original);
            btn.classList.remove('is-copied');
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, done);
        } else {
          var tmp = document.createElement('textarea');
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(tmp);
          done();
        }
      } else if (type === 'x') {
        window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'facebook') {
        window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'email') {
        window.location.href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
      }
    });
  });

  /* ---------- Contact form (composes an email) ---------- */
  var contactForm = document.querySelector('[data-contact]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = contactForm.querySelector('.form-status');
      var name = (contactForm.querySelector('[name="name"]') || {}).value || '';
      var email = (contactForm.querySelector('[name="email"]') || {}).value || '';
      var topic = (contactForm.querySelector('[name="topic"]') || {}).value || 'General';
      var message = (contactForm.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        if (status) {
          status.textContent = 'Please add your name, a valid email and a message.';
          status.classList.add('is-error');
        }
        return;
      }
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\n' + message;
      window.location.href = 'mailto:hello@koreacafeedit.com?subject=' +
        encodeURIComponent('[Korea Café Edit] ' + topic) + '&body=' + encodeURIComponent(body);
      if (status) {
        status.classList.remove('is-error');
        status.textContent = 'Your email app should open with the message ready — press send and it reaches us.';
      }
    });
  }
})();
