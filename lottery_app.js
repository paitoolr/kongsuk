// LottoPredictor Application Logic
const DEFAULT_DRAWS = [
    { date: "16 พ.ค. 2026", number: "45" },
    { date: "02 พ.ค. 2026", number: "78" },
    { date: "16 เม.ย. 2026", number: "23" },
    { date: "01 เม.ย. 2026", number: "92" },
    { date: "16 มี.ค. 2026", number: "15" },
    { date: "01 มี.ค. 2026", number: "60" },
    { date: "16 ก.พ. 2026", number: "38" },
    { date: "01 ก.พ. 2026", number: "47" },
    { date: "16 ม.ค. 2026", number: "09" },
    { date: "30 ธ.ค. 2025", number: "85" },
    { date: "16 ธ.ค. 2025", number: "22" },
    { date: "01 ธ.ค. 2025", number: "64" },
    { date: "16 พ.ย. 2025", number: "71" },
    { date: "01 พ.ย. 2025", number: "53" },
    { date: "16 ต.ค. 2025", number: "89" },
    { date: "01 ต.ค. 2025", number: "30" },
    { date: "16 ก.ย. 2025", number: "42" },
    { date: "01 ก.ย. 2025", number: "17" },
    { date: "16 ส.ค. 2025", number: "66" },
    { date: "01 ส.ค. 2025", number: "50" },
    { date: "16 ก.ค. 2025", number: "83" },
    { date: "01 ก.ค. 2025", number: "28" },
    { date: "16 มิ.ย. 2025", number: "95" },
    { date: "01 มิ.ย. 2025", number: "14" },
    { date: "16 พ.ค. 2025", number: "39" },
    { date: "02 พ.ค. 2025", number: "62" },
    { date: "16 เม.ย. 2025", number: "70" },
    { date: "01 เม.ย. 2025", number: "81" },
    { date: "16 มี.ค. 2025", number: "05" },
    { date: "01 มี.ค. 2025", number: "48" },
    { date: "16 ก.พ. 2025", number: "93" },
    { date: "01 ก.พ. 2025", number: "27" },
    { date: "16 ม.ค. 2025", number: "51" },
    { date: "30 ธ.ค. 2024", number: "19" },
    { date: "16 ธ.ค. 2024", number: "86" },
    { date: "01 ธ.ค. 2024", number: "33" },
    { date: "16 พ.ย. 2024", number: "57" },
    { date: "01 พ.ย. 2024", number: "20" },
    { date: "16 ต.ค. 2024", number: "04" },
    { date: "01 ต.ค. 2024", number: "88" },
    { date: "16 ก.ย. 2024", number: "37" },
    { date: "01 ก.ย. 2024", number: "94" },
    { date: "16 ส.ค. 2024", number: "21" },
    { date: "01 ส.ค. 2024", number: "46" },
    { date: "16 ก.ค. 2024", number: "63" },
    { date: "01 ก.ค. 2024", number: "10" },
    { date: "16 มิ.ย. 2024", number: "18" },
    { date: "01 มิ.ย. 2024", number: "75" },
    { date: "16 พ.ค. 2024", number: "90" },
    { date: "02 พ.ค. 2024", number: "52" },
    { date: "16 เม.ย. 2024", number: "60" },
    { date: "01 เม.ย. 2024", number: "14" },
    { date: "16 มี.ค. 2024", number: "78" },
    { date: "01 มี.ค. 2024", number: "09" },
    { date: "16 ก.พ. 2024", number: "43" },
    { date: "01 ก.พ. 2024", number: "85" },
    { date: "16 ม.ค. 2024", number: "61" }
];

// App state
let draws = [];
let tensFreq = Array(10).fill(0);
let unitsFreq = Array(10).fill(0);
let overallFreq = {};
let activeTab = "tens";
let isSpinning = false;

// Audio synth context for sound effects
let audioCtx = null;
function playTickSound() {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.04);
    } catch (e) {
        // Fallback silently if audio blocked
    }
}

// Initialise App
document.addEventListener('DOMContentLoaded', () => {
    loadDatabase();
    setupEventListeners();
});

