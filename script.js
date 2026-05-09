// 1. DIGITAL CLOCK
function updateClock() {
    const clock = document.getElementById('digitalClock');
    if (clock) clock.innerText = new Date().toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// 2. BMI & NUTRITION CALCULATOR
const calcBtn = document.getElementById('calcBtn');
if (calcBtn) {
    calcBtn.addEventListener('click', () => {
        const w = parseFloat(document.getElementById('weight').value);
        const h = parseFloat(document.getElementById('height').value) / 100;
        const hCm = parseFloat(document.getElementById('height').value);
        const age = parseFloat(document.getElementById('age')?.value);
        const gender = document.getElementById('gender')?.value;
        const activity = parseFloat(document.getElementById('activity')?.value);
        const res = document.getElementById('bmiResult');
        const bar = document.getElementById('bmiBar');
        const container = document.querySelector('.gauge-container');
        const nutritionResult = document.getElementById('nutritionResult');

        if (!(w > 0 && h > 0)) {
            alert('Please enter valid weight and height!');
            return;
        }

        // --- BMI ---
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

        // --- NUTRITION (needs age, gender, activity) ---
        if (!(age > 0) || !gender || !activity) {
            if (nutritionResult) {
                nutritionResult.innerHTML = `<p style="color:var(--ash);margin-top:12px">💡 Fill in <strong>Age</strong>, <strong>Gender</strong>, and <strong>Activity Level</strong> to also get your protein, carbs & meal plan.</p>`;
            }
            return;
        }

        // Mifflin-St Jeor BMR formula
        let bmr;
        if (gender === 'male') {
            bmr = 10 * w + 6.25 * hCm - 5 * age + 5;
        } else {
            bmr = 10 * w + 6.25 * hCm - 5 * age - 161;
        }

        const tdee = Math.round(bmr * activity); // Total Daily Energy Expenditure
        const protein = Math.round(w * 2.0);     // 2g per kg bodyweight
        const fat = Math.round(tdee * 0.25 / 9); // 25% of calories from fat
        const carbCalories = tdee - (protein * 4) - (fat * 9);
        const carbs = Math.round(carbCalories / 4);

        // Meal count recommendation based on calories
        let meals, mealPlan;
        if (tdee < 1800) {
            meals = 3;
            mealPlan = '3 main meals';
        } else if (tdee < 2500) {
            meals = 4;
            mealPlan = '3 main meals + 1 snack';
        } else if (tdee < 3200) {
            meals = 5;
            mealPlan = '3 main meals + 2 snacks';
        } else {
            meals = 6;
            mealPlan = '3 main meals + 3 snacks';
        }

        const perMealCal = Math.round(tdee / meals);
        const perMealProtein = Math.round(protein / meals);
        const perMealCarbs = Math.round(carbs / meals);

        if (nutritionResult) {
            nutritionResult.innerHTML = `
                <div class="nutrition-grid">
                    <div class="nutri-item">
                        <span class="nutri-icon">🔥</span>
                        <span class="nutri-value">${tdee}</span>
                        <span class="nutri-label">Daily Calories</span>
                    </div>
                    <div class="nutri-item">
                        <span class="nutri-icon">🥩</span>
                        <span class="nutri-value">${protein}g</span>
                        <span class="nutri-label">Daily Protein</span>
                    </div>
                    <div class="nutri-item">
                        <span class="nutri-icon">🍚</span>
                        <span class="nutri-value">${carbs}g</span>
                        <span class="nutri-label">Daily Carbs</span>
                    </div>
                    <div class="nutri-item">
                        <span class="nutri-icon">🥑</span>
                        <span class="nutri-value">${fat}g</span>
                        <span class="nutri-label">Daily Fat</span>
                    </div>
                    <div class="nutri-item highlight">
                        <span class="nutri-icon">🍽️</span>
                        <span class="nutri-value">${meals} Meals</span>
                        <span class="nutri-label">${mealPlan}</span>
                    </div>
                    <div class="nutri-item">
                        <span class="nutri-icon">📊</span>
                        <span class="nutri-value">~${perMealCal} cal</span>
                        <span class="nutri-label">Per Meal (~${perMealProtein}g P, ~${perMealCarbs}g C)</span>
                    </div>
                </div>
            `;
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

// 7. WORKOUT PLAN GENERATOR
const workoutDB = {
    chest: {
        name: 'Chest', icon: '🏋️',
        exercises: [
            { name: 'Barbell Bench Press', sets: '4', reps: '8-10', rest: '90s', difficulty: 'Intermediate', tip: 'Keep your back slightly arched and feet flat on the floor.' },
            { name: 'Incline Dumbbell Press', sets: '3', reps: '10-12', rest: '75s', difficulty: 'Intermediate', tip: 'Set the bench to 30-45 degrees for upper chest activation.' },
            { name: 'Cable Flyes', sets: '3', reps: '12-15', rest: '60s', difficulty: 'Beginner', tip: 'Squeeze at the peak contraction for maximum engagement.' },
            { name: 'Push-Ups (Weighted)', sets: '3', reps: '15-20', rest: '60s', difficulty: 'Beginner', tip: 'Place a plate on your back for added resistance.' },
            { name: 'Dips (Chest Focus)', sets: '3', reps: '10-12', rest: '75s', difficulty: 'Advanced', tip: 'Lean forward slightly to target the chest over triceps.' }
        ]
    },
    back: {
        name: 'Back', icon: '💪',
        exercises: [
            { name: 'Deadlift', sets: '4', reps: '6-8', rest: '120s', difficulty: 'Advanced', tip: 'Keep your spine neutral and drive through your heels.' },
            { name: 'Pull-Ups', sets: '4', reps: '8-12', rest: '90s', difficulty: 'Intermediate', tip: 'Use a full range of motion — dead hang to chin over bar.' },
            { name: 'Barbell Bent-Over Row', sets: '4', reps: '8-10', rest: '90s', difficulty: 'Intermediate', tip: 'Keep your torso at roughly 45 degrees and pull to your navel.' },
            { name: 'Seated Cable Row', sets: '3', reps: '10-12', rest: '75s', difficulty: 'Beginner', tip: 'Squeeze your shoulder blades together at the end.' },
            { name: 'Face Pulls', sets: '3', reps: '15-20', rest: '60s', difficulty: 'Beginner', tip: 'Great for rear delts and rotator cuff health.' }
        ]
    },
    shoulders: {
        name: 'Shoulders', icon: '🔝',
        exercises: [
            { name: 'Overhead Press (Barbell)', sets: '4', reps: '8-10', rest: '90s', difficulty: 'Intermediate', tip: 'Brace your core and avoid excessive back arching.' },
            { name: 'Lateral Raises', sets: '4', reps: '12-15', rest: '60s', difficulty: 'Beginner', tip: 'Lift to shoulder height with a slight bend in elbows.' },
            { name: 'Arnold Press', sets: '3', reps: '10-12', rest: '75s', difficulty: 'Intermediate', tip: 'Rotate palms from facing you to facing forward as you press.' },
            { name: 'Rear Delt Flyes', sets: '3', reps: '12-15', rest: '60s', difficulty: 'Beginner', tip: 'Bend forward and squeeze your shoulder blades.' },
            { name: 'Upright Row', sets: '3', reps: '10-12', rest: '60s', difficulty: 'Intermediate', tip: 'Pull the bar to chest height, keeping it close to your body.' }
        ]
    },
    legs: {
        name: 'Legs', icon: '🦵',
        exercises: [
            { name: 'Barbell Squat', sets: '4', reps: '8-10', rest: '120s', difficulty: 'Intermediate', tip: 'Go at least parallel — thighs parallel to the floor.' },
            { name: 'Romanian Deadlift', sets: '4', reps: '10-12', rest: '90s', difficulty: 'Intermediate', tip: 'Keep a slight knee bend and hinge at the hips.' },
            { name: 'Leg Press', sets: '3', reps: '12-15', rest: '90s', difficulty: 'Beginner', tip: 'Place feet shoulder-width apart on the platform.' },
            { name: 'Walking Lunges', sets: '3', reps: '12 each', rest: '75s', difficulty: 'Beginner', tip: 'Take long strides and keep your torso upright.' },
            { name: 'Calf Raises', sets: '4', reps: '15-20', rest: '45s', difficulty: 'Beginner', tip: 'Pause at the top for a full contraction.' }
        ]
    },
    arms: {
        name: 'Arms', icon: '💪',
        exercises: [
            { name: 'Barbell Curl', sets: '4', reps: '10-12', rest: '60s', difficulty: 'Beginner', tip: 'Keep elbows pinned to your sides — no swinging.' },
            { name: 'Tricep Dips', sets: '3', reps: '10-12', rest: '75s', difficulty: 'Intermediate', tip: 'Keep your body upright to isolate the triceps.' },
            { name: 'Hammer Curls', sets: '3', reps: '12-15', rest: '60s', difficulty: 'Beginner', tip: 'Targets the brachialis for thicker-looking arms.' },
            { name: 'Overhead Tricep Extension', sets: '3', reps: '10-12', rest: '60s', difficulty: 'Beginner', tip: 'Use a dumbbell or rope attachment — stretch fully at the bottom.' },
            { name: 'Preacher Curl', sets: '3', reps: '10-12', rest: '60s', difficulty: 'Intermediate', tip: 'Eliminates momentum for strict bicep isolation.' }
        ]
    },
    core: {
        name: 'Core', icon: '🎯',
        exercises: [
            { name: 'Hanging Leg Raises', sets: '4', reps: '12-15', rest: '60s', difficulty: 'Intermediate', tip: 'Avoid swinging — controlled movement is key.' },
            { name: 'Plank Hold', sets: '3', reps: '45-60s', rest: '45s', difficulty: 'Beginner', tip: 'Keep a straight line from head to heels.' },
            { name: 'Russian Twists', sets: '3', reps: '20 total', rest: '45s', difficulty: 'Beginner', tip: 'Hold a weight plate and twist side to side.' },
            { name: 'Ab Wheel Rollout', sets: '3', reps: '10-12', rest: '60s', difficulty: 'Advanced', tip: 'Roll out slowly and brace your core throughout.' },
            { name: 'Cable Woodchops', sets: '3', reps: '12 each', rest: '60s', difficulty: 'Intermediate', tip: 'Rotate through your torso, not just your arms.' }
        ]
    },
    fullbody: {
        name: 'Full Body', icon: '⚡',
        exercises: [
            { name: 'Barbell Squat', sets: '4', reps: '8-10', rest: '120s', difficulty: 'Intermediate', tip: 'The king of compound lifts — hit quads, glutes, and core.' },
            { name: 'Bench Press', sets: '4', reps: '8-10', rest: '90s', difficulty: 'Intermediate', tip: 'Press the bar to your mid-chest and drive back up.' },
            { name: 'Barbell Row', sets: '3', reps: '10-12', rest: '75s', difficulty: 'Intermediate', tip: 'Pull the bar to your lower chest for full back engagement.' },
            { name: 'Overhead Press', sets: '3', reps: '8-10', rest: '90s', difficulty: 'Intermediate', tip: 'A full-body stabilizer — core and shoulders working together.' },
            { name: 'Burpees', sets: '3', reps: '12-15', rest: '60s', difficulty: 'Beginner', tip: 'Great finisher — builds explosive power and endurance.' }
        ]
    }
};

document.querySelectorAll('.muscle-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        // Active state
        document.querySelectorAll('.muscle-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const muscle = this.dataset.muscle;
        const data = workoutDB[muscle];
        if (!data) return;

        const titleEl = document.getElementById('selectedMuscle');
        const planEl = document.getElementById('workoutPlan');
        if (!titleEl || !planEl) return;

        titleEl.innerHTML = `<span class="workout-title-icon">${data.icon}</span> ${data.name} Workout Plan <span class="exercise-count">${data.exercises.length} exercises</span>`;

        planEl.innerHTML = data.exercises.map((ex, i) => {
            const diffColor = ex.difficulty === 'Beginner' ? '#2ecc71' : ex.difficulty === 'Intermediate' ? '#f1c40f' : '#e74c3c';
            return `
                <div class="exercise-card" style="animation-delay:${i * 0.08}s">
                    <div class="exercise-num">${String(i + 1).padStart(2, '0')}</div>
                    <h4>${ex.name}</h4>
                    <div class="exercise-meta">
                        <span class="ex-tag">🔄 ${ex.sets} sets</span>
                        <span class="ex-tag">🎯 ${ex.reps} reps</span>
                        <span class="ex-tag">⏱ ${ex.rest} rest</span>
                    </div>
                    <span class="diff-badge" style="background:${diffColor}20;color:${diffColor};border:1px solid ${diffColor}40">${ex.difficulty}</span>
                    <p class="exercise-tip">💡 ${ex.tip}</p>
                </div>
            `;
        }).join('');
    });
});

// 8. PROGRESS TRACKER (Weight Logger + Chart)
const logWeightBtn = document.getElementById('logWeightBtn');
if (logWeightBtn) {
    const trackerDateInput = document.getElementById('trackerDate');
    // Default date to today
    if (trackerDateInput) trackerDateInput.value = new Date().toISOString().split('T')[0];

    function getWeightData() {
        return JSON.parse(localStorage.getItem('ironcore_weight_log') || '[]');
    }
    function saveWeightData(data) {
        localStorage.setItem('ironcore_weight_log', JSON.stringify(data));
    }

    function drawChart() {
        const canvas = document.getElementById('progressChart');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const data = getWeightData();
        const W = canvas.width, H = canvas.height;
        const pad = { top: 30, right: 30, bottom: 50, left: 55 };

        ctx.clearRect(0, 0, W, H);

        if (data.length === 0) {
            ctx.fillStyle = '#555';
            ctx.font = '16px Poppins, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('No data yet — log your first weight entry above!', W / 2, H / 2);
            return;
        }

        const weights = data.map(d => d.weight);
        const minW = Math.floor(Math.min(...weights) - 2);
        const maxW = Math.ceil(Math.max(...weights) + 2);
        const rangeW = maxW - minW || 1;

        const chartW = W - pad.left - pad.right;
        const chartH = H - pad.top - pad.bottom;

        // Grid lines
        ctx.strokeStyle = '#2a2a2a';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 5; i++) {
            const y = pad.top + (chartH / 5) * i;
            ctx.beginPath();
            ctx.moveTo(pad.left, y);
            ctx.lineTo(W - pad.right, y);
            ctx.stroke();
            // Y labels
            const val = (maxW - (rangeW / 5) * i).toFixed(1);
            ctx.fillStyle = '#888';
            ctx.font = '11px Poppins, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(val + ' kg', pad.left - 8, y + 4);
        }

        // Points
        const points = data.map((d, i) => ({
            x: pad.left + (data.length === 1 ? chartW / 2 : (i / (data.length - 1)) * chartW),
            y: pad.top + chartH - ((d.weight - minW) / rangeW) * chartH,
            date: d.date,
            weight: d.weight
        }));

        // Area fill
        ctx.beginPath();
        ctx.moveTo(points[0].x, pad.top + chartH);
        points.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.lineTo(points[points.length - 1].x, pad.top + chartH);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
        grad.addColorStop(0, 'rgba(255,77,5,0.25)');
        grad.addColorStop(1, 'rgba(255,77,5,0.02)');
        ctx.fillStyle = grad;
        ctx.fill();

        // Line
        ctx.beginPath();
        ctx.strokeStyle = '#ff4d05';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
        ctx.stroke();

        // Dots + labels
        points.forEach((p, i) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#ff4d05';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#161616';
            ctx.fill();

            // X labels (dates)
            if (data.length <= 15 || i % Math.ceil(data.length / 12) === 0) {
                ctx.fillStyle = '#888';
                ctx.font = '10px Poppins, sans-serif';
                ctx.textAlign = 'center';
                const label = p.date.slice(5); // MM-DD
                ctx.save();
                ctx.translate(p.x, pad.top + chartH + 16);
                ctx.rotate(-0.4);
                ctx.fillText(label, 0, 0);
                ctx.restore();
            }
        });

        // Change indicator
        if (data.length >= 2) {
            const diff = (weights[weights.length - 1] - weights[0]).toFixed(1);
            const sign = diff > 0 ? '+' : '';
            const color = diff > 0 ? '#e74c3c' : diff < 0 ? '#2ecc71' : '#888';
            ctx.fillStyle = color;
            ctx.font = 'bold 13px Oswald, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(`${sign}${diff} kg total`, W - pad.right, pad.top - 10);
        }
    }

    function renderHistory() {
        const el = document.getElementById('progressHistory');
        if (!el) return;
        const data = getWeightData();
        if (data.length === 0) { el.innerHTML = ''; return; }

        const rows = data.slice().reverse().slice(0, 10).map((d, i) => {
            const prev = data.slice().reverse()[i + 1];
            let changeHtml = '';
            if (prev) {
                const diff = (d.weight - prev.weight).toFixed(1);
                const color = diff > 0 ? '#e74c3c' : diff < 0 ? '#2ecc71' : '#888';
                const arrow = diff > 0 ? '▲' : diff < 0 ? '▼' : '—';
                changeHtml = `<span style="color:${color}">${arrow} ${Math.abs(diff)} kg</span>`;
            } else {
                changeHtml = '<span style="color:#555">—</span>';
            }
            return `<tr><td>${d.date}</td><td><strong>${d.weight}</strong> kg</td><td>${changeHtml}</td><td><button class="delete-log-btn" data-index="${data.length - 1 - i}" title="Delete">✕</button></td></tr>`;
        }).join('');

        el.innerHTML = `
            <table class="history-table">
                <thead><tr><th>Date</th><th>Weight</th><th>Change</th><th></th></tr></thead>
                <tbody>${rows}</tbody>
            </table>
            ${data.length > 0 ? `<button id="clearAllLogs" class="clear-all-btn">🗑 Clear All Data</button>` : ''}
        `;

        // Delete individual
        el.querySelectorAll('.delete-log-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.dataset.index);
                const d = getWeightData();
                d.splice(idx, 1);
                saveWeightData(d);
                drawChart();
                renderHistory();
            });
        });

        // Clear all
        const clearBtn = document.getElementById('clearAllLogs');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if (confirm('Delete all weight entries?')) {
                    saveWeightData([]);
                    drawChart();
                    renderHistory();
                }
            });
        }
    }

    logWeightBtn.addEventListener('click', () => {
        const wInput = document.getElementById('trackerWeight');
        const dInput = document.getElementById('trackerDate');
        const w = parseFloat(wInput.value);
        const d = dInput.value;
        if (!(w > 0) || !d) { alert('Please enter a valid weight and date.'); return; }

        const data = getWeightData();
        // Check for duplicate date
        const existIdx = data.findIndex(e => e.date === d);
        if (existIdx >= 0) {
            data[existIdx].weight = w; // overwrite
        } else {
            data.push({ date: d, weight: w });
        }
        data.sort((a, b) => a.date.localeCompare(b.date));
        saveWeightData(data);
        wInput.value = '';
        drawChart();
        renderHistory();
    });

    // Initial render
    drawChart();
    renderHistory();
}

// 9. SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.class-card, .trainer-card, .price-card, .bmi-card, .info-card, .exercise-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
});