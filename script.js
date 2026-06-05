// Canvas particles
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

const petals = Array.from({length: 24}, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 5 + 3,
  dx: (Math.random() - 0.5) * 0.35,
  dy: Math.random() * 0.45 + 0.15,
  rot: Math.random() * Math.PI * 2,
  drot: (Math.random() - 0.5) * 0.018,
  alpha: Math.random() * 0.1 + 0.04,
  type: 'petal'
}));

const hearts = Array.from({length: 10}, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight + window.innerHeight,
  size: Math.random() * 10 + 6,
  dx: (Math.random() - 0.5) * 0.4,
  dy: -(Math.random() * 0.6 + 0.3),
  alpha: Math.random() * 0.18 + 0.06,
  rot: (Math.random() - 0.5) * 0.3
}));

const stars = Array.from({length: 30}, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 1.5 + 0.5,
  alpha: Math.random() * 0.4 + 0.1,
  twinkle: Math.random() * Math.PI * 2,
  speed: Math.random() * 0.03 + 0.01
}));

function drawHeart(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.3); 
  ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.3, 0, size * 0.6);
  ctx.bezierCurveTo(-size, -size * 0.3, -size * 0.5, -size, 0, -size * 0.3);
  ctx.fill();
  ctx.restore();
}

function drawStar(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const innerAngle = ((i * 4 + 2) * Math.PI) / 5 - Math.PI / 2;
    if (i === 0) ctx.moveTo(x + r * Math.cos(angle), y + r * Math.sin(angle));
    else ctx.lineTo(x + r * Math.cos(angle), y + r * Math.sin(angle));
    ctx.lineTo(x + (r * 0.4) * Math.cos(innerAngle), y + (r * 0.4) * Math.sin(innerAngle));
  }
  ctx.closePath();
  ctx.fill();
}

let burst = [];

function spawnBurst(x, y) {
  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4.5 + 1;
    burst.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: Math.random() * 3.5 + 1.5,
      alpha: 1,
      color: Math.random() > 0.5 ? '#D4AF37' : (Math.random() > 0.5 ? '#C41E3A' : '#FF6080')
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const s of stars) {
    s.twinkle += s.speed; 
    const a = s.alpha * (0.5 + 0.5 * Math.sin(s.twinkle));
    ctx.globalAlpha = a;
    ctx.fillStyle = '#F5E27A';
    drawStar(ctx, s.x, s.y, s.r);
  }

  for (const h of hearts) {
    ctx.globalAlpha = h.alpha;
    ctx.fillStyle = '#C41E3A';
    drawHeart(ctx, h.x, h.y, h.size);
    h.x += h.dx;
    h.y += h.dy;
    h.alpha -= 0.0003; 
    if (h.y < -40 || h.alpha <= 0) {
      h.x = Math.random() * canvas.width;
      h.y = canvas.height + 20;
      h.alpha = Math.random() * 0.18 + 0.06;
      h.size = Math.random() * 10 + 6;
    }
  }

  for (const p of petals) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = '#C41E3A';
    ctx.beginPath();
    ctx.ellipse(0, 0, p.r, p.r * 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    p.x += p.dx; p.y += p.dy; p.rot += p.drot;
    if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
    if (p.x < -20) p.x = canvas.width + 20;
    if (p.x > canvas.width + 20) p.x = -20;
  }

  for (let i = burst.length - 1; i >= 0; i--) {
    const b = burst[i];
    ctx.globalAlpha = b.alpha;
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    b.x += b.vx; b.y += b.vy; b.vy += 0.07; b.alpha -= 0.017;
    if (b.alpha <= 0) burst.splice(i, 1);
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}
draw();

const screenGift = document.getElementById('screen-gift');
const screenTeddy = document.getElementById('screen-teddy');
const screenRose = document.getElementById('screen-rose');
const screenMsg = document.getElementById('screen-msg');
const giftBtn = document.getElementById('giftBtn');
const giftLid = document.getElementById('giftLid');
const teddyBtn = document.getElementById('teddyBtn');
const teddyPrompt = document.getElementById('teddyPrompt');
const roseBtn = document.getElementById('roseBtn');
const reopenBtn = document.getElementById('reopenBtn');

giftBtn.addEventListener('click', () => {
  const rect = giftBtn.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  giftLid.classList.add('open');

  setTimeout(() => {
    screenGift.classList.add('hidden');
    setTimeout(() => {
      screenGift.style.display = 'none';
      screenTeddy.style.display = 'flex';
    }, 900);
  }, 700);
});

let teddyClicked = false;
teddyBtn.addEventListener('click', () => {
  if (teddyClicked) return;
  teddyClicked = true;
  teddyBtn.classList.add('giving');
  teddyPrompt.style.opacity = '0';

  const rect = teddyBtn.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);

  setTimeout(() => {
    screenTeddy.classList.add('hidden');
    setTimeout(() => {
      screenTeddy.style.display = 'none';
      screenRose.style.display = 'flex';
    }, 900);
  }, 1200);
});

roseBtn.addEventListener('click', () => {
  const rect = roseBtn.getBoundingClientRect();
  spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  screenRose.classList.add('hidden');
  setTimeout(() => {
    screenRose.style.display = 'none';
    screenMsg.style.display = 'block';
    window.scrollTo(0, 0);
  }, 800);
});

reopenBtn.addEventListener('click', () => {
  screenMsg.style.display = 'none';
  giftLid.classList.remove('open');
  teddyBtn.classList.remove('giving');
  teddyClicked = false;
  teddyPrompt.style.opacity = '1';
  screenRose.style.display = 'none';
  screenRose.classList.remove('hidden');
  screenTeddy.style.display = 'none';
  screenTeddy.classList.remove('hidden');
  screenGift.style.display = 'flex';
  screenGift.classList.remove('hidden');
  window.scrollTo(0, 0);
});