// Load database from localStorage or default
function loadDatabase() {
    const saved = localStorage.getItem('lotto_draws');
    if (saved) {
        try {
            draws = jsonParseSafe(saved, DEFAULT_DRAWS);
        } catch(e) {
            draws = [...DEFAULT_DRAWS];
        }
    } else {
        draws = [...DEFAULT_DRAWS];
    }
    
    // Sort draws so newest is first in data, but ensure logical statistics calculation
    updateLottoStats();
    renderUI();
}

function jsonParseSafe(str, fallback) {
    try { return JSON.parse(str); } catch (e) { return fallback; }
}

// Calculate statistical frequencies
function updateLottoStats() {
    // Reset frequencies
    tensFreq.fill(0);
    unitsFreq.fill(0);
    overallFreq = {};
    
    draws.forEach(d => {
        const numStr = formatNumberString(d.number);
        const t = parseInt(numStr[0]);
        const u = parseInt(numStr[1]);
        
        if (!isNaN(t)) tensFreq[t]++;
        if (!isNaN(u)) unitsFreq[u]++;
        
        overallFreq[numStr] = (overallFreq[numStr] || 0) + 1;
    });
}

function formatNumberString(num) {
    let s = num.toString().trim();
    if (s.length === 1) s = "0" + s;
    return s;
}

// Render interface components
function renderUI() {
    // 1. Total draws badge
    document.getElementById('total-draws').textContent = draws.length;
    
    // 2. Statistics table body
    const tableBody = document.getElementById('draws-table-body');
    tableBody.innerHTML = '';
    
    draws.forEach((d, idx) => {
        const row = document.createElement('tr');
        const numStr = formatNumberString(d.number);
        row.innerHTML = `
            <td>${draws.length - idx}</td>
            <td>${d.date}</td>
            <td class="lotto-number-cell">${numStr}</td>
        `;
        tableBody.appendChild(row);
    });

    // 3. Overall Top Pair Info Card
    let maxCount = 0;
    let topPair = "--";
    for (const [num, count] of Object.entries(overallFreq)) {
        if (count > maxCount) {
            maxCount = count;
            topPair = num;
        }
    }
    document.getElementById('top-pair').textContent = `${topPair} (ออก ${maxCount} ครั้ง)`;

    // 4. Overdue/Coldest number
    let coldestNum = "--";
    let maxDistance = 0;
    
    // Check numbers 00 to 99
    for (let i = 0; i < 100; i++) {
        const numStr = formatNumberString(i);
        let distance = draws.length; // Max default if never appeared
        
        const appearanceIdx = draws.findIndex(d => formatNumberString(d.number) === numStr);
        if (appearanceIdx !== -1) {
            distance = appearanceIdx; // Index represents draws ago since newest is first
        }
        
        if (distance > maxDistance) {
            maxDistance = distance;
            coldestNum = numStr;
        }
    }
    document.getElementById('coldest-number').textContent = `${coldestNum} (ค้าง ${maxDistance} งวด)`;

    // 5. Render active chart
    renderChart();
}

// Render bar charts using custom CSS progress grids
function renderChart() {
    const chartEl = document.getElementById('freq-chart');
    chartEl.innerHTML = '';
    
    const freqData = activeTab === "tens" ? tensFreq : unitsFreq;
    const maxVal = Math.max(...freqData, 1); // Avoid division by zero
    
    freqData.forEach((val, num) => {
        const pct = (val / maxVal) * 100;
        
        const row = document.createElement('div');
        row.className = 'chart-row';
        row.innerHTML = `
            <div class="digit-label">${num}</div>
            <div class="bar-wrapper">
                <div class="bar" style="width: 0%;"></div>
            </div>
            <div class="value-label">${val} ครั้ง</div>
        `;
        chartEl.appendChild(row);
        
        // Trigger width transition smoothly on next tick
        setTimeout(() => {
            const bar = row.querySelector('.bar');
            if (bar) bar.style.width = `${pct}%`;
        }, 50);
    });
}

