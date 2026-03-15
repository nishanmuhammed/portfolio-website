// Typing animation for name
window.addEventListener('load', () => {
    const line2 = document.getElementById('line2');
    setTimeout(() => {
        line2.classList.add('filled');
        line2.style.transition = 'color 0.5s, -webkit-text-stroke 0.5s';
    }, 400);
});

// Intersection observer for reveal animations
const reveals = document.querySelectorAll('.reveal');
reveals.forEach(el => el.classList.add('hidden'));

const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.remove('hidden');
            e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width + '%';
            });
        }
    });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Skills section observer for bars
const skillsObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width + '%';
            });
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-group').forEach(el => skillsObs.observe(el));

// Contact form
function handleSubmit() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();
    if (!name || !email || !msg) return;
    document.querySelector('.form-submit').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
}

// Active nav link highlight
const sections = document.querySelectorAll('section[id], #hero');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
    });
    navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current
            ? 'var(--text)' : '';
    });
});