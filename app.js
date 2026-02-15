/* ══════════════════════════════════════════════
   HydroPal — Immersive Scene Engine
   Screens: Intro → Setup → Main → Beverages → Reports → Log
   ══════════════════════════════════════════════ */

// ── Config ──
const DEFAULT_GOAL = 2500;
const STORE = 'hydropal';
const MIZU_IMGS = {
  worried: 'assets/worried.png',
  neutral: 'assets/neutral.png',
  happy: 'assets/happy.png',
  speaking: 'assets/speaking.png',
  proud: 'assets/proud.png',
  miki: 'assets/miki.png'
};
const MIZU_IDLE_ABOUT_MIKI = [
  "Did I ever tell you about my sister Miki? She LOVES charcoal ice cream.",
  "Miki once tried to drink an entire matcha latte in one gulp. It did NOT end well.",
  "My sister Miki knows more fun facts than Wikipedia. I'm not even joking.",
  "Miki says water is boring. Can you believe that? Water is LIFE.",
  "Miki always steals my thunder. But I love her anyway.",
  "Fun fact about Miki: she can name every type of tea in under 30 seconds.",
  "Miki once spilled coffee on her favorite dress. She still talks about it.",
  "My little sister Miki is the biggest gossip I know. Don't tell her I said that.",
  "Miki's favorite color is matcha green. She even painted her room that color.",
  "Sometimes Miki and I argue about who's cuter. The answer is obviously me.",
  "Miki tried to make a milkshake once without the lid on. It was everywhere.",
  "Miki says she's the fun one and I'm the responsible one. ...She's not wrong.",
  "Miki's dream? A café that serves every drink in the world. I'd visit.",
  "Miki talks to her drinks before drinking them. 'Hello, beautiful latte.'",
  "I worry about Miki's caffeine intake sometimes. Then I remember she's unstoppable.",
  "Miki's first word was 'juice.' Mom was very confused."
];
const MIKI_IMGS = {
  happy: 'assets/miki/happy.png',
  comment: 'assets/miki/comment.png',
  fact: 'assets/miki/fact.png',
  fact2: 'assets/miki/fact2.png',
  party: 'assets/miki/party.png',
  sly: 'assets/miki/sly.png',
  thinking: 'assets/miki/thinking.png'
};

// Expanded Mizu speech (20 entries)
const SPEECH = [
  { max: 0, t: "Hey, you haven't had any water yet..." },
  { max: 5, t: "Even a small sip counts. Start now!" },
  { max: 10, t: "Your body is waiting for hydration." },
  { max: 15, t: "Please drink some water, friend." },
  { max: 20, t: "There you go! A little more now." },
  { max: 25, t: "Good start! Keep that flow going." },
  { max: 30, t: "Your cells are thanking you right now." },
  { max: 35, t: "Nice sip! Water is your superpower." },
  { max: 40, t: "Keep sipping, you're doing great." },
  { max: 45, t: "Fun fact: your brain is 75% water!" },
  { max: 50, t: "Halfway there! I'm impressed." },
  { max: 55, t: "More than half done, keep at it!" },
  { max: 60, t: "Over halfway! You're on a roll." },
  { max: 70, t: "Excellent progress! Stay hydrated." },
  { max: 75, t: "Almost there, just a bit more." },
  { max: 80, t: "You're glowing! Water suits you." },
  { max: 85, t: "So close! I can taste victory." },
  { max: 90, t: "Just a few more sips to go!" },
  { max: 99, t: "One last push...you got this!" },
  { max: 100, t: "You did it! I'm so proud of you!" }
];

const BEV_COLORS = {
  tea: { fill: '#c8a06e', r: 200, g: 160, b: 110 },
  coffee: { fill: '#5c3317', r: 92, g: 51, b: 23 },
  matcha: { fill: '#5b8c3e', r: 91, g: 140, b: 62 },
  juice: { fill: '#e89830', r: 232, g: 152, b: 48 },
  milkshake: { fill: '#e8e0d4', r: 232, g: 224, b: 212 }
};
const BEV_NAMES = { tea: 'Tea', coffee: 'Coffee', matcha: 'Matcha', juice: 'Juice', milkshake: 'Milkshake' };

// Miki dialogues per beverage — fun facts, gossip, personality
const MIKI_SPEECH = {
  tea: [
    { img: 'fact', t: "Did you know tea was discovered by accident in 2737 BC?" },
    { img: 'comment', t: "Tea has more varieties than Mizu has moods!" },
    { img: 'fact2', t: "Green tea has L-theanine. It keeps you calm AND focused." },
    { img: 'happy', t: "A cup of tea fixes everything. Trust me." },
    { img: 'thinking', t: "I heard the British drink 165 million cups of tea daily..." },
    { img: 'fact', t: "Black, green, white, oolong... all from the same plant!" },
    { img: 'comment', t: "Tea time is my favorite time. Obviously." },
    { img: 'party', t: "Another cup! You have excellent taste." }
  ],
  coffee: [
    { img: 'fact', t: "Coffee was first eaten, not drunk! People chewed the berries." },
    { img: 'comment', t: "Espresso means 'pressed out' in Italian. Fancy, right?" },
    { img: 'fact2', t: "Finland drinks the most coffee per capita. Goals." },
    { img: 'happy', t: "A little coffee never hurt anybody!" },
    { img: 'thinking', t: "Is it your second cup already? Bold move." },
    { img: 'fact', t: "Coffee can boost your metabolism by 11%!" },
    { img: 'comment', t: "Decaf still has caffeine. Just saying." },
    { img: 'party', t: "Coffee o'clock! My favorite hour." }
  ],
  matcha: [
    { img: 'fact', t: "Matcha has 137x more antioxidants than green tea!" },
    { img: 'comment', t: "Monks drank matcha to stay awake during meditation." },
    { img: 'fact2', t: "Real matcha is shade-grown for 3 weeks before harvest." },
    { img: 'happy', t: "That green glow! Matcha suits you." },
    { img: 'thinking', t: "Ceremonial grade or culinary? I need to know." },
    { img: 'fact', t: "One cup of matcha = 10 cups of green tea in nutrients." },
    { img: 'comment', t: "Matcha lattes are basically a hug in a cup." },
    { img: 'party', t: "More matcha? You're my kind of person!" }
  ],
  juice: [
    { img: 'fact', t: "Orange juice was only popular after a 1916 ad campaign!" },
    { img: 'comment', t: "Freshly squeezed is the way to go. Always." },
    { img: 'fact2', t: "Cranberry juice can prevent certain infections. Science!" },
    { img: 'happy', t: "Nothing like a burst of fruity freshness!" },
    { img: 'thinking', t: "Hmm, are you mixing fruits? Tell me the combo!" },
    { img: 'fact', t: "Pomegranate juice has 3x more antioxidants than green tea." },
    { img: 'comment', t: "Juice is basically liquid sunshine." },
    { img: 'party', t: "Fruit power! You're unstoppable!" }
  ],
  milkshake: [
    { img: 'fact', t: "The first milkshake recipe from 1885 had whiskey in it!" },
    { img: 'comment', t: "Chocolate, vanilla, or strawberry? The eternal debate." },
    { img: 'fact2', t: "The world's most expensive milkshake costs $100!" },
    { img: 'happy', t: "Milkshakes make everything better." },
    { img: 'thinking', t: "Wait, does a smoothie count as a milkshake? Hmm..." },
    { img: 'fact', t: "Milkshakes became popular in the 1930s with electric blenders!" },
    { img: 'comment', t: "My milkshake brings all the vibes to the yard." },
    { img: 'party', t: "Another shake! Living your best life!" }
  ]
};
const MIKI_SLY = [
  "Whoa, that's a LOT of {bev}. Are you running a cafe?",
  "Hmm, should I be worried about your {bev} intake?",
  "Do you even sleep? That's a lot of {bev}!",
  "At this rate, you'll turn into a {bev} yourself...",
  "Bestie... is this a cry for help or just vibes?",
  "Mizu would NOT approve of this much {bev}. But I kinda do."
];
const MIKI_INTRO = [
  { img: 'happy', t: "Hey there! I'm Miki, Mizu's little sister!" },
  { img: 'party', t: "I track all the FUN drinks. Leave boring water to Mizu." },
  { img: 'fact', t: "I know SO many fun facts about beverages. Try me!" }
];
const MIKI_GREETINGS = [
  { img: 'happy', t: "Hey hey! Welcome back to the fun side!" },
  { img: 'happy', t: "Hi there! Ready for something yummy?" },
  { img: 'party', t: "Yay, you're back! What are we drinking?" },
  { img: 'comment', t: "Hello! Mizu told me you'd be here." },
  { img: 'happy', t: "Hey bestie! Pick your poison. ...I mean beverage." },
  { img: 'thinking', t: "Oh hi! I was just thinking about you." },
  { img: 'party', t: "Welcome! Let's get caffeinated. Or not. Your choice!" },
  { img: 'comment', t: "Back again? You've got great taste." },
  { img: 'happy', t: "Hey! Mizu says hi. She's busy counting water drops." },
  { img: 'fact', t: "Fun fact: Mizu can't swim. Ironic, right?" },
  { img: 'comment', t: "Between us... Mizu drinks coffee when no one's looking." },
  { img: 'thinking', t: "Mizu said I talk too much. Rude. Anyway, hi!" },
  { img: 'happy', t: "Mizu's my big sis but I'm clearly the cooler one." },
  { img: 'fact2', t: "Mizu once tried matcha and made THE funniest face." },
  { img: 'comment', t: "Don't tell Mizu, but juice is way more fun than water." },
  { img: 'party', t: "Mizu is so serious about hydration. I'm serious about vibes." }
];