// Event Listeners setup
function setupEventListeners() {
    const algoSelector = document.getElementById('algo-selector');
    const algoNameEl = document.getElementById('prediction-algorithm-name');
    const algoDescEl = document.getElementById('prediction-desc');
    
    // 1. Algo description update
    const algoInfos = {
        freq_split: {
            name: "สูตรวิเคราะห์ความถี่แยกหลัก",
            desc: "คำนวณสถิติหลักสิบและหลักหน่วยแยกจากกัน ดึงตัวเลขที่ออกซ้ำบ่อยที่สุดมาประกอบเป็นเลขเด็ดสองตัว"
        },
        freq_pair: {
            name: "สูตรจับคู่สองตัวออกบ่อยสูงสุด",
            desc: "สืบค้นคู่เลขท้าย 2 ตัวเต็มรูปแบบ (00-99) ที่เคยปรากฏขึ้นซ้ำกันบ่อยครั้งที่สุดในฐานข้อมูลประวัติทั้งหมด"
        },
        overdue: {
            name: "สูตรวิเคราะห์เลขค้างนาน",
            desc: "ตรวจสอบตัวเลขที่ไม่เคยออกรางวัลยาวนานที่สุด (Overdue) โดยอ้างอิงหลักสถิติที่จะมีโอกาสวนกลับมาออกชดเชย"
        },
        markov: {
            name: "สูตรวิเคราะห์ห่วงโซ่ความน่าจะเป็น",
            desc: "ใช้หลักการลูกโซ่มาร์คอฟ (Markov Chain) ค้นหาเลขงวดก่อนหน้า แล้ววิเคราะห์ว่าตัวเลขใดมีโอกาสตามมาสูงสุด"
        }
    };
    
    algoSelector.addEventListener('change', (e) => {
        const info = algoInfos[e.target.value];
        if (info) {
            algoNameEl.textContent = info.name;
            algoDescEl.textContent = info.desc;
        }
    });

    // 2. Tab switcher for chart
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeTab = btn.dataset.tab;
            renderChart();
        });
    });

    // 3. Add draw modal toggles
    const addModal = document.getElementById('add-modal');
    document.getElementById('btn-open-add-modal').addEventListener('click', () => {
        // Pre-fill date placeholder with realistic default
        const today = new Date();
        const months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ศ.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
        document.getElementById('draw-date').value = `${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear() + 543}`;
        document.getElementById('draw-number').value = '';
        addModal.classList.remove('hidden');
    });
    
    document.getElementById('btn-close-modal').addEventListener('click', () => addModal.classList.add('hidden'));
    document.getElementById('btn-cancel-modal').addEventListener('click', () => addModal.classList.add('hidden'));

    // 4. Handle Add Draw Form Submit
    document.getElementById('add-draw-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const dateVal = document.getElementById('draw-date').value.trim();
        let numVal = parseInt(document.getElementById('draw-number').value);
        
        if (dateVal && !isNaN(numVal) && numVal >= 0 && numVal <= 99) {
            const numStr = formatNumberString(numVal);
            // Insert at the beginning (newest first)
            draws.unshift({ date: dateVal, number: numStr });
            localStorage.setItem('lotto_draws', JSON.stringify(draws));
            loadDatabase();
            addModal.classList.add('hidden');
        }
    });

    // 5. Reset Database trigger
    document.getElementById('btn-reset-db').addEventListener('click', () => {
        if (confirm("คุณต้องการล้างข้อมูลทั้งหมดแล้วรีเซ็ตกลับเป็นค่าเริ่มต้นใช่หรือไม่?")) {
            localStorage.removeItem('lotto_draws');
            loadDatabase();
        }
    });

    // 6. Main Predict/Calculate action
    document.getElementById('btn-predict').addEventListener('click', runLotteryPrediction);
}

