// Minimal "dodge falling squares" demo
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');
const scoreEl = document.getElementById('score');

let running = false;
let player = {x: canvas.width/2 - 12, y: canvas.height - 36, w:24, h:24, speed:220};
let obstacles = [];
let lastTime = 0;
let spawnTimer = 0;
let score = 0;

function reset(){
  obstacles = [];
  score = 0;
  player.x = canvas.width/2 - player.w/2;
  postScore();
}

function spawn(){
  const w = 18 + Math.random()*26;
  obstacles.push({
    x: Math.random()*(canvas.width - w),
    y: -w,
    w, h: w,
    speed: 80 + Math.random()*140
  });
}

function update(dt){
  spawnTimer += dt;
  if (spawnTimer > 0.9) { spawn(); spawnTimer = 0; }
  // move obstacles
  for (let o of obstacles) {
    o.y += o.speed * dt;
  }
  // remove offscreen and increase score
  obstacles = obstacles.filter(o => {
    if (o.y > canvas.height + 50) { score += 1; postScore(); return false; }
    return true;
  });
  // player input
  if (keys.left) player.x -= player.speed * dt;
  if (keys.right) player.x += player.speed * dt;
  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));
  // collision
  for (let o of obstacles) {
    if (rectIntersect(o, player)) {
      running = false;
    }
  }
}

function rectIntersect(a,b){ return !(a.x+a.w < b.x || a.x > b.x+b.w || a.y+a.h < b.y || a.y > b.y+b.h) }

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // background grid
  ctx.fillStyle = "#06111a"; ctx.fillRect(0,0,canvas.width,canvas.height);
  // player
  ctx.fillStyle = "#06b6d4";
  ctx.fillRect(player.x, player.y, player.w, player.h);
  // obstacles
  ctx.fillStyle = "#ef4444";
  for (let o of obstacles) ctx.fillRect(o.x, o.y, o.w, o.h);
  // HUD
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "12px monospace";
  ctx.fillText("Avoid the red squares. Use left/right arrows or A/D.", 8, 18);
}

function loop(ts){
  if (!lastTime) lastTime = ts;
  const dt = Math.min(0.04, (ts - lastTime)/1000);
  lastTime = ts;
  if (running) update(dt);
  draw();
  if (running) requestAnimationFrame(loop);
}

function postScore(){
  scoreEl.textContent = 'Score: ' + score;
  try {
    // Send score to parent window (the hub) so it can display it
    const msg = JSON.stringify({type:'score', value: score});
    window.parent.postMessage(msg, "*");
  } catch (e){}
}

startBtn.addEventListener('click', () => {
  if (!running) {
    reset();
    running = true;
    lastTime = 0;
    requestAnimationFrame(loop);
  } else {
    running = false;
  }
});

// Input
const keys = {left:false,right:false};
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keys.left = true;
  if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keys.right = true;
  if (e.key === ' ' && !running) startBtn.click();
});
window.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keys.left = false;
  if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keys.right = false;
});