// ── DOM ──
const $ = id => document.getElementById(id);

// Screens
const screenIntro = $('screenIntro');
const screenSetup = $('screenSetup');
const screenMain = $('screenMain');
const screenBev = $('screenBev');
const screenReport = $('screenReport');
const screenLog = $('screenLog');

const allScreens = [screenIntro, screenSetup, screenMain, screenBev, screenReport, screenLog];

// Main screen elements
const glass = $('glass'), canvas = $('waterCanvas'), ctx = canvas.getContext('2d');
const counterCur = $('counterCur'), counterGoal = $('counterGoal');
const mizuEl = $('mizu'), mizuImg = $('mizuImg');
const speechBubble = $('speechBubble'), speechText = $('speechText');
const addBtns = $('addBtns'), undoBtn = $('undoBtn'), resetBtn = $('resetBtn');
const overlaySettings = $('overlaySettings');
const setName = $('setName'), setWeight = $('setWeight'), setGoalPrev = $('setGoalPreview');
const setReminder = $('setReminder');

// Setup screen elements
const setupName = $('setupName'), setupWeight = $('setupWeight'), setupGoalPrev = $('setupGoalPreview');

// Beverage screen elements
const bevCanvas = $('bevCanvas'), bevCtx = bevCanvas.getContext('2d');
const bevGlass = $('bevGlass');
const bevCounterVal = $('bevCounterVal');
const bevAddBtns = $('bevAddBtns');
const bevSelector = $('bevSelector');
const mikiSide = $('mikiSide'), mikiImg = $('mikiImg');
const mikiSpeechBubble = $('mikiSpeechBubble'), mikiSpeechText = $('mikiSpeechText');

// Reports screen
const rptAvg = $('rptAvg'), rptBest = $('rptBest'), rptStreak = $('rptStreak');
const rptHeatmap = $('rptHeatmap');
const chartCanvas = $('chartCanvas'), chartCtx = chartCanvas.getContext('2d');
const pieCanvas = $('pieCanvas'), pieCtx = pieCanvas.getContext('2d');
const pieLegend = $('pieLegend');
const chartRange = $('chartRange');

// Log screen
const logSummary = $('logSummary'), logList = $('logList');

// ── State ──
let state = {
  date: todayKey(), intake: 0, history: [], weeklyData: {},
  name: '', weight: 0, goal: DEFAULT_GOAL, reminderMin: 60,
  setupDone: false,
  mikiIntroDone: false,
  beverageLog: [],  // [{ type, amount, time }]
  allDayData: {}    // { '2026-02-15': { water: 1200, tea: 400, ... }, ... }
};
let currentPct = 0, targetPct = 0, currentMood = '', confettiDone = false;
let particles = [], ripples = [];
let speechTimer = null;
let idleTimer = null;
const IDLE_DELAY = 30000; // 30 seconds
let mikiSpeechTimer = null;
let mikiSpeechIndex = {}; // per-beverage index to cycle dialogues
let selectedBev = 'tea';
let bevCurrentPct = 0, bevTargetPct = 0;
let bevAnimTime = 0;