// Calculate the predicted numbers based on selected formula
function getPredictionResult(algo) {
    if (algo === "freq_split") {
        // Find most frequent Tens digit
        let maxTens = 0, tensDigit = 0;
        tensFreq.forEach((val, idx) => {
            if (val > maxTens) { maxTens = val; tensDigit = idx; }
        });
        
        // Find most frequent Units digit
        let maxUnits = 0, unitsDigit = 0;
        unitsFreq.forEach((val, idx) => {
            if (val > maxUnits) { maxUnits = val; unitsDigit = idx; }
        });
        return formatNumberString(tensDigit * 10 + unitsDigit);
    }
    
    else if (algo === "freq_pair") {
        let maxCount = 0;
        let bestPair = "00";
        for (const [num, count] of Object.entries(overallFreq)) {
            if (count > maxCount) { maxCount = count; bestPair = num; }
        }
        return bestPair;
    }
    
    else if (algo === "overdue") {
        let coldestNum = "00";
        let maxDistance = 0;
        for (let i = 0; i < 100; i++) {
            const numStr = formatNumberString(i);
            let distance = draws.length;
            const appearanceIdx = draws.findIndex(d => formatNumberString(d.number) === numStr);
            if (appearanceIdx !== -1) distance = appearanceIdx;
            
            if (distance > maxDistance) { maxDistance = distance; coldestNum = numStr; }
        }
        return coldestNum;
    }
    
    else if (algo === "markov") {
        // Markov Sequence Transition Prediction
        if (draws.length < 2) return "78"; // fallback default
        
        // Find the most recent draw
        const lastDrawNum = formatNumberString(draws[0].number);
        
        // Analyze history: check what numbers followed `lastDrawNum`
        const transitions = {};
        for (let i = 0; i < draws.length - 1; i++) {
            const current = formatNumberString(draws[i + 1].number);
            const next = formatNumberString(draws[i].number);
            
            if (current === lastDrawNum) {
                transitions[next] = (transitions[next] || 0) + 1;
            }
        }
        
        // Find most frequent transition
        let maxTransitionCount = 0;
        let predictedTransition = "";
        for (const [num, count] of Object.entries(transitions)) {
            if (count > maxTransitionCount) {
                maxTransitionCount = count;
                predictedTransition = num;
            }
        }
        
        if (predictedTransition) {
            return predictedTransition;
        } else {
            // Fallback: If last draw has no historical transitions, predict based on digit range transitions
            const rangeStart = Math.floor(parseInt(lastDrawNum) / 10) * 10;
            const rangeEnd = rangeStart + 9;
            
            const rangeTransitions = {};
            for (let i = 0; i < draws.length - 1; i++) {
                const currentVal = parseInt(draws[i+1].number);
                const next = formatNumberString(draws[i].number);
                if (currentVal >= rangeStart && currentVal <= rangeEnd) {
                    rangeTransitions[next] = (rangeTransitions[next] || 0) + 1;
                }
            }
            
            let maxRangeCount = 0;
            let predictedRangeTransition = "52";
            for (const [num, count] of Object.entries(rangeTransitions)) {
                if (count > maxRangeCount) {
                    maxRangeCount = count;
                    predictedRangeTransition = num;
                }
            }
            return predictedRangeTransition;
        }
    }
    return "00";
}

// Roll lottery animation and reveal results
function runLotteryPrediction() {
    if (isSpinning) return;
    isSpinning = true;
    
    const btnPredict = document.getElementById('btn-predict');
    const ballTens = document.getElementById('digit-tens');
    const ballUnits = document.getElementById('digit-units');
    const algoSelector = document.getElementById('algo-selector');
    
    // Add shake animation style class
    ballTens.classList.add('ball-shake');
    ballUnits.classList.add('ball-shake');
    btnPredict.disabled = true;
    btnPredict.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังประมวลผลสถิติ...';

    // Cycle digits rapidly during animation
    let cycles = 0;
    const interval = setInterval(() => {
        ballTens.textContent = Math.floor(Math.random() * 10);
        ballUnits.textContent = Math.floor(Math.random() * 10);
        playTickSound();
        cycles++;
    }, 60);

    // End animation and display calculated prediction values
    setTimeout(() => {
        clearInterval(interval);
        
        ballTens.classList.remove('ball-shake');
        ballUnits.classList.remove('ball-shake');
        
        // Calculate result based on selected algorithm
        const predictedNum = getPredictionResult(algoSelector.value);
        
        ballTens.textContent = predictedNum[0];
        ballUnits.textContent = predictedNum[1];
        
        btnPredict.disabled = false;
        btnPredict.innerHTML = '<i class="fa-solid fa-rotate"></i> เริ่มคำนวณเลขเด็ดใหม่';
        isSpinning = false;
        
        // Trigger success synth sound
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5 note
            osc.frequency.setValueAtTime(880.00, audioCtx.currentTime + 0.15); // A5 note
            gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.35);
        } catch(e) {}
    }, 1500);
}
