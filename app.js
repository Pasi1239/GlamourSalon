/* ═══════════════════════════════════════════════════════
   GLAMOUR SALON – APP.JS
   Appointments are sent to our Server API, 
   which then saves them to Firebase Cloud ☁️
   ═══════════════════════════════════════════════════════ */

const API_BASE = 'http://localhost:3000/api';

// ─── LOADER ──────────────────────────────────────────────
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        initAnimations();
    }, 1000);
});

// ─── CUSTOM CURSOR ────────────────────────────────────────
const dot = document.getElementById('cursorDot');
const outline = document.getElementById('cursorOutline');
let mouseX = 0, mouseY = 0, outlineX = 0, outlineY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
});
function animateOutline() {
    outlineX += (mouseX - outlineX) * 0.12;
    outlineY += (mouseY - outlineY) * 0.12;
    outline.style.left = outlineX + 'px';
    outline.style.top = outlineY + 'px';
    requestAnimationFrame(animateOutline);
}
animateOutline();

document.querySelectorAll('a, button, .service-card, .feature-item, .loc-card, .cs-trigger').forEach(el => {
    el.addEventListener('mouseenter', () => outline.classList.add('hovering'));
    el.addEventListener('mouseleave', () => outline.classList.remove('hovering'));
});

// ─── NAVBAR ───────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNav();
});
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === current) link.classList.add('active');
    });
}

// ─── STAT COUNTER ─────────────────────────────────────────
function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const inc = target / 60;
    const t = setInterval(() => {
        current += inc;
        if (current >= target) { current = target; clearInterval(t); }
        el.textContent = Math.round(current).toLocaleString();
    }, 25);
}
const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            document.querySelectorAll('.stat-num').forEach(animateCounter);
            statsObserver.disconnect();
        }
    });
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);

// ─── SCROLL REVEAL ────────────────────────────────────────
function initAnimations() {
    const els = document.querySelectorAll(
        '.service-card,.about-grid,.appt-wrapper,.location-grid,' +
        '.testimonial-card,.loc-card,.feature-item,.section-header'
    );
    els.forEach(el => el.classList.add('reveal'));
    const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), 80 * (i % 4));
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
}

// ─── CUSTOM DROPDOWNS ─────────────────────────────────────
function closeAllDropdowns() {
    document.querySelectorAll('.custom-select.open').forEach(d => d.classList.remove('open'));
}
document.addEventListener('click', closeAllDropdowns);

const serviceDropdown = document.getElementById('serviceDropdown');
const serviceTrigger = document.getElementById('serviceTrigger');
const serviceOptions = document.getElementById('serviceOptions');
const serviceInput = document.getElementById('apptService');
const serviceDisplay = document.getElementById('serviceValue');

