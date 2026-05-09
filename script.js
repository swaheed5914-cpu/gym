// 1. DIGITAL CLOCK
function updateClock() {
    const clock = document.getElementById('digitalClock');
    if (clock) clock.innerText = new Date().toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// 2. BMI CALCULATOR
const calcBtn = document.getElementById('calcBtn');
if (calcBtn) {
    calcBtn.addEventListener('click', () => {
        const w = parseFloat(document.getElementById('weight').value);
        const h = parseFloat(document.getElementById('height').value) / 100;
        const res = document.getElementById('bmiResult');
        const bar = document.getElementById('bmiBar');
        const container = document.querySelector('.gauge-container');
        if (w > 0 && h > 0) {
            const bmi = (w / (h * h)).toFixed(1);
            let category = '', color = '', emoji = '';
            if      (bmi < 18.5) { category = 'Underweight';    color = '#3498db'; emoji = '💧'; }
            else if (bmi < 25)   { category = 'Healthy Weight'; color = '#2ecc71'; emoji = '✅'; }
            else if (bmi < 30)   { category = 'Overweight';     color = '#f1c40f'; emoji = '⚠️'; }
            else                  { category = 'Obese';          color = '#e74c3c'; emoji = '🔴'; }
            container.style.display = 'block';
            bar.style.width = Math.min(bmi * 2.5, 100) + '%';
            bar.style.background = color;
            res.innerHTML = `${emoji} Your BMI is <strong style="color:${color}">${bmi}</strong> — <span style="color:${color}">${category}</span>`;
        } else {
            alert('Please enter valid weight and height!');
        }
    });
}

// 3. LOGIN VALIDATION
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email    = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const errMsg   = document.getElementById('errorMsg');
        if (!email.includes('@') || !email.includes('.')) {
            errMsg.textContent = '⚠ Please enter a valid email address.'; return;
        }
        if (password.length < 6) {
            errMsg.textContent = '⚠ Password must be at least 6 characters.'; return;
        }
        errMsg.textContent = '';
        window.location.href = 'index.html';
    });
}

// 4. CONTACT FORM
const sendBtn = document.getElementById('sendBtn');
if (sendBtn) {
    sendBtn.addEventListener('click', () => {
        const name    = document.getElementById('contactName')?.value.trim();
        const email   = document.getElementById('contactEmail')?.value.trim();
        const message = document.getElementById('contactMessage')?.value.trim();
        const toast   = document.getElementById('successToast');
        if (!name || !email || !message) { alert('Please fill in all required fields.'); return; }
        sendBtn.textContent = 'SENDING...';
        sendBtn.disabled = true;
        setTimeout(() => {
            sendBtn.textContent = 'SENT ✓';
            sendBtn.style.background = '#1a6b3a';
            if (toast) toast.classList.add('show');
            document.getElementById('contactName').value = '';
            document.getElementById('contactEmail').value = '';
            document.getElementById('contactMessage').value = '';
        }, 1200);
    });
}

// 5. JOIN CLASS BUTTONS
document.querySelectorAll('.join-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const card = this.closest('.class-card');
        const name = card?.querySelector('h3')?.textContent || 'this class';
        alert(`You've joined "${name}"! We'll email your confirmation.`);
    });
});

// 6. SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.class-card, .trainer-card, .price-card, .bmi-card, .info-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
});