// ── Helpers ──
function todayKey() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function shortDay(s) { return new Date(s + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short' }) }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }
function calcGoal(w) { return w > 0 ? Math.round(w * 35 / 50) * 50 : DEFAULT_GOAL }
function timeNow() {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}
function getBevTotalToday(type) {
  return state.beverageLog
    .filter(e => e.type === type)
    .reduce((s, e) => s + e.amount, 0);
}

// ── Persistence ──
function load() {
  try {
    const r = localStorage.getItem(STORE);
    if (!r) return;
    const s = JSON.parse(r);
    state.weeklyData = s.weeklyData || {};
    state.allDayData = s.allDayData || {};
    state.name = s.name || '';
    state.weight = s.weight || 0;
    state.goal = s.goal || DEFAULT_GOAL;
    state.reminderMin = s.reminderMin || 60;
    state.setupDone = !!s.setupDone;
    state.mikiIntroDone = !!s.mikiIntroDone;
    if (s.date === todayKey()) {
      state.intake = s.intake || 0;
      state.history = s.history || [];
      state.beverageLog = s.beverageLog || [];
    } else {
      if (s.date && s.intake > 0) state.weeklyData[s.date] = s.intake;
      // Save yesterday's beverage totals
      if (s.date && s.beverageLog && s.beverageLog.length > 0) {
        const dayTotals = {};
        s.beverageLog.forEach(e => { dayTotals[e.type] = (dayTotals[e.type] || 0) + e.amount; });
        dayTotals.water = s.intake || 0;
        state.allDayData[s.date] = dayTotals;
      }
      state.intake = 0;
      state.history = [];
      state.beverageLog = [];
    }
    state.date = todayKey();
  } catch (e) { console.warn(e) }
}

function save() {
  state.date = todayKey();
  state.weeklyData[state.date] = state.intake;
  // Build today's allDayData
  const dayTotals = { water: state.intake };
  state.beverageLog.forEach(e => { dayTotals[e.type] = (dayTotals[e.type] || 0) + e.amount; });
  state.allDayData[state.date] = dayTotals;
  localStorage.setItem(STORE, JSON.stringify(state));
}

// ══════════════════
// SCREEN MANAGEMENT
// ══════════════════
function showScreen(show) {
  allScreens.forEach(s => {
    if (s === show) {
      s.classList.remove('hidden', 'fade-out');
    } else {
      s.classList.add('fade-out');
      setTimeout(() => {
        s.classList.add('hidden');
        s.classList.remove('fade-out');
      }, 500);
    }
  });
}

// Intro → Setup
$('btnIntroNext').addEventListener('click', () => {
  showScreen(screenSetup);
});

// Setup → Main
setupWeight.addEventListener('input', () => {
  const w = parseInt(setupWeight.value) || 0;
  setupGoalPrev.textContent = w > 0 ? calcGoal(w) + ' ml' : '2500 ml';
});

$('btnSetupDone').addEventListener('click', () => {
  state.name = setupName.value.trim();
  const w = parseInt(setupWeight.value) || 0;
  if (w > 0) { state.weight = w; state.goal = calcGoal(w); }
  state.setupDone = true;
  save();
  startMain();
});

function startMain() {
  showScreen(screenMain);
  resizeCanvas();
  targetPct = clamp(Math.round((state.intake / state.goal) * 100), 0, 100);
  currentPct = targetPct;
  updateUI();
  requestAnimationFrame(tick);
  startIdleTimer();
}

// ══════════════════════════════════
// INTERACTIVE BACKGROUND BUBBLES
// ══════════════════════════════════
const bubbleBg = $('bubbleBg');
const bCtx = bubbleBg.getContext('2d');
let bgBubbles = [];
let mouseX = -1000, mouseY = -1000;
const BUBBLE_R = 22;

function resizeBubbleBg() {
  bubbleBg.width = innerWidth;
  bubbleBg.height = innerHeight;
}
resizeBubbleBg();
window.addEventListener('resize', resizeBubbleBg);

function getGlassZone() {
  const g = document.getElementById('glass');
  if (!g || g.offsetParent === null) return null;
  const r = g.getBoundingClientRect();
  return { left: r.left - 10, right: r.right + 10, top: r.top - 10, bottom: r.bottom + 10 };
}

function isInGlassZone(x, y) {
  const z = getGlassZone();
  if (!z) return false;
  return x > z.left && x < z.right && y > z.top && y < z.bottom;
}

for (let i = 0; i < 6; i++) {
  let bx, by;
  do {
    bx = Math.random() * innerWidth;
    by = Math.random() * innerHeight;
  } while (isInGlassZone(bx, by));
  bgBubbles.push(makeBubble(bx, by));
}

function makeBubble(x, y) {
  return {
    x, y, r: BUBBLE_R,
    vx: (Math.random() - 0.5) * 0.4,
    vy: -(0.1 + Math.random() * 0.3),
    alpha: 0.8 + Math.random() * 0.2,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.008 + Math.random() * 0.015
  };
}

document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
document.addEventListener('touchmove', e => {
  const t = e.touches[0];
  if (t) { mouseX = t.clientX; mouseY = t.clientY; }
}, { passive: true });

document.addEventListener('click', e => {
  for (let i = 0; i < 2; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 30 + Math.random() * 40;
    const b = makeBubble(e.clientX + Math.cos(angle) * dist, e.clientY + Math.sin(angle) * dist);
    b.vx = Math.cos(angle) * 1.5;
    b.vy = Math.sin(angle) * 1.5;
    bgBubbles.push(b);
  }
});
document.addEventListener('touchstart', e => {
  const t = e.touches[0];
  if (!t) return;
  for (let i = 0; i < 2; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 30 + Math.random() * 40;
    const b = makeBubble(t.clientX + Math.cos(angle) * dist, t.clientY + Math.sin(angle) * dist);
    b.vx = Math.cos(angle) * 1.5;
    b.vy = Math.sin(angle) * 1.5;
    bgBubbles.push(b);
  }
}, { passive: true });

function renderBgBubbles() {
  bCtx.clearRect(0, 0, bubbleBg.width, bubbleBg.height);
  const gz = getGlassZone();

  for (let i = bgBubbles.length - 1; i >= 0; i--) {
    const b = bgBubbles[i];
    const dx = b.x - mouseX, dy = b.y - mouseY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 200 && dist > 1) {
      const force = 0.04 * (1 - dist / 200);
      b.vx += (dx / dist) * force;
      b.vy += (dy / dist) * force;
    }
    if (gz) {
      const cx = (gz.left + gz.right) / 2, cy = (gz.top + gz.bottom) / 2;
      const gdx = b.x - cx, gdy = b.y - cy;
      const gdist = Math.sqrt(gdx * gdx + gdy * gdy);
      const zoneR = (gz.right - gz.left) / 2 + 30;
      if (gdist < zoneR && gdist > 1) {
        const push = 0.06 * (1 - gdist / zoneR);
        b.vx += (gdx / gdist) * push;
        b.vy += (gdy / gdist) * push;
      }
    }
    b.wobble += b.wobbleSpeed;
    b.vx += Math.sin(b.wobble) * 0.004;
    b.x += b.vx; b.y += b.vy;
    b.vx *= 0.99; b.vy *= 0.99;

    if (b.y < -b.r * 2 || b.x < -b.r * 2 || b.x > bubbleBg.width + b.r * 2 || b.y > bubbleBg.height + b.r * 2) {
      bgBubbles.splice(i, 1); continue;
    }

    // Cap: remove oldest when over 20
    while (bgBubbles.length > 20) bgBubbles.shift();

    bCtx.beginPath();
    bCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    bCtx.strokeStyle = `rgba(255,255,255,${b.alpha})`;
    bCtx.lineWidth = 1.8;
    bCtx.stroke();
    bCtx.fillStyle = `rgba(255,255,255,${b.alpha * 0.1})`;
    bCtx.fill();
    bCtx.beginPath();
    bCtx.arc(b.x - b.r * 0.28, b.y - b.r * 0.3, b.r * 0.22, 0, Math.PI * 2);
    bCtx.fillStyle = `rgba(255,255,255,${b.alpha * 0.85})`;
    bCtx.fill();
    bCtx.beginPath();
    bCtx.arc(b.x + b.r * 0.15, b.y + b.r * 0.2, b.r * 0.08, 0, Math.PI * 2);
    bCtx.fillStyle = `rgba(255,255,255,${b.alpha * 0.5})`;
    bCtx.fill();
  }

  if (bgBubbles.length < 8 && Math.random() < 0.015) {
    const edge = Math.random();
    let bx, by;
    if (edge < 0.5) {
      bx = Math.random() < 0.5 ? -BUBBLE_R : bubbleBg.width + BUBBLE_R;
      by = Math.random() * bubbleBg.height;
    } else {
      bx = Math.random() * bubbleBg.width;
      by = bubbleBg.height + BUBBLE_R;
    }
    bgBubbles.push(makeBubble(bx, by));
  }
  requestAnimationFrame(renderBgBubbles);
}
renderBgBubbles();

// ══════════════════════════════
// CANVAS WATER SIMULATION
// ══════════════════════════════
let animTime = 0;

function resizeCanvas() {
  const r = glass.getBoundingClientRect();
  canvas.width = r.width * 2;
  canvas.height = r.height * 2;
  canvas.style.width = r.width + 'px';
  canvas.style.height = r.height + 'px';
}

function renderWater() {
  animTime += 0.025;
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  currentPct += (targetPct - currentPct) * 0.06;
  const waterH = H * (clamp(currentPct, 0, 100) / 100);
  const surfaceY = H - waterH;
  if (waterH < 2) return;

  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 2) {
    const wave1 = Math.sin(x * 0.02 + animTime * 2) * 6;
    const wave2 = Math.sin(x * 0.035 + animTime * 1.3) * 4;
    const wave3 = Math.sin(x * 0.015 + animTime * 2.7) * 3;
    ctx.lineTo(x, surfaceY + wave1 + wave2 + wave3);
  }
  ctx.lineTo(W, H);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, surfaceY, 0, H);
  grad.addColorStop(0, 'rgba(26,140,255,0.35)');
  grad.addColorStop(0.4, 'rgba(26,140,255,0.50)');
  grad.addColorStop(1, 'rgba(0,91,181,0.55)');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  for (let x = 0; x <= W; x += 2) {
    const wave1 = Math.sin(x * 0.02 + animTime * 2) * 6;
    const wave2 = Math.sin(x * 0.035 + animTime * 1.3) * 4;
    const wave3 = Math.sin(x * 0.015 + animTime * 2.7) * 3;
    const y = surfaceY + wave1 + wave2 + wave3;
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  for (let x = 0; x <= W; x += 2) {
    const y = surfaceY + Math.sin(x * 0.025 + animTime * 1.8) * 5 + Math.sin(x * 0.04 + animTime * 2.5) * 3 + 4;
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i];
    r.radius += 1.5; r.alpha -= 0.015;
    if (r.alpha <= 0) { ripples.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.ellipse(r.x, surfaceY, r.radius, r.radius * 0.3, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,255,255,${r.alpha})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.alpha -= 0.012; p.r *= 0.995;
    if (p.alpha <= 0) { particles.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(26,140,255,${p.alpha})`;
    ctx.fill();
  }
}

function spawnSplash() {
  const W = canvas.width, H = canvas.height;
  const surfaceY = H - H * (clamp(currentPct, 0, 100) / 100);
  for (let i = 0; i < 18; i++) {
    particles.push({
      x: W * 0.2 + Math.random() * W * 0.6, y: surfaceY,
      vx: (Math.random() - 0.5) * 4, vy: -(2 + Math.random() * 5),
      r: 2 + Math.random() * 4, alpha: 0.7 + Math.random() * 0.3
    });
  }
  ripples.push({ x: W * 0.3 + Math.random() * W * 0.4, radius: 5, alpha: 0.8 });
  ripples.push({ x: W * 0.3 + Math.random() * W * 0.4, radius: 3, alpha: 0.6 });
}

function tick() {
  renderWater();
  requestAnimationFrame(tick);
}

// ══════════════════════════════
// BEVERAGE WATER SIMULATION
// ══════════════════════════════
let bevParticles = [], bevRipples = [];

function resizeBevCanvas() {
  const r = bevGlass.getBoundingClientRect();
  bevCanvas.width = r.width * 2;
  bevCanvas.height = r.height * 2;
  bevCanvas.style.width = r.width + 'px';
  bevCanvas.style.height = r.height + 'px';
}

function renderBevWater() {
  bevAnimTime += 0.025;
  const W = bevCanvas.width, H = bevCanvas.height;
  bevCtx.clearRect(0, 0, W, H);

  bevCurrentPct += (bevTargetPct - bevCurrentPct) * 0.06;
  const waterH = H * (clamp(bevCurrentPct, 0, 100) / 100);
  const surfaceY = H - waterH;
  if (waterH < 2) return;

  const c = BEV_COLORS[selectedBev];

  bevCtx.beginPath();
  bevCtx.moveTo(0, H);
  for (let x = 0; x <= W; x += 2) {
    const wave1 = Math.sin(x * 0.02 + bevAnimTime * 2) * 5;
    const wave2 = Math.sin(x * 0.035 + bevAnimTime * 1.3) * 3;
    bevCtx.lineTo(x, surfaceY + wave1 + wave2);
  }
  bevCtx.lineTo(W, H);
  bevCtx.closePath();

  const grad = bevCtx.createLinearGradient(0, surfaceY, 0, H);
  grad.addColorStop(0, `rgba(${c.r},${c.g},${c.b},0.4)`);
  grad.addColorStop(0.5, `rgba(${c.r},${c.g},${c.b},0.6)`);
  grad.addColorStop(1, `rgba(${c.r},${c.g},${c.b},0.7)`);
  bevCtx.fillStyle = grad;
  bevCtx.fill();

  // Surface highlight
  bevCtx.beginPath();
  for (let x = 0; x <= W; x += 2) {
    const wave1 = Math.sin(x * 0.02 + bevAnimTime * 2) * 5;
    const wave2 = Math.sin(x * 0.035 + bevAnimTime * 1.3) * 3;
    const y = surfaceY + wave1 + wave2;
    x === 0 ? bevCtx.moveTo(x, y) : bevCtx.lineTo(x, y);
  }
  bevCtx.strokeStyle = 'rgba(255,255,255,0.35)';
  bevCtx.lineWidth = 2;
  bevCtx.stroke();

  // Ripples
  for (let i = bevRipples.length - 1; i >= 0; i--) {
    const r = bevRipples[i];
    r.radius += 1.5; r.alpha -= 0.015;
    if (r.alpha <= 0) { bevRipples.splice(i, 1); continue; }
    bevCtx.beginPath();
    bevCtx.ellipse(r.x, surfaceY, r.radius, r.radius * 0.3, 0, 0, Math.PI * 2);
    bevCtx.strokeStyle = `rgba(255,255,255,${r.alpha})`;
    bevCtx.lineWidth = 1.5;
    bevCtx.stroke();
  }

  // Particles
  for (let i = bevParticles.length - 1; i >= 0; i--) {
    const p = bevParticles[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.alpha -= 0.012; p.r *= 0.995;
    if (p.alpha <= 0) { bevParticles.splice(i, 1); continue; }
    bevCtx.beginPath();
    bevCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    bevCtx.fillStyle = `rgba(${c.r},${c.g},${c.b},${p.alpha})`;
    bevCtx.fill();
  }
}

function spawnBevSplash() {
  const W = bevCanvas.width, H = bevCanvas.height;
  const surfaceY = H - H * (clamp(bevCurrentPct, 0, 100) / 100);
  for (let i = 0; i < 12; i++) {
    bevParticles.push({
      x: W * 0.2 + Math.random() * W * 0.6, y: surfaceY,
      vx: (Math.random() - 0.5) * 3.5, vy: -(2 + Math.random() * 4),
      r: 2 + Math.random() * 3, alpha: 0.7 + Math.random() * 0.3
    });
  }
  bevRipples.push({ x: W * 0.3 + Math.random() * W * 0.4, radius: 5, alpha: 0.7 });
}

let bevTickRunning = false;

// ── Beverage Background Particles ──
const bevBgC = $('bevBgCanvas'), bevBgCtx = bevBgC.getContext('2d');
const bevOrbs = [];
const ORB_COUNT = 14;

function resizeBevBg() {
  const r = screenBev.getBoundingClientRect();
  bevBgC.width = r.width * 2;
  bevBgC.height = r.height * 2;
  bevBgC.style.width = r.width + 'px';
  bevBgC.style.height = r.height + 'px';
}

function initBevOrbs() {
  if (bevOrbs.length >= ORB_COUNT) return;
  bevOrbs.length = 0;
  const W = bevBgC.width, H = bevBgC.height;
  for (let i = 0; i < ORB_COUNT; i++) {
    bevOrbs.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2,
      r: 10 + Math.random() * 20,
      alpha: 0.3 + Math.random() * 0.3,
      hue: 25 + Math.random() * 30,
      timer: Math.floor(Math.random() * 200)
    });
  }
}

function renderBevBg() {
  const W = bevBgC.width, H = bevBgC.height;
  bevBgCtx.clearRect(0, 0, W, H);

  for (const o of bevOrbs) {
    o.timer++;
    // Random drift change every ~2s
    if (o.timer % 120 === 0) {
      o.vx += (Math.random() - 0.5) * 1;
      o.vy += (Math.random() - 0.5) * 1;
      o.vx = Math.max(-1.5, Math.min(1.5, o.vx));
      o.vy = Math.max(-1.5, Math.min(1.5, o.vy));
    }
    o.x += o.vx;
    o.y += o.vy;
    // Wrap
    if (o.x < -o.r * 2) o.x = W + o.r;
    if (o.x > W + o.r * 2) o.x = -o.r;
    if (o.y < -o.r * 2) o.y = H + o.r;
    if (o.y > H + o.r * 2) o.y = -o.r;
    // Pulse
    const pulse = 0.1 * Math.sin(o.timer * 0.025);
    const a = o.alpha + pulse;

    // Main circle — solid, no blur
    bevBgCtx.beginPath();
    bevBgCtx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
    bevBgCtx.fillStyle = `hsla(${o.hue}, 50%, 55%, ${a})`;
    bevBgCtx.fill();

    // Shine highlight — small white dot offset top-left
    bevBgCtx.beginPath();
    bevBgCtx.arc(o.x - o.r * 0.3, o.y - o.r * 0.3, o.r * 0.3, 0, Math.PI * 2);
    bevBgCtx.fillStyle = `rgba(255,255,255,${a * 0.7})`;
    bevBgCtx.fill();
  }
}

function bevTick() {
  if (screenBev.classList.contains('hidden')) { bevTickRunning = false; return; }
  renderBevWater();
  renderBevBg();
  requestAnimationFrame(bevTick);
}

// ══════════════════
// UI UPDATES
// ══════════════════
function updateUI() {
  targetPct = clamp(Math.round((state.intake / state.goal) * 100), 0, 100);
  counterCur.textContent = state.intake;
  counterGoal.textContent = state.goal;
  counterCur.classList.remove('bump');
  void counterCur.offsetWidth;
  counterCur.classList.add('bump');

  if (targetPct >= 100) glass.classList.add('goal-reached');
  else glass.classList.remove('goal-reached');

  updateMizu(targetPct);
}

function updateMizu(pct) {
  let mood;
  if (pct >= 100) mood = 'proud';
  else if (pct >= 80) mood = 'speaking';
  else if (pct >= 50) mood = 'happy';
  else if (pct >= 20) mood = 'neutral';
  else mood = 'worried';

  if (mood !== currentMood) {
    mizuImg.classList.add('fade-out');
    setTimeout(() => {
      mizuImg.src = MIZU_IMGS[mood];
      mizuImg.classList.remove('fade-out');
    }, 500);
    currentMood = mood;
  }

  let msg = SPEECH[SPEECH.length - 1].t;
  for (const e of SPEECH) {
    if (pct <= e.max) { msg = e.t; break; }
  }
  speechText.textContent = msg;
  speechBubble.classList.remove('hidden');
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => {
    speechBubble.classList.add('hidden');
    speechTimer = setTimeout(() => speechBubble.classList.remove('hidden'), 8000);
  }, 5000);
}

function popMizu() {
  mizuEl.classList.remove('pop-in');
  void mizuEl.offsetWidth;
  mizuEl.classList.add('pop-in');
  setTimeout(() => mizuEl.classList.remove('pop-in'), 550);
}

// ── Idle System ──
function startIdleTimer() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(idleMizuTalk, IDLE_DELAY);
}

function idleMizuTalk() {
  if (screenMain.classList.contains('hidden')) return;
  const msg = MIZU_IDLE_ABOUT_MIKI[Math.floor(Math.random() * MIZU_IDLE_ABOUT_MIKI.length)];
  // Switch to miki pose
  mizuImg.classList.add('fade-out');
  setTimeout(() => {
    mizuImg.src = MIZU_IMGS.miki;
    mizuImg.classList.remove('fade-out');
  }, 500);
  speechText.textContent = msg;
  speechBubble.classList.remove('hidden');
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => {
    speechBubble.classList.add('hidden');
    // Restore normal mood after idle
    setTimeout(() => {
      currentMood = '';
      updateMizu(targetPct);
    }, 1000);
  }, 7000);
  // Restart idle timer for next idle message
  startIdleTimer();
}

// Reset idle on any user activity
['click', 'keydown', 'touchstart', 'mousemove'].forEach(evt => {
  document.addEventListener(evt, () => {
    if (!screenMain.classList.contains('hidden')) startIdleTimer();
  }, { passive: true });
});

function updateBevUI() {
  const total = getBevTotalToday(selectedBev);
  bevCounterVal.textContent = total;
  // Use 1000ml as a visual "full glass" for beverages
  bevTargetPct = clamp(Math.round((total / 1000) * 100), 0, 100);
}

// ══════════════════
// EVENTS — MAIN
// ══════════════════
addBtns.addEventListener('click', e => {
  const b = e.target.closest('[data-amount]');
  if (!b) return;
  const amt = parseInt(b.dataset.amount);
  state.intake = Math.min(state.intake + amt, 10000);
  state.history.push(amt);
  // Also log as water in beverageLog
  state.beverageLog.push({ type: 'water', amount: amt, time: timeNow() });
  save();
  updateUI();
  spawnSplash();
  popMizu();
  if (state.intake >= state.goal) showConfetti();
  b.style.transform = 'scale(.88)';
  setTimeout(() => b.style.transform = '', 180);
});

undoBtn.addEventListener('click', () => {
  if (!state.history.length) return;
  const amt = state.history.pop();
  state.intake = Math.max(0, state.intake - amt);
  // Remove last water entry from beverageLog
  for (let i = state.beverageLog.length - 1; i >= 0; i--) {
    if (state.beverageLog[i].type === 'water' && state.beverageLog[i].amount === amt) {
      state.beverageLog.splice(i, 1);
      break;
    }
  }
  if (state.intake < state.goal) confettiDone = false;
  save();
  updateUI();
});

resetBtn.addEventListener('click', () => {
  if (!state.intake) return;
  if (!confirm('Reset today?')) return;
  state.intake = 0;
  state.history = [];
  // Remove water entries from beverageLog
  state.beverageLog = state.beverageLog.filter(e => e.type !== 'water');
  confettiDone = false;
  save();
  updateUI();
});

// ══════════════════
// NAV — SCREEN SWITCHING
// ══════════════════
$('navBev').addEventListener('click', () => {
  showScreen(screenBev);
  setTimeout(() => {
    resizeBevCanvas();
    resizeBevBg();
    initBevOrbs();
    updateBevUI();
    if (!bevTickRunning) { bevTickRunning = true; bevTick(); }
    // Miki intro on first visit
    if (!state.mikiIntroDone) {
      runMikiIntro();
    } else {
      showMikiSpeechForBev(selectedBev);
    }
  }, 100);
});
$('bevBack').addEventListener('click', () => { showScreen(screenMain); });

$('navReport').addEventListener('click', () => {
  showScreen(screenReport);
  setTimeout(() => renderFullReport(), 100);
});
$('reportBack').addEventListener('click', () => { showScreen(screenMain); });

$('navLog').addEventListener('click', () => {
  showScreen(screenLog);
  renderTodayLog();
});
$('logBack').addEventListener('click', () => { showScreen(screenMain); });

$('navSettings').addEventListener('click', () => { prefillSettings(); overlaySettings.classList.add('open'); });
$('closeSettings').addEventListener('click', () => overlaySettings.classList.remove('open'));

// ══════════════════
// BEVERAGE EVENTS
// ══════════════════
bevSelector.addEventListener('click', e => {
  const pill = e.target.closest('[data-bev]');
  if (!pill) return;
  selectedBev = pill.dataset.bev;
  bevSelector.querySelectorAll('.bev-pill').forEach(p => p.classList.remove('bev-pill--active'));
  pill.classList.add('bev-pill--active');
  updateBevUI();
  // Show a beverage-specific fact when switching drinks
  const dialogues = MIKI_SPEECH[selectedBev];
  if (dialogues) {
    const d = dialogues[Math.floor(Math.random() * dialogues.length)];
    setMikiImage(d.img);
    setMikiText(d.t);
  }
});

bevAddBtns.addEventListener('click', e => {
  const b = e.target.closest('[data-bev-amount]');
  if (!b) return;
  const amt = parseInt(b.dataset.bevAmount);
  state.beverageLog.push({ type: selectedBev, amount: amt, time: timeNow() });
  save();
  updateBevUI();
  spawnBevSplash();
  // Pop Miki
  mikiSide.classList.remove('pop-in');
  void mikiSide.offsetWidth;
  mikiSide.classList.add('pop-in');
  setTimeout(() => mikiSide.classList.remove('pop-in'), 550);
  // Miki speaks
  speakMiki(selectedBev);
  b.style.transform = 'scale(.88)';
  setTimeout(() => b.style.transform = '', 180);
});

// Beverage undo
$('bevUndoBtn').addEventListener('click', () => {
  // Find last entry of selected beverage
  for (let i = state.beverageLog.length - 1; i >= 0; i--) {
    if (state.beverageLog[i].type === selectedBev) {
      state.beverageLog.splice(i, 1);
      break;
    }
  }
  save();
  updateBevUI();
  setMikiImage('thinking');
  setMikiText('Oops! Undone. No judgment here.');
});

// Beverage reset
$('bevResetBtn').addEventListener('click', () => {
  const total = getBevTotalToday(selectedBev);
  if (!total) return;
  if (!confirm(`Reset all ${BEV_NAMES[selectedBev]} for today?`)) return;
  state.beverageLog = state.beverageLog.filter(e => e.type !== selectedBev);
  save();
  updateBevUI();
  setMikiImage('comment');
  setMikiText(`All ${BEV_NAMES[selectedBev]} cleared! Fresh start.`);
});

// Miki click toggles speech
mikiImg.addEventListener('click', () => mikiSpeechBubble.classList.toggle('hidden'));

// ══════════════════
// MIKI SPEECH ENGINE
// ══════════════════
function setMikiImage(key) {
  mikiImg.classList.add('fade-out');
  setTimeout(() => {
    mikiImg.src = MIKI_IMGS[key] || MIKI_IMGS.happy;
    mikiImg.classList.remove('fade-out');
  }, 400);
}

function setMikiText(text) {
  mikiSpeechText.textContent = text;
  mikiSpeechBubble.classList.remove('hidden');
  clearTimeout(mikiSpeechTimer);
  mikiSpeechTimer = setTimeout(() => {
    mikiSpeechBubble.classList.add('hidden');
    mikiSpeechTimer = setTimeout(() => mikiSpeechBubble.classList.remove('hidden'), 8000);
  }, 6000);
}

function runMikiIntro() {
  let step = 0;
  function nextIntro() {
    if (step >= MIKI_INTRO.length) {
      state.mikiIntroDone = true;
      save();
      showMikiSpeechForBev(selectedBev);
      return;
    }
    const s = MIKI_INTRO[step];
    setMikiImage(s.img);
    setMikiText(s.t);
    step++;
    setTimeout(nextIntro, 3500);
  }
  nextIntro();
}

function speakMiki(bevType) {
  const total = getBevTotalToday(bevType);
  // Over 1500ml of one beverage? Sly mode!
  if (total > 1500) {
    const slyMsg = MIKI_SLY[Math.floor(Math.random() * MIKI_SLY.length)]
      .replace('{bev}', BEV_NAMES[bevType] || bevType);
    setMikiImage('sly');
    setMikiText(slyMsg);
    return;
  }
  // Normal: cycle through beverage dialogues
  const dialogues = MIKI_SPEECH[bevType];
  if (!dialogues) return;
  if (!mikiSpeechIndex[bevType]) mikiSpeechIndex[bevType] = 0;
  const idx = mikiSpeechIndex[bevType] % dialogues.length;
  const d = dialogues[idx];
  setMikiImage(d.img);
  setMikiText(d.t);
  mikiSpeechIndex[bevType] = idx + 1;
}

function showMikiSpeechForBev(bevType) {
  // Show a random greeting when entering the bev page
  const g = MIKI_GREETINGS[Math.floor(Math.random() * MIKI_GREETINGS.length)];
  setMikiImage(g.img);
  setMikiText(g.t);
}

// ══════════════════
// SETTINGS
// ══════════════════
function prefillSettings() {
  setName.value = state.name;
  setWeight.value = state.weight || '';
  setReminder.value = state.reminderMin || 60;
  updGoalPrev();
}
function updGoalPrev() {
  const w = parseInt(setWeight.value) || 0;
  setGoalPrev.textContent = w > 0 ? calcGoal(w) + ' ml' : '2500 ml';
}
setWeight.addEventListener('input', updGoalPrev);
$('btnSaveSettings').addEventListener('click', () => {
  state.name = setName.value.trim();
  const w = parseInt(setWeight.value) || 0;
  if (w > 0) { state.weight = w; state.goal = calcGoal(w); }
  state.reminderMin = parseInt(setReminder.value) || 0;
  save();
  updateUI();
  scheduleReminders(state.reminderMin);
  overlaySettings.classList.remove('open');
});

// ══════════════════
// REPORTS
// ══════════════════
chartRange.addEventListener('change', () => renderFullReport());

function renderFullReport() {
  // Stats (last 7 days)
  let total = 0, best = 0, streak = 0, ct = true;
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const v = state.weeklyData[k] || 0;
    const p = Math.round((v / state.goal) * 100);
    days.push({ k, v, p });
    total += v;
    if (v > best) best = v;
  }
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].v >= state.goal && ct) streak++;
    else ct = false;
  }

  rptAvg.textContent = Math.round(total / 7);
  rptBest.textContent = best;
  rptStreak.textContent = streak;

  // Heatmap
  rptHeatmap.innerHTML = '';
  days.forEach(({ k, v, p }) => {
    const lvl = p <= 0 ? 0 : p <= 20 ? 1 : p <= 40 ? 2 : p <= 60 ? 3 : p <= 80 ? 4 : 5;
    const c = document.createElement('div');
    c.className = 'heatmap__day';
    c.dataset.level = lvl;
    c.title = `${shortDay(k)}: ${v} ml (${p}%)`;
    c.innerHTML = `<span class="heatmap__day-label">${shortDay(k)}</span><span class="heatmap__day-value">${p}%</span>`;
    rptHeatmap.appendChild(c);
  });

  // Chart
  renderChart();

  // Pie chart
  renderPieChart();
}

function renderChart() {
  const range = chartRange.value;
  const rect = chartCanvas.parentElement.getBoundingClientRect();
  chartCanvas.width = rect.width * 2;
  chartCanvas.height = 360;
  chartCanvas.style.width = rect.width + 'px';
  chartCanvas.style.height = '180px';

  const W = chartCanvas.width, H = chartCanvas.height;
  const cx = chartCtx;
  cx.clearRect(0, 0, W, H);

  let labels = [], values = [];

  if (range === 'weekly') {
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      labels.push(shortDay(k));
      values.push(state.weeklyData[k] || 0);
    }
  } else if (range === 'monthly') {
    for (let i = 29; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      labels.push(String(d.getDate()));
      values.push(state.weeklyData[k] || 0);
    }
  } else {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    for (let m = 0; m < 12; m++) {
      labels.push(months[m]);
      // Sum all days in that month
      let sum = 0, count = 0;
      Object.entries(state.weeklyData).forEach(([k, v]) => {
        const d = new Date(k + 'T00:00:00');
        if (d.getMonth() === m && d.getFullYear() === now.getFullYear()) { sum += v; count++; }
      });
      values.push(count > 0 ? Math.round(sum / count) : 0);
    }
  }

  const maxVal = Math.max(...values, state.goal, 100);
  const padL = 60, padR = 20, padT = 20, padB = 40;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const barW = Math.max(4, (chartW / values.length) * 0.6);
  const gap = chartW / values.length;

  // Grid lines
  cx.strokeStyle = 'rgba(148,163,184,0.2)';
  cx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padT + chartH * (1 - i / 4);
    cx.beginPath(); cx.moveTo(padL, y); cx.lineTo(W - padR, y); cx.stroke();
    cx.fillStyle = 'rgba(100,116,139,0.7)';
    cx.font = '20px Nunito';
    cx.textAlign = 'right';
    cx.fillText(Math.round(maxVal * i / 4), padL - 8, y + 6);
  }

  // Goal line
  const goalY = padT + chartH * (1 - state.goal / maxVal);
  cx.strokeStyle = 'rgba(239,68,68,0.4)';
  cx.setLineDash([8, 4]);
  cx.beginPath(); cx.moveTo(padL, goalY); cx.lineTo(W - padR, goalY); cx.stroke();
  cx.setLineDash([]);

  // Bars
  values.forEach((v, i) => {
    const barH = (v / maxVal) * chartH;
    const x = padL + gap * i + (gap - barW) / 2;
    const y = padT + chartH - barH;

    const barGrad = cx.createLinearGradient(x, y, x, padT + chartH);
    barGrad.addColorStop(0, 'rgba(26,140,255,0.85)');
    barGrad.addColorStop(1, 'rgba(0,91,181,0.65)');
    cx.fillStyle = barGrad;
    cx.beginPath();
    const radius = Math.min(barW / 2, 6);
    cx.roundRect(x, y, barW, barH, [radius, radius, 0, 0]);
    cx.fill();

    // Label below
    cx.fillStyle = 'rgba(100,116,139,0.8)';
    cx.font = range === 'monthly' ? '16px Nunito' : '20px Nunito';
    cx.textAlign = 'center';
    cx.fillText(labels[i], x + barW / 2, H - 10);
  });
}

const PIE_COLORS = {
  water: '#38bdf8',
  tea: '#a3b18a',
  coffee: '#8b6f47',
  matcha: '#6bcf7f',
  juice: '#ffb347',
  milkshake: '#f9a8d4'
};

function renderPieChart() {
  // Gather today's totals
  const totals = { water: state.intake };
  state.beverageLog.forEach(e => {
    totals[e.type] = (totals[e.type] || 0) + e.amount;
  });

  const entries = Object.entries(totals).filter(([, v]) => v > 0);
  const grandTotal = entries.reduce((s, [, v]) => s + v, 0);

  // Canvas setup
  pieCanvas.width = 360;
  pieCanvas.height = 360;
  pieCanvas.style.width = '180px';
  pieCanvas.style.height = '180px';
  const cx = pieCtx;
  cx.clearRect(0, 0, 360, 360);

  if (grandTotal === 0) {
    cx.beginPath();
    cx.arc(180, 180, 140, 0, Math.PI * 2);
    cx.fillStyle = 'rgba(148,163,184,0.15)';
    cx.fill();
    cx.font = 'bold 28px Nunito';
    cx.textAlign = 'center';
    cx.fillStyle = '#94a3b8';
    cx.fillText('No data', 180, 186);
    pieLegend.innerHTML = '';
    return;
  }

  let startAngle = -Math.PI / 2;
  const center = 180, radius = 140;

  entries.forEach(([type, val]) => {
    const sliceAngle = (val / grandTotal) * Math.PI * 2;
    const color = PIE_COLORS[type] || '#94a3b8';

    cx.beginPath();
    cx.moveTo(center, center);
    cx.arc(center, center, radius, startAngle, startAngle + sliceAngle);
    cx.closePath();
    cx.fillStyle = color;
    cx.fill();
    cx.strokeStyle = '#fff';
    cx.lineWidth = 3;
    cx.stroke();

    if (sliceAngle > 0.3) {
      const midAngle = startAngle + sliceAngle / 2;
      const lx = center + Math.cos(midAngle) * radius * 0.6;
      const ly = center + Math.sin(midAngle) * radius * 0.6;
      const pct = Math.round((val / grandTotal) * 100);
      cx.font = 'bold 20px Nunito';
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      cx.fillStyle = '#fff';
      cx.fillText(pct + '%', lx, ly);
    }

    startAngle += sliceAngle;
  });

  // Inner circle (donut)
  cx.beginPath();
  cx.arc(center, center, radius * 0.45, 0, Math.PI * 2);
  cx.fillStyle = '#f0f5ff';
  cx.fill();
  cx.font = 'bold 22px Nunito';
  cx.textAlign = 'center';
  cx.textBaseline = 'middle';
  cx.fillStyle = '#334155';
  cx.fillText(grandTotal + ' ml', center, center);

  // Legend
  pieLegend.innerHTML = entries.map(([type, val]) => {
    const name = BEV_NAMES[type] || (type.charAt(0).toUpperCase() + type.slice(1));
    const color = PIE_COLORS[type] || '#94a3b8';
    const pct = Math.round((val / grandTotal) * 100);
    return `<div class="pie-legend__item">
      <span class="pie-legend__dot" style="background:${color}"></span>
      <span>${name}</span>
      <span class="pie-legend__val">${val} ml (${pct}%)</span>
    </div>`;
  }).join('');
}

// ══════════════════
// TODAY'S LOG
// ══════════════════
function renderTodayLog() {
  // Summary chips
  const totals = { water: state.intake };
  state.beverageLog.forEach(e => {
    if (e.type !== 'water') totals[e.type] = (totals[e.type] || 0) + e.amount;
  });

  logSummary.innerHTML = '';
  Object.entries(totals).forEach(([type, amount]) => {
    if (amount <= 0) return;
    const color = type === 'water' ? '#1a8cff' : BEV_COLORS[type]?.fill || '#999';
    const name = type === 'water' ? 'Water' : (BEV_NAMES[type] || type);
    const chip = document.createElement('div');
    chip.className = 'log-chip';
    chip.innerHTML = `<span class="log-chip__dot" style="background:${color}"></span>${name}: ${amount} ml`;
    logSummary.appendChild(chip);
  });

  // Build log entries (reverse chronological)
  logList.innerHTML = '';
  const allEntries = [...state.beverageLog].reverse();
  if (allEntries.length === 0) {
    logList.innerHTML = '<p class="log-empty">No drinks logged yet today.</p>';
    return;
  }

  allEntries.forEach(entry => {
    const color = entry.type === 'water' ? '#1a8cff' : BEV_COLORS[entry.type]?.fill || '#999';
    const name = entry.type === 'water' ? 'Water' : (BEV_NAMES[entry.type] || entry.type);
    const el = document.createElement('div');
    el.className = 'log-entry';
    el.innerHTML = `
      <span class="log-entry__color" style="background:${color}"></span>
      <div class="log-entry__info">
        <div class="log-entry__type">${name}</div>
        <div class="log-entry__amount">${entry.amount} ml</div>
      </div>
      <span class="log-entry__time">${entry.time}</span>`;
    logList.appendChild(el);
  });
}

// Soft bubble celebration
function showConfetti() {
  if (confettiDone) return;
  confettiDone = true;
  const cv = document.createElement('canvas');
  cv.className = 'confetti-canvas';
  cv.width = innerWidth;
  cv.height = innerHeight;
  document.body.appendChild(cv);
  const cx = cv.getContext('2d');
  const bubbles = [];
  for (let i = 0; i < 45; i++) {
    bubbles.push({
      x: Math.random() * cv.width,
      y: cv.height + Math.random() * cv.height * 0.4,
      r: 5 + Math.random() * 18,
      speed: 0.7 + Math.random() * 1.6,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.015 + Math.random() * 0.025,
      wobbleAmp: 0.4 + Math.random() * 1,
      alpha: 0.25 + Math.random() * 0.2
    });
  }
  let f = 0;
  (function draw() {
    cx.clearRect(0, 0, cv.width, cv.height);
    let alive = false;
    for (const b of bubbles) {
      b.y -= b.speed;
      b.wobble += b.wobbleSpeed;
      b.x += Math.sin(b.wobble) * b.wobbleAmp;
      const progress = 1 - (b.y / cv.height);
      const fade = Math.max(0, b.alpha * (1 - progress * 0.7));
      if (b.y + b.r > -20 && fade > 0.01) alive = true;
      else continue;
      cx.beginPath();
      cx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      cx.strokeStyle = `rgba(140,200,255,${fade * 1.2})`;
      cx.lineWidth = 1;
      cx.stroke();
      cx.fillStyle = `rgba(200,230,255,${fade * 0.5})`;
      cx.fill();
      cx.beginPath();
      cx.arc(b.x - b.r * 0.25, b.y - b.r * 0.3, b.r * 0.2, 0, Math.PI * 2);
      cx.fillStyle = `rgba(255,255,255,${fade * 0.6})`;
      cx.fill();
    }
    f++;
    if (alive && f < 400) requestAnimationFrame(draw);
    else cv.remove();
  })();
}

// Mizu click toggles speech
mizuImg.addEventListener('click', () => speechBubble.classList.toggle('hidden'));

// Resize handler
window.addEventListener('resize', () => {
  if (!screenMain.classList.contains('hidden')) resizeCanvas();
  if (!screenBev.classList.contains('hidden')) { resizeBevCanvas(); resizeBevBg(); }
});

// ══════════════════════════════
// PWA / SERVICE WORKER / NOTIFS
// ══════════════════════════════
let swRegistration = null;

async function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  try {
    swRegistration = await navigator.serviceWorker.register('./service-worker.js');
    console.log('SW registered');
  } catch (e) {
    console.warn('SW registration failed:', e);
  }
}

async function requestNotifPermission() {
  if (!('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;
  const result = await Notification.requestPermission();
  return result === 'granted';
}

async function scheduleReminders(intervalMin) {
  if (!swRegistration || !swRegistration.active) return;
  if (intervalMin <= 0) {
    swRegistration.active.postMessage({ type: 'CANCEL_REMINDERS' });
    return;
  }
  const allowed = await requestNotifPermission();
  if (!allowed) { console.warn('Notification permission denied'); return; }
  swRegistration.active.postMessage({ type: 'SCHEDULE_REMINDERS', intervalMin });
}

// ── Init ──
async function init() {
  load();
  await registerSW();

  if (state.setupDone) {
    screenIntro.classList.add('hidden');
    screenSetup.classList.add('hidden');
    screenMain.classList.remove('hidden');
    if (state.intake >= state.goal) confettiDone = true;
    counterGoal.textContent = state.goal;
    resizeCanvas();
    targetPct = clamp(Math.round((state.intake / state.goal) * 100), 0, 100);
    currentPct = targetPct;
    updateUI();
    requestAnimationFrame(tick);
    startIdleTimer();

    if (state.reminderMin > 0) {
      setTimeout(() => scheduleReminders(state.reminderMin), 1000);
    }
  }
}

init();