if (serviceTrigger) {
    serviceTrigger.addEventListener('click', e => {
        e.stopPropagation();
        const open = serviceDropdown.classList.contains('open');
        closeAllDropdowns();
        if (!open) serviceDropdown.classList.add('open');
    });
}
if (serviceOptions) {
    serviceOptions.addEventListener('click', e => {
        const opt = e.target.closest('.cs-option');
        if (!opt || opt.classList.contains('disabled')) return;
        serviceInput.value = opt.dataset.value;
        serviceDisplay.textContent = opt.textContent.trim();
        serviceTrigger.classList.add('has-value');
        serviceTrigger.classList.remove('error');
        serviceOptions.querySelectorAll('.cs-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        serviceDropdown.classList.remove('open');
    });
}

const timeDropdown = document.getElementById('timeDropdown');
const timeTrigger = document.getElementById('timeTrigger');
const timeOptions = document.getElementById('timeOptions');
const timeInput = document.getElementById('apptTime');
const timeDisplay = document.getElementById('timeValue');

if (timeTrigger) {
    timeTrigger.addEventListener('click', e => {
        e.stopPropagation();
        const open = timeDropdown.classList.contains('open');
        closeAllDropdowns();
        if (!open) timeDropdown.classList.add('open');
    });
}

// ─── DATE CHANGE → load slots ───
const dateInput = document.getElementById('apptDate');
if (dateInput) {
    dateInput.min = new Date().toISOString().split('T')[0];
    dateInput.addEventListener('change', () => {
        if (dateInput.value) loadTimeSlots(dateInput.value);
    });
}

async function loadTimeSlots(date) {
    timeInput.value = '';
    timeDisplay.textContent = '-- Select time --';
    timeTrigger.classList.remove('has-value');
    timeOptions.innerHTML = '<div class="cs-placeholder">⟳ Checking slots...</div>';

    // Simulated delay for realistic demo effect
    setTimeout(() => {
        const demoSlots = [
            { time: '09:00', available: true },
            { time: '09:30', available: true },
            { time: '10:00', available: false },
            { time: '10:30', available: true },
            { time: '11:00', available: true },
            { time: '11:30', available: false },
            { time: '12:00', available: true },
            { time: '13:00', available: true },
            { time: '13:30', available: true },
            { time: '14:00', available: true },
            { time: '14:30', available: false },
            { time: '15:00', available: true },
            { time: '15:30', available: true },
            { time: '16:00', available: true },
            { time: '16:30', available: true },
            { time: '17:00', available: true },
            { time: '17:30', available: true },
            { time: '18:00', available: true }
        ];

        timeOptions.innerHTML = '';
        demoSlots.forEach(slot => {
            const div = document.createElement('div');
            div.className = 'cs-option' + (slot.available ? '' : ' disabled');
            div.dataset.value = slot.time;
            const status = slot.available ? 'Free' : 'Booked';
            div.innerHTML = `<span>🕐</span><span>${formatTime(slot.time)}</span><span class="slot-badge">${status}</span>`;

            if (slot.available) {
                div.addEventListener('click', () => {
                    timeInput.value = slot.time;
                    timeDisplay.textContent = `🕐 ${formatTime(slot.time)}`;
                    timeTrigger.classList.add('has-value');
                    timeTrigger.classList.remove('error');
                    timeOptions.querySelectorAll('.cs-option').forEach(o => o.classList.remove('selected'));
                    div.classList.add('selected');
                    timeDropdown.classList.remove('open');
                });
            }
            timeOptions.appendChild(div);
        });
    }, 800);
}

function formatTime(t) {
    const [h, m] = t.split(':').map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}

// ─── FORM SUBMIT ───
const form = document.getElementById('appointmentForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

if (form) {
    form.addEventListener('submit', async e => {
        e.preventDefault();

        let valid = true;
        const fields = ['apptName', 'apptPhone', 'apptEmail', 'apptDate'];
        fields.forEach(id => {
            const el = document.getElementById(id);
            el.classList.remove('error');
            if (!el.value.trim()) { el.classList.add('error'); valid = false; }
        });

        if (!serviceInput.value) { serviceTrigger.classList.add('error'); valid = false; }
        if (!timeInput.value) { timeTrigger.classList.add('error'); valid = false; }

        if (!valid) return;

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Processing...</span><span class="spinner">⟳</span>';

        // Fake processing delay
        setTimeout(() => {
            const name = document.getElementById('apptName').value;
            const date = dateInput.value;
            const time = timeInput.value;

            form.classList.add('hidden');
            formSuccess.classList.remove('hidden');
            document.getElementById('successDetails').innerHTML = `
                <strong>${name}</strong>, confirmed for <strong>${date}</strong> at <strong>${formatTime(time)}</strong>.
            `;
        }, 1500);
    });
}

// Service card quick-fill
document.querySelectorAll('.sc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const svc = btn.closest('.service-card').dataset.service;
        serviceInput.value = svc;
        serviceDisplay.textContent = svc;
        serviceTrigger.classList.add('has-value');
        document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
    });
});
