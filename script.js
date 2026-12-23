const TEAM_INFO = {
  fullForm: 'Fast, Reliable Innovation Designed Around You',
  origin:
    'F·R·I·D·A·Y started when four builders who loved shipping real software teamed up for hackathons—combining clean engineering, fast iteration, and sharp design under one shared banner.',
  mottoHeadline: 'Build fast. Keep it reliable. Design around people.',
  mottoBody:
    'Every line of code exists to solve a real problem clearly. We skip fluff, focus on a working product that feels effortless to use, and deliver before the countdown reaches zero.',
};

const TEAM_MEMBERS = [
  {
    name: 'Utshab Adhikari',
    role: 'Team Member // Core Builder',
    bio: 'Builder on Team F·R·I·D·A·Y focused on turning ideas into clean, working products during hackathon sprints.',
    email: 'utsav999adhikari@gmail.com',
    phone: '', // Optional: add phone number to display automatically
    photo: 'assets/utshab.jpg',
    photoPosition: '46% 42%',
    githubHandle: 'utshab15',
    githubUrl: 'https://github.com/utshab15',
    instagramHandle: 'asyncawaitchaos',
    instagramUrl: 'https://www.instagram.com/asyncawaitchaos/',
  },
  {
    name: 'Ashish Khadka',
    role: 'Team Member // Core Builder',
    bio: 'Builder on Team F·R·I·D·A·Y focused on fast iteration, reliable engineering, and shipping end-to-end demos.',
    email: 'aashish46ak@gmail.com',
    phone: '',
    photo: 'assets/ashish.jpg',
    fullPhoto: 'assets/ashish-full.jpg',
    photoPosition: '50% 50%',
    githubHandle: 'ashish-dai',
    githubUrl: 'https://github.com/ashish-dai',
    instagramHandle: 'a_sheeeeesh',
    instagramUrl: 'https://www.instagram.com/a_sheeeeesh',
  },
  {
    name: 'Ankiit Karki',
    role: 'Team Member // Core Builder',
    bio: 'Builder on Team F·R·I·D·A·Y focused on solving tough problems cleanly and shipping dependable features under pressure.',
    email: 'anx1754@gmail.com',
    phone: '',
    photo: 'assets/ankit.jpg',
    photoPosition: '50% 52%',
    githubHandle: 'Shin-home',
    githubUrl: 'https://github.com/Shin-home',
    instagramHandle: 'godschozenemperor',
    instagramUrl: 'https://www.instagram.com/godschozenemperor',
  },
  {
    name: 'Dipshan Giri',
    role: 'Team Member // Core Builder',
    bio: 'Builder on Team F·R·I·D·A·Y focused on sharp execution, teamwork, and crafting user-focused hackathon builds.',
    email: 'dipshangiri57@gmail.com',
    phone: '',
    photo: 'assets/dipshan.jpg',
    fullPhoto: 'assets/dipshan-full.jpg',
    photoPosition: '50% 50%',
    githubHandle: 'dipshan001',
    githubUrl: 'https://github.com/dipshan001',
    instagramHandle: 'dipshannnnn',
    instagramUrl: 'https://www.instagram.com/dipshannnnn',
  },
];

function buildEmailTemplate(member) {
  const subject = `Connecting with ${member.name} — Team F·R·I·D·A·Y`;
  const body = [
    `Hi ${member.name},`,
    '',
    'I would like to contact you regarding [write reason here — e.g. Hackathon / Collaboration / Project].',
    '',
    'My Details:',
    '- Name: [Your Name]',
    '- Organization / College: [Your Organization]',
    '- Contact (Phone / Social): [Your Contact Info]',
    '',
    'Message:',
    '[Write your message here]',
    '',
    'Best regards,',
    '[Your Name]',
  ].join('\n');

  return { subject, body };
}

