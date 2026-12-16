/**
 * ro_otion portfolio — Interactive UI/UX enhancements
 */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = () =>
    'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 768;

  /* ------------------------------------------------------------------------
   * 1. Live Kochi (IST) Clock
   * ---------------------------------------------------------------------- */
  const kochiTimeEl = document.getElementById('kochi-time');
  const updateKochiTime = () => {
    if (!kochiTimeEl) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(now);
      kochiTimeEl.textContent = `${formatted.toUpperCase()} IST`;
    } catch {
      kochiTimeEl.textContent = 'IST';
    }
  };
  updateKochiTime();
  setInterval(updateKochiTime, 30000);

  /* ------------------------------------------------------------------------
   * 2. Toast Notification System
   * ---------------------------------------------------------------------- */
  const toastContainer = document.getElementById('toast-container');
  window.showToast = (message, type = 'info') => {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast-item toast-${type}`;
    toast.setAttribute('role', 'status');

    const dot = document.createElement('span');
    dot.className = 'toast-dot';
    const text = document.createElement('span');
    text.textContent = message;

    toast.appendChild(dot);
    toast.appendChild(text);
    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 280);
    }, 2800);
  };

  /* ------------------------------------------------------------------------
   * 3. Adaptive Navbar Contrast & Active Section Scrollspy
   * ---------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const wholesec = document.querySelector('.wholesec');
  const navItems = document.querySelectorAll('.desktop-nav-item');

  const setActiveNav = (targetHref) => {
    navItems.forEach((item) => {
      const link = item.querySelector('.desktop-nav-link');
      if (!link) return;
      const href = link.getAttribute('href');
      item.classList.toggle('active', href === targetHref);
    });
  };

  const updateNavbarTheme = () => {
    if (!navbar || !wholesec) return;
    const rect = wholesec.getBoundingClientRect();
    const navHeight = navbar.offsetHeight || 64;
    const isOverDark = rect.top <= navHeight;
    navbar.classList.toggle('on-dark', isOverDark);

    if (window.scrollY < window.innerHeight * 0.45) {
      setActiveNav('#');
    }
  };

  window.addEventListener('scroll', updateNavbarTheme, { passive: true });
  updateNavbarTheme();

  const sections = [
    { id: 'aboutpage', href: '#aboutpage' },
    { id: 'projectspage', href: '#projectspage' },
    { id: 'androidapps', href: '#androidapps' },
    { id: 'contactspage', href: '#contactspage' },
  ];

  if ('IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.id === entry.target.id);
            if (match) setActiveNav(match.href);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) spyObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
   * 4. Scroll Reveal Choreography & About Wave-Ripple
   * ---------------------------------------------------------------------- */
  const aboutWaveItems = [
    document.querySelector('#aboutpage .sechead'),
    document.querySelector('#aboutpage .abtdata'),
    document.querySelector('#aboutpage .perdp'),
    ...document.querySelectorAll('#aboutpage .bio-bento-card'),
    document.querySelector('#aboutpage .cvdown'),
  ].filter(Boolean);

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    aboutWaveItems.forEach((el, idx) => {
      el.classList.add('about-wave-item');
      el.style.transitionDelay = `${idx * 75}ms`;
    });

    const aboutEl = document.getElementById('aboutpage');
    if (aboutEl) {
      const aboutObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              aboutWaveItems.forEach((el) => el.classList.add('is-visible'));
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      aboutObserver.observe(aboutEl);
    }
  }

  const revealTargets = [
    document.querySelector('.process-section'),
    document.querySelector('#androidapps .apps-stage'),
    document.querySelector('.contform'),
    ...document.querySelectorAll('#projectspage .project-card-col'),
  ].filter(Boolean);

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal-on-scroll');
      if (el.classList.contains('project-card-col')) {
        el.style.transitionDelay = `${(idx % 2) * 70}ms`;
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
   * 5. Interactive Design & AI Workflow Process
   * ---------------------------------------------------------------------- */
  const processCopy = [
    'Clarifying user goals, brand voice, and core flows before opening a design canvas—ensuring every screen solves a real problem.',
    'Translating concepts into interactive wireframes and Figma systems with intentional spacing, hierarchy, and micro-interaction timing.',
    'Combining modern frontend craft with AI-assisted vibe coding to ship responsive, production-ready interfaces at speed.',
    'Refining keyboard accessibility, reduced-motion fallbacks, and tactile hover/scroll details until the interface feels effortless.',
  ];
  const processSteps = document.querySelectorAll('.process-step');
  const processPanelText = document.getElementById('process-panel-text');

  processSteps.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-step'), 10);
      processSteps.forEach((s) => {
        const isSelected = s === btn;
        s.classList.toggle('active', isSelected);
        s.setAttribute('aria-selected', String(isSelected));
      });
      if (processPanelText && processCopy[idx]) {
        processPanelText.style.opacity = '0';
        setTimeout(() => {
          processPanelText.textContent = processCopy[idx];
          processPanelText.style.opacity = '1';
        }, 120);
      }
    });
  });

  /* ------------------------------------------------------------------------
   * 6. Project Category Filters
   * ---------------------------------------------------------------------- */
  const filterPills = document.querySelectorAll('.filter-pill');
  const projectCols = document.querySelectorAll('.project-card-col');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter');
      filterPills.forEach((p) => p.classList.toggle('active', p === pill));

      projectCols.forEach((col) => {
        const category = col.getAttribute('data-category');
        const matches = filter === 'all' || category === filter;
        col.classList.toggle('is-hidden', !matches);
        if (matches) {
          col.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
   * 7. Project Cards: Spotlight, 3D Tilt & Rich Case-Study <dialog> Modal
   * ---------------------------------------------------------------------- */
  const projectCards = document.querySelectorAll('figure.snip1321');
  const modal = document.getElementById('project-modal');
  const modalImg = document.getElementById('modal-project-img');
  const modalDomain = document.getElementById('modal-project-domain');
  const modalRole = document.getElementById('modal-project-role');
  const modalTitle = document.getElementById('modal-project-title');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalStack = document.getElementById('modal-project-stack');
  const modalLink = document.getElementById('modal-project-link');
  const modalCloseBtn = modal ? modal.querySelector('.project-modal-close') : null;

  const extractBgUrl = (el) => {
    if (!el) return '';
    const bg = el.style.backgroundImage || window.getComputedStyle(el).backgroundImage;
    const match = bg.match(/url\(["']?([^"')]+)["']?\)/);
    return match ? match[1] : '';
  };

  const openProjectModal = (card) => {
    if (!modal || typeof modal.showModal !== 'function') return;

    const imgHold = card.querySelector('.imghold');
    const domainEl = card.querySelector('figcaption h4');
    const titleEl = card.querySelector('figcaption h2');
    const linkEl = card.querySelector('a');

    const imgUrl = extractBgUrl(imgHold);
    const domain = domainEl ? domainEl.textContent.trim() : 'Featured Work';
    const title = titleEl ? titleEl.textContent.trim() : domain;
    const href = linkEl ? linkEl.getAttribute('href') : '#';
    const role = card.getAttribute('data-role') || 'UI/UX & Frontend';
    const year = card.getAttribute('data-year') || '';
    const summary = card.getAttribute('data-summary') || `Designed and built for ${title}.`;
    const stackRaw = card.getAttribute('data-stack') || '';

    if (modalImg) {
      modalImg.src = imgUrl;
      modalImg.alt = `${title} preview`;
    }
    if (modalDomain) modalDomain.textContent = domain;
    if (modalRole) modalRole.textContent = year ? `${role} · ${year}` : role;
    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = summary;

    if (modalStack) {
      modalStack.innerHTML = '';
      stackRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((tech) => {
          const span = document.createElement('span');
          span.className = 'stack-pill';
          span.textContent = tech;
          modalStack.appendChild(span);
        });
    }

    if (modalLink) modalLink.href = href;

    const cursorDot = document.getElementById('custom-cursor');
    const cursorRing = document.getElementById('custom-cursor-ring');
    if (cursorRing) {
      cursorRing.textContent = '';
      cursorRing.classList.remove('is-labeled');
    }
    if (cursorDot) cursorDot.classList.remove('is-labeled-hide');

    modal.showModal();
  };

  projectCards.forEach((card) => {
    if (!card.querySelector('.project-quick-badge')) {
      const badge = document.createElement('span');
      badge.className = 'project-quick-badge';
      badge.textContent = 'Preview ↗';
      card.appendChild(badge);
    }

    card.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion || isTouchDevice()) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);

      const rotateY = (x / rect.width - 0.5) * 2;
      const rotateX = (y / rect.height - 0.5) * -2;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });

    const link = card.querySelector('a');
    if (link) {
      link.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        openProjectModal(card);
      });
    }
  });

  if (modal) {
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }

  /* ------------------------------------------------------------------------
   * 8. Guided Inquiry Chips
   * ---------------------------------------------------------------------- */
  const inquiryChips = document.querySelectorAll('.inquiry-chip');
  const messageBox = document.getElementById('messagebox');
  const topicMessages = {
    'Website Redesign':
      "Hey Roshan! Really liked your work. I'm looking to give my website a fresh redesign and wanted to chat about what you have in mind and see if you're free to help out.",
    'AI Web App':
      "Hey Roshan! I've got an idea for an AI web app I'd love to bring to life. Would be awesome to bounce a few thoughts around and see how we could build it together.",
    'UI/UX Audit':
      "Hey Roshan! I'd love to get your eyes on my product for a quick UI/UX audit. Hoping to polish up the flow and make things feel smoother—let me know if you're up for it!",
    'Freelance Collab':
      "Hey Roshan! Really dig your style and thought it'd be cool to team up on a freelance project. Let me know what your schedule looks like and if you'd be open to a quick chat.",
  };
  const getTopicMessage = (topic) =>
    topicMessages[topic] ||
    `Hey Roshan! I'd love to chat about a ${topic.toLowerCase()} project I have in mind. Let me know if you're free to talk through some ideas!`;
  const knownTemplates = Array.from(inquiryChips)
    .map((chip) => chip.getAttribute('data-topic'))
    .filter(Boolean)
    .map(getTopicMessage);

  inquiryChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const topic = chip.getAttribute('data-topic');
      inquiryChips.forEach((c) => c.classList.toggle('active', c === chip));
      if (messageBox && topic) {
        const nextTemplate = getTopicMessage(topic);
        const stripped = messageBox.value.replace(/^\[[^\]]+\]\s*/, '');
        const trimmed = stripped.trim();
        const matchedTemplate = knownTemplates.find((tpl) => trimmed.startsWith(tpl));

        if (!trimmed || trimmed === matchedTemplate) {
          messageBox.value = nextTemplate;
        } else if (matchedTemplate) {
          const remainder = trimmed.slice(matchedTemplate.length);
          messageBox.value = `${nextTemplate}${remainder}`;
        } else {
          messageBox.value = `[${topic}] ${stripped.trimStart()}`;
        }
        messageBox.focus();
      }
    });
  });

  /* ------------------------------------------------------------------------
   * 9. Command Palette (⌘K / Ctrl+K)
   * ---------------------------------------------------------------------- */
  const cmdPalette = document.getElementById('command-palette');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const cmdInput = document.getElementById('cmd-search-input');
  const cmdList = document.getElementById('cmd-list');

  const commands = [
    { label: 'Go to Home', hint: 'Section', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { label: 'Go to About Me', hint: 'Section', action: () => document.getElementById('aboutpage')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Go to My Works', hint: 'Section', action: () => document.getElementById('projectspage')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Go to Android Apps', hint: 'Section', action: () => document.getElementById('androidapps')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Go to Contact', hint: 'Section', action: () => document.getElementById('contactspage')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Write a Message', hint: 'Action', action: () => { document.getElementById('contactspage')?.scrollIntoView({ behavior: 'smooth' }); setTimeout(() => messageBox?.focus(), 350); } },
    { label: 'Download CV (PDF)', hint: 'File', action: () => window.open('./src/Roshan_CV.pdf', '_blank') },
    { label: 'Open GitHub Profile', hint: 'External', action: () => window.open('https://github.com/mhdroshan', '_blank') },
    { label: 'Open LinkedIn Profile', hint: 'External', action: () => window.open('https://www.linkedin.com/in/mohammed-roshan-m-b24380137/', '_blank') },
  ];

  let selectedCmdIdx = 0;
  let filteredCmds = [...commands];

  const renderCommands = () => {
    if (!cmdList) return;
    cmdList.innerHTML = '';
    filteredCmds.forEach((cmd, idx) => {
      const li = document.createElement('li');
      li.className = `cmd-item${idx === selectedCmdIdx ? ' selected' : ''}`;
      li.setAttribute('role', 'option');
      li.innerHTML = `<span>${cmd.label}</span><span class="cmd-item-hint">${cmd.hint}</span>`;
      li.addEventListener('click', () => {
        cmdPalette?.close();
        cmd.action();
      });
      cmdList.appendChild(li);
    });
  };

  const openCommandPalette = () => {
    if (!cmdPalette || typeof cmdPalette.showModal !== 'function') return;
    filteredCmds = [...commands];
    selectedCmdIdx = 0;
    if (cmdInput) cmdInput.value = '';
    renderCommands();
    cmdPalette.showModal();
    setTimeout(() => cmdInput?.focus(), 30);
  };

  if (cmdTrigger) {
    cmdTrigger.addEventListener('click', openCommandPalette);
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette?.open) {
        cmdPalette.close();
      } else {
        openCommandPalette();
      }
    }
  });

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCmds = commands.filter((c) => c.label.toLowerCase().includes(q));
      selectedCmdIdx = 0;
      renderCommands();
    });

    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx + 1) % Math.max(filteredCmds.length, 1);
        renderCommands();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx - 1 + filteredCmds.length) % Math.max(filteredCmds.length, 1);
        renderCommands();
      } else if (e.key === 'Enter' && filteredCmds[selectedCmdIdx]) {
        e.preventDefault();
        cmdPalette?.close();
        filteredCmds[selectedCmdIdx].action();
      }
    });
  }

  if (cmdPalette) {
    cmdPalette.addEventListener('click', (e) => {
      if (e.target === cmdPalette) cmdPalette.close();
    });
  }

  /* ------------------------------------------------------------------------
   * 10. Context-Aware Dual-Layer Cursor Labels
   * ---------------------------------------------------------------------- */
  setTimeout(() => {
    const cursorDot = document.getElementById('custom-cursor');
    const cursorRing = document.getElementById('custom-cursor-ring');
    if (!cursorDot || !cursorRing || isTouchDevice()) return;

    const attachCursorLabel = (selector, label) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.addEventListener('mouseenter', () => {
          cursorRing.textContent = label;
          cursorRing.classList.add('is-labeled');
          cursorDot.classList.add('is-labeled-hide');
        });
        el.addEventListener('mouseleave', () => {
          cursorRing.textContent = '';
          cursorRing.classList.remove('is-labeled');
          cursorDot.classList.remove('is-labeled-hide');
        });
      });
    };

    attachCursorLabel('figure.snip1321', 'VIEW ↗');
    attachCursorLabel('.app-deck-card', 'PREVIEW');
    attachCursorLabel('.apk-download-btn, .app-quick-dl', 'GET APK ↓');
    attachCursorLabel('#cmd-trigger', '⌘K');
    attachCursorLabel('.send-btn', 'SEND');
    attachCursorLabel('.tech-slider-container', 'PAUSE');
    attachCursorLabel('.footer-promo-card', 'WATCH ↗');
  }, 150);

  /* ------------------------------------------------------------------------
   * 11. Creative Top Scroll Progress Track + Waypoints + Scrubbing
   * ---------------------------------------------------------------------- */
  const scrollTrack = document.getElementById('scroll-track');
  const scrollBar = document.getElementById('scroll-bar');
  const scrollWaypointsEl = document.getElementById('scroll-waypoints');

  if (scrollTrack && scrollBar) {
    const waypointSections = [
      { id: null, label: 'Home' },
      { id: 'aboutpage', label: 'About' },
      { id: 'projectspage', label: 'Works' },
      { id: 'androidapps', label: 'Apps' },
      { id: 'contactspage', label: 'Contact' },
    ];

    const waypointNodes = waypointSections.map((sec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scroll-waypoint';
      btn.setAttribute('data-label', sec.label);
      btn.setAttribute('aria-label', `Jump to ${sec.label}`);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!sec.id) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
      scrollWaypointsEl?.appendChild(btn);
      return { ...sec, btn, pct: 0 };
    });

    const updateWaypointPositions = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      waypointNodes.forEach((wp) => {
        if (!wp.id) {
          wp.pct = 0;
        } else {
          const el = document.getElementById(wp.id);
          const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
          wp.pct = Math.min(100, Math.max(0, (top / maxScroll) * 100));
        }
        wp.btn.style.left = `${wp.pct}%`;
      });
    };

    let scrollIdleTimer = null;
    let rafPending = false;

    const updateScrollProgress = () => {
      rafPending = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));

      scrollBar.style.width = `${pct.toFixed(2)}%`;

      waypointNodes.forEach((wp) => {
        const passed = pct >= wp.pct - 2;
        wp.btn.classList.toggle('is-passed', passed);
      });
    };

    window.addEventListener(
      'scroll',
      () => {
        scrollTrack.classList.add('is-scrolling');
        clearTimeout(scrollIdleTimer);
        scrollIdleTimer = setTimeout(() => {
          scrollTrack.classList.remove('is-scrolling');
        }, 850);

        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(updateScrollProgress);
        }
      },
      { passive: true }
    );

    scrollTrack.addEventListener('click', (e) => {
      const rect = scrollTrack.getBoundingClientRect();
      const clickPct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: clickPct * maxScroll, behavior: 'smooth' });
    });

    window.addEventListener('resize', () => {
      updateWaypointPositions();
      updateScrollProgress();
    });
    window.addEventListener('load', () => {
      updateWaypointPositions();
      updateScrollProgress();
    });

    updateWaypointPositions();
    updateScrollProgress();
  }

  /* ------------------------------------------------------------------------
   * 12. Scroll-Driven Radial Wave Line Around DP
   * ---------------------------------------------------------------------- */
  const starPath = document.getElementById('star-path');

  const buildRadialWavePath = (cx, cy, baseRadius, amplitude, lobes, phase, steps = 96) => {
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const angle = (i / steps) * Math.PI * 2;
      const r = baseRadius + amplitude * Math.sin(lobes * angle + phase);
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      d += i === 0 ? `M ${x.toFixed(2)},${y.toFixed(2)}` : ` L ${x.toFixed(2)},${y.toFixed(2)}`;
    }
    return `${d} Z`;
  };

  if (starPath) {
    let dpRaf = false;
    const starLen = starPath.getTotalLength ? starPath.getTotalLength() : 314;

    const updateDpWave = () => {
      dpRaf = false;
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollPct = Math.min(1, Math.max(0, y / maxScroll));

      const phase = y * 0.012;
      const amp = prefersReducedMotion ? 1 : 2.4 + Math.sin(y * 0.009) * 1.4;

      starPath.setAttribute('d', buildRadialWavePath(50, 50, 49, amp, 6, phase));
      starPath.style.strokeDasharray = scrollPct >= 0.98 ? 'none' : '48 14';
      starPath.style.strokeDashoffset = `${starLen - starLen * scrollPct * 6}`;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!dpRaf) {
          dpRaf = true;
          requestAnimationFrame(updateDpWave);
        }
      },
      { passive: true }
    );
    updateDpWave();
  }

  /* ------------------------------------------------------------------------
   * 13. Android Apps Interactive Showcase & Live Device Preview
   * ---------------------------------------------------------------------- */
  const appShowcaseData = {
    'ground-truth': {
      title: 'GroundTruth',
      category: 'Eyewitness News',
      accent: '#38bdf8',
      logo: './src/App-logos/ground-truth.png',
      screenshot: './src/App-logos/ground-truth-screenshot.png',
      apk: './src/App-apk/ground-truth.apk',
      filename: 'ground-truth.apk',
      size: '45.1 MB',
      desc: "GroundTruth is a location-verified eyewitness news app. Anyone can read live updates and explore events on a map, while only people physically at an event's location (verified by GPS and anti-VPN checks) can post photos, videos, voice notes, or updates.",
      features: ['GPS + Anti-VPN', 'Live Event Map', 'Photo, Video & Voice'],
    },
    'check-in': {
      title: 'Checkin-in',
      category: 'Focus & Alarms',
      accent: '#fb923c',
      logo: './src/App-logos/check-in.png',
      screenshot: './src/App-logos/check-in-screenshot.png',
      apk: './src/App-apk/check-in.apk',
      filename: 'check-in.apk',
      size: '54.1 MB',
      desc: 'A scheduled check-in app that turns your notes into recurring alarms—locking you on the check-in screen until you mark each item done or leave a quick status update.',
      features: ['Recurring Alarms', 'Screen-Lock Check-In', 'Quick Status Notes'],
    },
    'ardot-studio': {
      title: 'Ardot Studio',
      category: 'Custom Commerce',
      accent: '#e8cb00',
      logo: './src/App-logos/ardot-logo.png',
      screenshot: './src/App-logos/ardot-studios-sreenshot.png',
      apk: './src/App-apk/ardot-studio.apk',
      filename: 'ardot-studio.apk',
      size: '53.6 MB',
      desc: 'Ardot studios is a furniture ordering app for "Ardot interiors, Nilambur". Users can switch between different variations or customisations of each product and order them with a built-in order tracking option.',
      features: ['Ardot Interiors, Nilambur', 'Finish Variations', 'Order Tracking'],
    },
    'gym-timer': {
      title: 'Gym Timer',
      category: 'Workout Overlay',
      accent: '#4ade80',
      logo: './src/App-logos/gym-timer.png',
      screenshot: './src/App-logos/gym-timer-screenshot.png',
      apk: './src/App-apk/gym-timer.apk',
      filename: 'gym-timer.apk',
      size: '45.1 MB',
      desc: "Gym Timer is a simple Android workout app that puts a floating rest timer on top of your other apps. You pick a rest duration (from quick presets or a custom time), and the timer counts down and vibrates when it's time for your next set.",
      features: ['Floating Overlay', 'Quick Presets', 'Haptic Set Alert'],
    },
  };

  const appDeckItems = document.querySelectorAll('.app-deck-item');
  const appDeckCards = document.querySelectorAll('.app-deck-card');
  const appInspector = document.getElementById('app-inspector-panel');
  const screenContent = document.getElementById('device-screen-content');
  const screenImg = document.getElementById('device-screenshot-img');
  const inspectorLogo = document.getElementById('inspector-logo');
  const inspectorCategory = document.getElementById('inspector-category');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorDesc = document.getElementById('inspector-desc');
  const inspectorFeatures = document.getElementById('inspector-features');
  const inspectorDownload = document.getElementById('inspector-download');
  const inspectorSize = document.getElementById('inspector-size');

  const selectAndroidApp = (appKey) => {
    const data = appShowcaseData[appKey];
    if (!data) return;

    appDeckItems.forEach((item) => {
      const btn = item.querySelector('.app-deck-card');
      const isMatch = btn?.getAttribute('data-app') === appKey;
      item.classList.toggle('is-active', isMatch);
      btn?.classList.toggle('is-active', isMatch);
      btn?.setAttribute('aria-selected', String(isMatch));
    });

    if (appInspector) appInspector.style.setProperty('--app-accent', data.accent);
    if (inspectorLogo) {
      inspectorLogo.src = data.logo;
      inspectorLogo.alt = `${data.title} logo`;
    }
    if (inspectorCategory) inspectorCategory.textContent = data.category;
    if (inspectorTitle) inspectorTitle.textContent = data.title;
    if (inspectorDesc) inspectorDesc.textContent = data.desc;
    if (inspectorDownload) {
      inspectorDownload.href = data.apk;
      inspectorDownload.setAttribute('download', data.filename);
    }
    if (inspectorSize) inspectorSize.textContent = data.size;

    if (inspectorFeatures) {
      inspectorFeatures.innerHTML = '';
      data.features.forEach((feat) => {
        const span = document.createElement('span');
        span.className = 'app-feature-chip';
        span.textContent = feat;
        inspectorFeatures.appendChild(span);
      });
    }

    if (screenContent && screenImg) {
      screenContent.classList.add('is-switching');
      setTimeout(() => {
        screenImg.src = data.screenshot;
        screenImg.alt = `${data.title} app screenshot`;
        screenContent.classList.remove('is-switching');
      }, 130);
    }
  };

  if (appDeckCards.length && screenContent) {
    selectAndroidApp('ground-truth');

    appDeckCards.forEach((card, idx) => {
      card.addEventListener('pointermove', (e) => {
        if (prefersReducedMotion || isTouchDevice()) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
      });

      card.addEventListener('click', () => {
        const key = card.getAttribute('data-app');
        if (key) selectAndroidApp(key);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = appDeckCards[(idx + 1) % appDeckCards.length];
          next.focus();
          next.click();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = appDeckCards[(idx - 1 + appDeckCards.length) % appDeckCards.length];
          prev.focus();
          prev.click();
        }
      });
    });

    document.querySelectorAll('.app-quick-dl, #inspector-download').forEach((dl) => {
      dl.addEventListener('click', () => {
        const name = dl.getAttribute('data-app-name') || inspectorTitle?.textContent || 'Android';
        window.showToast?.(`Downloading ${name} APK...`, 'success');
      });
    });
  }
});
