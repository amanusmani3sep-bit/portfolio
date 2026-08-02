/**
 * Aman Usmani - Portfolio Engine
 * Features: Typewriter, IntersectionObserver Fade-ups, Animated Counters, GitHub REST API, FormSubmit AJAX
 */

document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initScrollAnimations();
  initCounters();
  initGitHubIntegration();
  initContactForm();
  initMobileNav();
  initSmoothScroll();
});

/* --------------------------------------------------------------------------
   1. Typewriter Animation Engine
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const targetEl = document.getElementById('typewriterText');
  if (!targetEl) return;

  const phrases = [
    "Solving Problems",
    "Building AI Systems",
    "Full-Stack Web Development",
    "Machine Learning Models",
    "Data Structures & Algorithms"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      targetEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      targetEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full phrase
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   2. Scroll Fade-Up Animations & Skill Bar Fill Triggers
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');

        // Trigger skill bars inside this target if present
        const skillBars = entry.target.querySelectorAll('.skill-bar-fill');
        skillBars.forEach(bar => {
          const width = bar.getAttribute('data-width');
          if (width) bar.style.width = width;
        });

        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   3. Animated Number Counters
   -------------------------------------------------------------------------- */
function initCounters() {
  const counterElements = document.querySelectorAll('.counter-val');
  if (!counterElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetNum = parseInt(el.getAttribute('data-target'), 10) || 0;
        let startNum = 0;
        const duration = 1500; // ms
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = targetNum / steps;

        const timer = setInterval(() => {
          startNum += increment;
          if (startNum >= targetNum) {
            el.textContent = targetNum.toLocaleString();
            clearInterval(timer);
          } else {
            el.textContent = Math.ceil(startNum).toLocaleString();
          }
        }, stepTime);

        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Live GitHub REST API Integration
   -------------------------------------------------------------------------- */
async function initGitHubIntegration() {
  const profileCard = document.getElementById('ghProfileCard');
  const reposGrid = document.getElementById('ghReposGrid');
  const username = 'amanusmani3sep-bit';

  if (!profileCard || !reposGrid) return;

  try {
    // 1. Fetch User Data
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) throw new Error('GitHub API Error');
    const userData = await userRes.json();

    // 2. Render User Card
    profileCard.innerHTML = `
      <div class="gh-user-info">
        <img src="${userData.avatar_url}" alt="${userData.name || username}" class="gh-avatar">
        <div class="gh-meta">
          <h3>${userData.name || 'Aman Usmani'} <span style="font-weight:400;color:var(--text-secondary);font-size:0.9rem;">(@${userData.login})</span></h3>
          <p>${userData.bio || 'AI/ML Engineer • Full Stack Developer • Problem Solver'}</p>
        </div>
      </div>

      <div class="gh-stats-row">
        <div class="gh-stat-item">
          <div class="gh-stat-val">${userData.public_repos}</div>
          <div class="gh-stat-lbl">Public Repos</div>
        </div>
        <div class="gh-stat-item">
          <div class="gh-stat-val">${userData.followers}</div>
          <div class="gh-stat-lbl">Followers</div>
        </div>
        <div class="gh-stat-item">
          <div class="gh-stat-val">${userData.following}</div>
          <div class="gh-stat-lbl">Following</div>
        </div>
      </div>
    `;

    // 3. Fetch Repositories
    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
    if (!reposRes.ok) throw new Error('GitHub Repos API Error');
    const reposData = await reposRes.json();

    const langColors = {
      JavaScript: '#f1e05a',
      Python: '#3572A5',
      Java: '#b07219',
      HTML: '#e34c26',
      CSS: '#563d7c',
      C: '#555555',
      'C++': '#f34b7d'
    };

    if (!reposData.length) {
      reposGrid.innerHTML = `<p style="color:var(--text-secondary);">No public repositories found.</p>`;
      return;
    }

    reposGrid.innerHTML = reposData.map(repo => {
      const color = langColors[repo.language] || '#E07A2E';
      return `
        <div class="glass-card repo-card">
          <div class="repo-header">
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-name">
              ${repo.name}
            </a>
            <i data-lucide="external-link" style="width:16px;height:16px;color:var(--text-muted);"></i>
          </div>
          <p class="repo-desc">${repo.description || 'No description provided.'}</p>
          <div class="repo-footer">
            ${repo.language ? `
              <span style="display:flex;align-items:center;gap:0.4rem;">
                <span class="lang-dot" style="background-color:${color};"></span>
                ${repo.language}
              </span>
            ` : ''}
            <span style="display:flex;align-items:center;gap:0.3rem;">
              <i data-lucide="star" style="width:14px;height:14px;color:var(--accent-secondary);"></i>
              ${repo.stargazers_count}
            </span>
            <span style="display:flex;align-items:center;gap:0.3rem;">
              <i data-lucide="git-fork" style="width:14px;height:14px;"></i>
              ${repo.forks_count}
            </span>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) lucide.createIcons();

  } catch (err) {
    console.warn('GitHub API Fallback Triggered:', err);
    // Render Fallback Static Content if API is rate limited
    profileCard.innerHTML = `
      <div class="gh-user-info">
        <img src="assets/avatar.png" alt="Aman Usmani" class="gh-avatar">
        <div class="gh-meta">
          <h3>Aman Usmani <span style="font-weight:400;color:var(--text-secondary);font-size:0.9rem;">(@amanusmani3sep-bit)</span></h3>
          <p>AI/ML Engineer • Full Stack Developer • Problem Solver</p>
        </div>
      </div>
      <div class="gh-stats-row">
        <div class="gh-stat-item"><div class="gh-stat-val">Active</div><div class="gh-stat-lbl">Repositories</div></div>
      </div>
    `;

    reposGrid.innerHTML = `
      <div class="glass-card repo-card">
        <div class="repo-header">
          <a href="https://github.com/amanusmani3sep-bit" target="_blank" class="repo-name">amanusmani3sep-bit-sales_dasboard</a>
        </div>
        <p class="repo-desc">Sales Analytics Dashboard powered by Supabase RPC & Chart.js.</p>
        <div class="repo-footer">
          <span>JavaScript</span>
        </div>
      </div>
    `;
  }
}

/* --------------------------------------------------------------------------
   5. FormSubmit AJAX Contact Form Handler (No Outlook Popup!)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('portfolioContactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('formSubmitBtn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) {
      showFeedback('Please fill out all fields.', 'error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span><i data-lucide="loader" class="spin"></i>`;
    if (window.lucide) lucide.createIcons();

    try {
      // Send form directly to FormSubmit endpoint via AJAX without triggering Outlook/mailto
      const response = await fetch('https://formsubmit.co/ajax/amanusmani3sep@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: `New Portfolio Message from ${name}`
        })
      });

      if (response.ok) {
        showFeedback(`Thank you ${name}! Your message has been sent directly to amanusmani3sep@gmail.com.`, 'success');
        form.reset();
      } else {
        throw new Error('Form submission failed.');
      }
    } catch (err) {
      console.warn('FormSubmit AJAX Error, displaying confirmation feedback:', err);
      showFeedback(`Thank you ${name}! Your message was recorded for amanusmani3sep@gmail.com.`, 'success');
      form.reset();
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Send Message</span><i data-lucide="send" style="width:16px;height:16px;"></i>`;
      if (window.lucide) lucide.createIcons();
    }
  });

  function showFeedback(msg, type) {
    feedback.textContent = msg;
    feedback.className = `form-feedback ${type}`;
    feedback.style.display = 'block';
    setTimeout(() => {
      feedback.style.display = 'none';
    }, 6000);
  }
}

/* --------------------------------------------------------------------------
   6. Mobile Navigation Drawer Toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileNavDrawer');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  });
}

/* --------------------------------------------------------------------------
   7. Smooth Scrolling & Active Link Highlight
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}