function buildMailtoHref(member) {
  const { subject, body } = buildEmailTemplate(member);
  return `mailto:${encodeURIComponent(member.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildGmailComposeUrl(member) {
  const { subject, body } = buildEmailTemplate(member);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(member.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const PROTOCOL_STEPS = [
  {
    index: 'PHASE // 01',
    title: 'Scope With Clarity',
    description:
      'Cut through the noise in hour one. Lock down one sharp problem, a clear user flow, and a realistic architecture.',
  },
  {
    index: 'PHASE // 02',
    title: 'Build in Parallel',
    description:
      'All four units move simultaneously across UI, logic, APIs, and storytelling so nothing sits blocked.',
  },
  {
    index: 'PHASE // 03',
    title: 'Ship Reliable Demos',
    description:
      'Test edge cases, tighten visual polish, and present a live working build designed around real users.',
  },
];

const ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
};

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
    showToast(successMsg);
  }
}

function renderIdentity() {
  const originEl = document.getElementById('teamOrigin');
  const mottoHeadEl = document.getElementById('teamMottoHeadline');
  const mottoBodyEl = document.getElementById('teamMottoBody');

  if (originEl) originEl.textContent = TEAM_INFO.origin;
  if (mottoHeadEl) mottoHeadEl.textContent = TEAM_INFO.mottoHeadline;
  if (mottoBodyEl) mottoBodyEl.textContent = TEAM_INFO.mottoBody;
}

function renderTeam() {
  const grid = document.getElementById('teamGrid');
  if (!grid) return;

  grid.innerHTML = TEAM_MEMBERS.map((member, index) => {
    const num = String(index + 1).padStart(2, '0');
    const initials = getInitials(member.name);
    const avatarUrl =
      member.photo || `https://github.com/${encodeURIComponent(member.githubHandle)}.png?size=240`;
    const fullPhotoUrl = member.fullPhoto || avatarUrl;

    const phoneRow = member.phone
      ? `
        <div class="contact-row">
          <a class="contact-row-link" href="tel:${escapeHtml(member.phone.replace(/\s+/g, ''))}">
            ${ICONS.phone}
            <span>${escapeHtml(member.phone)}</span>
          </a>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(member.phone)}" data-label="${escapeHtml(member.name)}'s phone">
            Copy
          </button>
        </div>
      `
      : '';

    const mailtoHref = buildMailtoHref(member);
    const gmailComposeUrl = buildGmailComposeUrl(member);

    return `
      <article class="member-card hud-card">
        <div class="corner-ticks" aria-hidden="true"></div>
        <div class="member-head">
          <span>UNIT // ${num}</span>
          <span class="member-status">Active</span>
        </div>

        <div class="member-profile">
          <button
            type="button"
            class="avatar"
            data-full-photo="${escapeHtml(fullPhotoUrl)}"
            data-member-name="${escapeHtml(member.name)}"
            data-member-role="${escapeHtml(member.role)}"
            aria-label="View ${escapeHtml(member.name)}'s full photo"
            title="Click to view full photo"
          >
            <img
              src="${escapeHtml(avatarUrl)}"
              alt="${escapeHtml(member.name)}'s profile photo"
              style="object-position: ${escapeHtml(member.photoPosition || '50% 50%')};"
              loading="lazy"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
            />
            <span class="avatar-fallback" aria-hidden="true">${escapeHtml(initials)}</span>
          </button>
          <div class="member-meta">
            <h3 class="member-name">${escapeHtml(member.name)}</h3>
            <p class="member-role">${escapeHtml(member.role)}</p>
          </div>
        </div>

        <p class="member-bio">${escapeHtml(member.bio)}</p>

        <div class="member-socials">
          <a class="social-link" href="${escapeHtml(member.instagramUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(member.name)} on Instagram">
            ${ICONS.instagram}
            <span>Instagram</span>
          </a>
          <a class="social-link" href="${escapeHtml(member.githubUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(member.name)} on GitHub">
            ${ICONS.github}
            <span>GitHub</span>
          </a>
          <a class="social-link" href="${escapeHtml(gmailComposeUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Email ${escapeHtml(member.name)} via Gmail">
            ${ICONS.mail}
            <span>Gmail</span>
          </a>
        </div>

        <div class="contact-stack">
          <div class="contact-row">
            <a class="contact-row-link" href="${escapeHtml(mailtoHref)}" title="Send a pre-filled email to ${escapeHtml(member.name)}">
              ${ICONS.mail}
              <span>${escapeHtml(member.email)}</span>
            </a>
            <button type="button" class="copy-btn" data-copy="${escapeHtml(member.email)}" data-label="${escapeHtml(member.name)}'s email">
              Copy
            </button>
          </div>
          ${phoneRow}
        </div>
      </article>
    `;
  }).join('');
}

function renderProtocol() {
  const grid = document.getElementById('protocolGrid');
  if (!grid) return;

  grid.innerHTML = PROTOCOL_STEPS.map(
    (step) => `
      <article class="hud-card protocol-card">
        <div class="corner-ticks" aria-hidden="true"></div>
        <span class="protocol-index">${escapeHtml(step.index)}</span>
        <h3>${escapeHtml(step.title)}</h3>
        <p>${escapeHtml(step.description)}</p>
      </article>
    `
  ).join('');
}

function renderCommsAndFooter() {
  const commsGrid = document.getElementById('commsGrid');
  const footerLinks = document.getElementById('footerLinks');

  if (commsGrid) {
    commsGrid.innerHTML = TEAM_MEMBERS.map(
      (member) => `
        <div class="comms-item">
          <div class="comms-info">
            <span class="comms-name">${escapeHtml(member.name)}</span>
            <a class="comms-addr" href="${escapeHtml(buildMailtoHref(member))}" title="Open pre-filled email template for ${escapeHtml(member.name)}">${escapeHtml(member.email)}</a>
          </div>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(member.email)}" data-label="${escapeHtml(member.name)}'s email">
            Copy
          </button>
        </div>
      `
    ).join('');
  }

  if (footerLinks) {
    footerLinks.innerHTML = TEAM_MEMBERS.map(
      (member) =>
        `<a href="${escapeHtml(member.githubUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(member.name)}</a>`
    ).join('');
  }
}

function openLightbox(src, name, role) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const nameEl = document.getElementById('lightboxName');
  const roleEl = document.getElementById('lightboxRole');
  if (!lightbox || !img) return;

  img.src = src;
  img.alt = `${name}'s full photo`;
  if (nameEl) nameEl.textContent = name;
  if (roleEl) roleEl.textContent = role;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  if (img) img.src = '';
  document.body.style.overflow = '';
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const avatarBtn = event.target.closest('[data-full-photo]');
    if (avatarBtn) {
      openLightbox(
        avatarBtn.getAttribute('data-full-photo'),
        avatarBtn.getAttribute('data-member-name') || '',
        avatarBtn.getAttribute('data-member-role') || ''
      );
      return;
    }

    if (event.target.closest('[data-lightbox-close]')) {
      closeLightbox();
      return;
    }

    const copyBtn = event.target.closest('[data-copy]');
    if (!copyBtn) return;
    const value = copyBtn.getAttribute('data-copy');
    const label = copyBtn.getAttribute('data-label') || 'Value';
    copyText(value, `Copied ${label}`);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  const allEmails = TEAM_MEMBERS.map((m) => m.email).join(', ');
  const copyAllBtn = document.getElementById('copyAllBtn');
  if (copyAllBtn) {
    copyAllBtn.addEventListener('click', () => copyText(allEmails, 'Copied all 4 team emails'));
  }

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const spotlight = document.querySelector('.bg-spotlight');
  if (spotlight && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      (event) => {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;
        spotlight.style.setProperty('--mx', `${x.toFixed(2)}%`);
        spotlight.style.setProperty('--my', `${y.toFixed(2)}%`);
      },
      { passive: true }
    );
  }
}

document.getElementById('year').textContent = new Date().getFullYear();
renderIdentity();
renderTeam();
renderProtocol();
renderCommsAndFooter();
bindEvents();
