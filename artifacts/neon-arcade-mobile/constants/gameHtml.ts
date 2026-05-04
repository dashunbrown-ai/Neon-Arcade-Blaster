export const GAME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>Neon Arcade Blaster</title>
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
<style>
  :root{
    --cyan:#00ffff;
    --magenta:#ff00ff;
    --blue:#0088ff;
    --purple:#7a00ff;
    --bg:#020208;
  }
  *{box-sizing:border-box; -webkit-tap-highlight-color:transparent;}
  html,body{
    margin:0; padding:0; width:100%; height:100%; overflow:hidden;
    background:var(--bg); color:#fff; font-family:'Press Start 2P', monospace;
    user-select:none; -webkit-user-select:none; touch-action:none;
  }
  canvas{display:block; width:100vw; height:100vh; background:transparent;}
  #hud{
    position:absolute; top:0; left:0; right:0; padding:14px 16px;
    display:flex; justify-content:space-between; align-items:flex-start;
    pointer-events:none; z-index:5; font-size:12px;
    text-shadow:0 0 6px var(--cyan), 0 0 12px var(--cyan);
  }
  #score{color:#fff; font-size:14px;}
  #lives{color:var(--magenta); text-shadow:0 0 8px var(--magenta), 0 0 16px var(--magenta); font-size:16px; letter-spacing:4px;}
  #topCenter{
    position:absolute; left:50%; top:12px; transform:translateX(-50%);
    display:flex; flex-direction:column; align-items:center; gap:8px; pointer-events:none;
  }
  #level{font-size:11px; color:var(--cyan); opacity:.9;}
  #autoWrap{pointer-events:auto; display:flex; align-items:center; gap:6px; font-size:10px; background:rgba(0,0,0,.5); padding:6px 10px; border:1px solid rgba(0,255,255,.3); border-radius:6px; backdrop-filter:blur(4px);}
  #autofire{accent-color:var(--magenta); width:16px; height:16px; cursor:pointer;}
  #powerBar{
    position:absolute; bottom:18px; left:50%; transform:translateX(-50%);
    width:min(280px,70vw); height:16px; border:2px solid var(--cyan);
    background:rgba(0,0,0,.6); box-shadow:0 0 12px var(--cyan), inset 0 0 12px rgba(0,255,255,.2);
    display:none; z-index:5; overflow:hidden;
  }
  #powerFill{height:100%; width:0%; background:linear-gradient(90deg,var(--magenta),var(--cyan)); box-shadow:0 0 14px var(--cyan); transition:width .1s linear;}
  #powerText{position:absolute; top:-20px; width:100%; text-align:center; font-size:9px; color:var(--cyan); text-shadow:0 0 6px var(--cyan);}
  #pauseBtn{
    position:absolute; top:56px; right:14px; width:44px; height:44px;
    border:2px solid var(--cyan); background:rgba(0,0,0,.55); color:var(--cyan);
    display:flex; align-items:center; justify-content:center; border-radius:10px;
    cursor:pointer; z-index:6; font-size:18px; box-shadow:0 0 14px rgba(0,255,255,.5);
    pointer-events:auto; touch-action:manipulation;
  }
  .overlay{
    position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center;
    background:radial-gradient(ellipse at center, rgba(15,0,40,.92) 0%, rgba(0,0,0,.96) 70%);
    z-index:10; text-align:center; padding:24px; backdrop-filter:blur(6px);
  }
  .hidden{display:none !important;}
  .neon-title{
    font-size:clamp(28px,9vw,72px); line-height:1.05; margin:0 0 14px;
    color:#fff; text-shadow:0 0 8px #0ff,0 0 18px #0ff,0 0 36px var(--magenta),0 0 70px var(--magenta);
    animation:pulse 2s ease-in-out infinite alternate;
  }
  @keyframes pulse{from{transform:scale(1); filter:brightness(1)} to{transform:scale(1.03); filter:brightness(1.2)}}
  .high{color:var(--cyan); margin:6px 0 16px; font-size:11px; text-shadow:0 0 8px var(--cyan);}
  .instructions{max-width:680px; margin:12px 0 8px; font-size:9px; line-height:1.9; color:#aee; opacity:.9;}
  .instructions p{margin:6px 0;}
  .neon-btn{
    margin-top:18px; background:transparent; border:3px solid var(--cyan); color:#fff;
    padding:14px 24px; font-family:'Press Start 2P'; font-size:12px; cursor:pointer;
    box-shadow:0 0 18px var(--cyan), inset 0 0 18px rgba(0,255,255,.12);
    text-shadow:0 0 8px var(--cyan); transition:transform .15s, box-shadow .2s, border-color .2s;
  }
  .neon-btn:active{transform:scale(.97);}
  .auto-label{margin-top:14px; font-size:10px; color:#8ff; display:flex; align-items:center; gap:8px; cursor:pointer;}
  .auto-label input{accent-color:var(--magenta); width:16px; height:16px;}
  #paused h1{font-size:clamp(24px,7vw,56px); color:#fff; text-shadow:0 0 12px var(--magenta),0 0 30px var(--magenta);}
  #paused p{color:var(--cyan); font-size:10px; margin-top:10px;}
  #gameover h1{color:#fff; text-shadow:0 0 12px #f00,0 0 28px var(--magenta); font-size:clamp(22px,7vw,52px);}
  #gameover p{margin:8px 0; font-size:13px;}
</style>
</head>
<body>
<canvas id="game"></canvas>
<div id="hud">
  <div id="score">000000</div>
  <div id="topCenter">
    <div id="autoWrap"><input type="checkbox" id="autofire"><label for="autofire">AUTO</label></div>
    <div id="level">LVL 1</div>
  </div>
  <div id="lives">&#9829;&#9829;&#9829;<span style="opacity:.22"></span></div>
</div>
<div id="powerBar"><div id="powerFill"></div><div id="powerText"></div></div>
<div id="pauseBtn">&#9208;</div>
<div id="start" class="overlay">
  <h1 class="neon-title">NEON<br>ARCADE<br>BLASTER</h1>
  <div class="high">HIGH SCORE <span id="highScoreStart">0</span></div>
  <div class="instructions">
    <p>DRAG TO MOVE &bull; TAP TOP TO SHOOT</p>
    <p>DESTROY WAVES &bull; GRAB POWER-UPS &bull; SURVIVE</p>
  </div>
  <button id="startBtn" class="neon-btn">TAP TO START</button>
  <label class="auto-label"><input type="checkbox" id="autoStart"> Enable Auto-Fire</label>
</div>
<div id="paused" class="overlay hidden">
  <h1>PAUSED</h1>
  <p>Tap to Resume</p>
</div>
<div id="gameover" class="overlay hidden">
  <h1>GAME OVER</h1>
  <p>SCORE <span id="finalScore">0</span></p>
  <div class="high">BEST <span id="finalHigh">0</span></div>
  <button id="restartBtn" class="neon-btn">PLAY AGAIN</button>
</div>
<script>
(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const livesEl = document.getElementById('lives');
  const levelEl = document.getElementById('level');
  const autoFireEl = document.getElementById('autofire');
  const powerBar = document.getElementById('powerBar');
  const powerFill = document.getElementById('powerFill');
  const powerText = document.getElementById('powerText');
  const startOverlay = document.getElementById('start');
  const pausedOverlay = document.getElementById('paused');
  const gameoverOverlay = document.getElementById('gameover');
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');
  const highStart = document.getElementById('highScoreStart');
  const finalScoreEl = document.getElementById('finalScore');
  const finalHighEl = document.getElementById('finalHigh');
  const autoStart = document.getElementById('autoStart');
  const pauseBtn = document.getElementById('pauseBtn');

  let dpr = Math.max(1, window.devicePixelRatio || 1);
  let W=0, H=0, lastTime=0, state='start';
  let score=0, highScore=parseInt(localStorage.getItem('neonArcadeHigh')||'0'), level=1, kills=0, lives=3;
  let player=null, bullets=[], enemies=[], particles=[], powerups=[], stars=[];
  let keys={}, autoFire=false, shake=0, enemyTimer=0, gridOffset=0;
  let touchActive=false, touchX=0;
  let audioCtx=null;

  function resize(){
    W = window.innerWidth; H = window.innerHeight;
    dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W+'px'; canvas.style.height = H+'px';
    ctx.setTransform(1,0,0,1,0,0); ctx.scale(dpr,dpr);
    initStars();
    if(player){ player.y = H - player.h - 30; }
  }
  window.addEventListener('resize', resize);
  resize();

  function initStars(){
    stars = [];
    for(let i=0;i<220;i++){
      stars.push({x:Math.random()*W, y:Math.random()*H, s:Math.random()*2+0.5, v:Math.random()*30+20, a:Math.random()*0.5+0.4});
    }
  }

  function resetGame(){
    score=0; level=1; kills=0; lives=3; enemyTimer=0; shake=0;
    bullets=[]; enemies=[]; particles=[]; powerups=[];
    const pw = Math.max(36, Math.min(64, W*0.1));
    const ph = pw*1.25;
    player = {x:W/2-pw/2, y:H-ph-30, w:pw, h:ph, speed:520, targetX:W/2-pw/2, cd:0, rapid:0, triple:0, shield:0, inv:0, justShot:false};
    updateHUD();
    powerBar.style.display='none';
  }

  function startGame(){
    autoFire = autoStart.checked || autoFireEl.checked;
    autoFireEl.checked = autoFire;
    resetGame();
    state='playing';
    startOverlay.classList.add('hidden');
    gameoverOverlay.classList.add('hidden');
    pausedOverlay.classList.add('hidden');
    initAudio();
  }

  function gameOver(){
    state='gameover';
    if(score>highScore){ highScore=score; localStorage.setItem('neonArcadeHigh', highScore); }
    finalScoreEl.textContent = score;
    finalHighEl.textContent = highScore;
    highStart.textContent = highScore;
    gameoverOverlay.classList.remove('hidden');
    playGameOver();
  }

  function togglePause(){
    if(state==='playing'){ state='paused'; pausedOverlay.classList.remove('hidden'); }
    else if(state==='paused'){ state='playing'; pausedOverlay.classList.add('hidden'); }
  }

  function updateHUD(){
    scoreEl.textContent = String(score).padStart(6,'0');
    levelEl.textContent = 'LVL '+level;
    livesEl.innerHTML = '&#9829;'.repeat(lives) + '<span style="opacity:.22">'+'&#9829;'.repeat(Math.max(0,3-lives))+'</span>';
    highStart.textContent = highScore;
  }

  function initAudio(){ if(audioCtx) return; try{ audioCtx = new (window.AudioContext||window.webkitAudioContext)(); } catch(e){} }
  function beep({freq=440, freq2=null, dur=0.08, type='square', vol=0.12}){
    if(!audioCtx) return;
    try{
      const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
      o.type=type; o.frequency.setValueAtTime(freq, audioCtx.currentTime);
      if(freq2) o.frequency.exponentialRampToValueAtTime(freq2, audioCtx.currentTime+dur);
      g.gain.setValueAtTime(vol, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime+dur);
      o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+dur+0.02);
    } catch(e){}
  }
  function playLaser(){ beep({freq:900, freq2:320, dur:0.07, type:'square', vol:0.13}); }
  function playHit(){ beep({freq:220, dur:0.04, type:'sawtooth', vol:0.06}); }
  function playPower(){ beep({freq:600,dur:0.07}); setTimeout(()=>beep({freq:800,dur:0.07}),70); setTimeout(()=>beep({freq:1100,dur:0.09, type:'triangle'}),140); }
  function playExplode(){
    if(!audioCtx) return;
    try{
      const len = audioCtx.sampleRate*0.28; const buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate); const d=buf.getChannelData(0);
      for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2);
      const src=audioCtx.createBufferSource(); src.buffer=buf;
      const f=audioCtx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=1200;
      const g=audioCtx.createGain(); g.gain.setValueAtTime(0.5,audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.01,audioCtx.currentTime+0.25);
      src.connect(f).connect(g).connect(audioCtx.destination); src.start();
    } catch(e){}
  }
  function playGameOver(){ [520,420,320,220].forEach((f,i)=>setTimeout(()=>beep({freq:f,dur:0.18,type:'sawtooth',vol:0.14}), i*160)); }

  window.addEventListener('keydown', e=>{
    if(['ArrowLeft','ArrowRight','Space','KeyA','KeyD','KeyP'].includes(e.code)) e.preventDefault();
    keys[e.code]=true;
    if(e.code==='KeyP') togglePause();
    if(state!=='playing' && (e.code==='Space'||e.code==='Enter')){ if(state==='start'||state==='gameover') startGame(); else if(state==='paused') togglePause();}
  });
  window.addEventListener('keyup', e=>{ keys[e.code]=false; });
  autoFireEl.addEventListener('change', e=> autoFire=e.target.checked);
  startBtn.addEventListener('click', startGame);
  restartBtn.addEventListener('click', startGame);
  pauseBtn.addEventListener('click', togglePause);
  pausedOverlay.addEventListener('click', togglePause);

  function canvasPos(t){ const r=canvas.getBoundingClientRect(); return {x:(t.clientX-r.left)*(W/r.width), y:(t.clientY-r.top)*(H/r.height)}; }
  canvas.addEventListener('touchstart', e=>{
    e.preventDefault(); initAudio();
    const t=e.touches[0]; const p=canvasPos(t); touchActive=true; touchX=p.x;
    if(state==='playing' && p.y < H*0.6){ player.justShot=true; }
    else if(state==='start') startGame();
    else if(state==='paused') togglePause();
    else if(state==='gameover') startGame();
  },{passive:false});
  canvas.addEventListener('touchmove', e=>{ e.preventDefault(); const t=e.touches[0]; if(t){ touchX=canvasPos(t).x; } },{passive:false});
  canvas.addEventListener('touchend', e=>{ e.preventDefault(); touchActive=false; },{passive:false});
  canvas.addEventListener('mousedown', e=>{ initAudio(); if(state==='playing' && e.clientY < H*0.6) player.justShot=true; });

  function shoot(){
    if(player.cd>0) return;
    playLaser();
    player.cd = player.rapid>0 ? 0.11 : 0.21;
    const cx = player.x + player.w/2; const cy = player.y;
    if(player.triple>0){
      bullets.push({x:cx-14,y:cy,vy:-950,w:4,h:16}); bullets.push({x:cx,y:cy-4,vy:-980,w:4,h:18}); bullets.push({x:cx+14,y:cy,vy:-950,w:4,h:16});
    }else{
      bullets.push({x:cx,y:cy,vy:-980,w:4,h:18});
    }
  }

  function spawnEnemy(){
    const isAlien = Math.random()<0.55 + Math.min(0.25, level*0.03);
    const size = isAlien ? rand(28,40) : rand(32,52);
    const x = rand(size, W-size);
    enemies.push({
      type:isAlien?'alien':'asteroid', x:x-size/2, y:-size-10, w:size, h:size, vy:rand(70,130)+level*14,
      hp:isAlien?1: (level>3?3:2), rot:0, rs:rand(-1.8,1.8), phase:Math.random()*6.28, wob:isAlien?38:12, pts:isAlien?20:12,
      poly:isAlien?null:Array.from({length:9},(_,i)=>0.75+Math.random()*0.35)
    });
  }

  function spawnPower(x,y){
    const r=Math.random();
    const type = r<0.34?'rapid': r<0.67?'triple':'shield';
    powerups.push({x,y,vy:90,w:28,h:28,type,t:0});
  }

  function explode(x,y,color,amount=18){
    for(let i=0;i<amount;i++){
      const a=Math.random()*Math.PI*2, sp=rand(60,280);
      particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:rand(0.4,0.9),max:1,sz:rand(2,5),c:color});
    }
  }

  function hitPlayer(){
    if(player.inv>0 || player.shield>0) return;
    lives--; player.inv=1.8; shake=16; playExplode(); explode(player.x+player.w/2, player.y+player.h/2, '#ff00ff', 28);
    updateHUD();
    if(lives<=0){ gameOver(); } else { player.shield = Math.max(player.shield, 0.5); }
  }

  function update(dt){
    if(state!=='playing') return;
    dt = Math.min(dt, 0.033);
    gridOffset = (gridOffset + dt*45) % 40;
    player.cd -= dt; player.rapid = Math.max(0, player.rapid-dt); player.triple = Math.max(0, player.triple-dt); player.shield = Math.max(0, player.shield-dt); player.inv = Math.max(0, player.inv-dt);
    let dir = (keys['ArrowLeft']||keys['KeyA']?-1:0) + (keys['ArrowRight']||keys['KeyD']?1:0);
    if(touchActive){ player.targetX = Math.max(0, Math.min(W-player.w, touchX - player.w/2)); player.x += (player.targetX - player.x)*0.3; }
    else { player.x += dir*player.speed*dt; player.x = Math.max(4, Math.min(W-player.w-4, player.x)); player.targetX = player.x; }
    if((keys['Space']||autoFire||player.justShot) && player.cd<=0){ shoot(); player.justShot=false; }
    for(let i=bullets.length-1;i>=0;i--){ const b=bullets[i]; b.y += b.vy*dt; if(b.y<-20) bullets.splice(i,1); }
    enemyTimer -= dt;
    if(enemyTimer<=0){ enemyTimer = Math.max(0.35, 1.6 - level*0.11); const n = level<2?1: (Math.random()<0.25?2:1); for(let i=0;i<n;i++) spawnEnemy(); }
    for(let i=enemies.length-1;i>=0;i--){
      const e=enemies[i]; e.y += e.vy*dt; e.x += Math.sin(e.y*0.008 + e.phase)*e.wob*dt; e.rot += e.rs*dt;
      if(e.y > H+80){ enemies.splice(i,1); continue; }
      if(circleCollide(e.x+e.w/2, e.y+e.h/2, e.w*0.45, player.x+player.w/2, player.y+player.h/2, player.w*0.4)){
        if(player.shield>0){ player.shield=0; explode(e.x+e.w/2,e.y+e.h/2,'#00ffff',22); playExplode(); enemies.splice(i,1); shake=10; }
        else if(player.inv<=0){ hitPlayer(); enemies.splice(i,1); }
      }
    }
    for(let i=enemies.length-1;i>=0;i--){
      const e=enemies[i];
      for(let j=bullets.length-1;j>=0;j--){
        const b=bullets[j];
        if(Math.abs(b.x-(e.x+e.w/2))<e.w*0.48 && Math.abs(b.y-(e.y+e.h/2))<e.h*0.55){
          bullets.splice(j,1); e.hp--; playHit(); explode(b.x,b.y,'#00ffff',6);
          if(e.hp<=0){ score+=e.pts; kills++; explode(e.x+e.w/2,e.y+e.h/2, e.type==='alien'?'#00ffff':'#ff00ff',24); playExplode(); shake=Math.max(shake,6); if(Math.random()<0.16) spawnPower(e.x+e.w/2,e.y+e.h/2); enemies.splice(i,1); updateHUD(); }
          break;
        }
      }
    }
    for(let i=powerups.length-1;i>=0;i--){
      const p=powerups[i]; p.y+=p.vy*dt; p.t+=dt;
      if(p.y>H+40){ powerups.splice(i,1); continue; }
      if(circleCollide(p.x,p.y,18, player.x+player.w/2, player.y+player.h/2, player.w*0.5)){
        playPower(); if(p.type==='rapid') player.rapid=8; else if(p.type==='triple') player.triple=8; else player.shield=8;
        explode(p.x,p.y, p.type==='rapid'?'#0088ff':p.type==='triple'?'#ff00ff':'#00ffff',16);
        powerups.splice(i,1);
      }
    }
    for(let i=particles.length-1;i>=0;i--){ const p=particles[i]; p.life-=dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=80*dt; if(p.life<=0) particles.splice(i,1); }
    if(particles.length>400) particles.splice(0, particles.length-400);
    const need = 16 + level*4; if(kills>=need){ level++; kills=0; updateHUD(); explode(W/2, H*0.3, '#ffffff', 30); }
    let active=null;
    if(player.shield>0) active={t:player.shield, m:8, txt:'SHIELD', c:'#00ffff'};
    else if(player.triple>0) active={t:player.triple, m:8, txt:'TRIPLE', c:'#ff00ff'};
    else if(player.rapid>0) active={t:player.rapid, m:8, txt:'RAPID', c:'#0088ff'};
    if(active){ powerBar.style.display='block'; powerFill.style.width=(active.t/active.m*100)+'%'; powerFill.style.background=active.c; powerText.textContent=active.txt; }
    else powerBar.style.display='none';
    if(shake>0) shake*=0.88;
  }

  function circleCollide(x1,y1,r1,x2,y2,r2){ const dx=x1-x2, dy=y1-y2; return dx*dx+dy*dy < (r1+r2)*(r1+r2); }
  function rand(a,b){ return a + Math.random()*(b-a); }

  function drawGrid(){
    const horizon = H*0.58;
    ctx.save();
    ctx.shadowBlur=24; ctx.shadowColor='#ff00ff'; ctx.strokeStyle='rgba(255,0,255,0.9)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(0,horizon); ctx.lineTo(W,horizon); ctx.stroke();
    ctx.shadowBlur=0;
    ctx.strokeStyle='rgba(0,255,255,0.18)'; ctx.lineWidth=1;
    for(let x=-W; x<W*2; x+=70){
      ctx.beginPath(); ctx.moveTo(x, horizon); const vx = W/2 + (x-W/2)*0.12; ctx.lineTo(vx, H); ctx.stroke();
    }
    ctx.strokeStyle='rgba(0,255,255,0.22)';
    for(let y=0; y<26; y++){
      const yy = horizon + y*28 + (gridOffset*(y*0.06+0.6));
      if(yy>H) continue;
      const t = (yy - horizon)/(H - horizon); const alpha = 0.25 + t*0.5;
      ctx.globalAlpha = alpha*0.9;
      ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
    }
    ctx.restore();
  }

  function render(){
    ctx.fillStyle='#020208'; ctx.fillRect(0,0,W,H);
    const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#0b0024'); g.addColorStop(0.5,'#050510'); g.addColorStop(1,'#000');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.save();
    for(const s of stars){ s.y += s.v*0.016; if(s.y>H) {s.y=0; s.x=Math.random()*W;} ctx.globalAlpha=s.a; ctx.fillStyle='#bff'; ctx.shadowBlur=8; ctx.shadowColor='#0ff'; ctx.fillRect(s.x, s.y, s.s, s.s); }
    ctx.restore();
    drawGrid();
    if(state==='start'){ return; }
    ctx.save();
    if(shake>0) ctx.translate((Math.random()-0.5)*shake*1.6, (Math.random()-0.5)*shake);
    for(const p of powerups){
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.t*2);
      const col = p.type==='rapid'?'#0088ff':p.type==='triple'?'#ff00ff':'#00ffff';
      ctx.shadowBlur=20; ctx.shadowColor=col; ctx.strokeStyle=col; ctx.fillStyle=col+'30'; ctx.lineWidth=2;
      ctx.fillRect(-14,-14,28,28); ctx.strokeRect(-14,-14,28,28);
      ctx.fillStyle='#fff'; ctx.font='bold 14px "Press Start 2P"'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(p.type==='rapid'?'R':p.type==='triple'?'3':'S',0,1);
      ctx.restore();
    }
    ctx.shadowBlur=16; ctx.shadowColor='#00ffff';
    for(const b of bullets){ ctx.fillStyle='#7fffff'; ctx.fillRect(b.x-2, b.y, 4, b.h); ctx.fillStyle='#00ffff'; ctx.fillRect(b.x-1, b.y, 2, b.h); }
    ctx.shadowBlur=0;
    for(const e of enemies){
      ctx.save(); ctx.translate(e.x+e.w/2, e.y+e.h/2); ctx.rotate(e.rot);
      if(e.type==='asteroid'){
        ctx.shadowBlur=18; ctx.shadowColor='#ff00ff'; ctx.fillStyle='rgba(255,0,255,0.12)'; ctx.strokeStyle='#ff00ff'; ctx.lineWidth=2;
        ctx.beginPath();
        for(let i=0;i<e.poly.length;i++){ const a=i/e.poly.length*Math.PI*2; const r=e.w/2*e.poly[i]; ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }else{
        ctx.shadowBlur=20; ctx.shadowColor='#00ffff'; ctx.fillStyle='#00e5ff';
        ctx.beginPath(); ctx.moveTo(0,-e.h*0.55); ctx.lineTo(-e.w*0.5, e.h*0.45); ctx.lineTo(-e.w*0.22, e.h*0.2); ctx.lineTo(e.w*0.22, e.h*0.2); ctx.lineTo(e.w*0.5, e.h*0.45); ctx.closePath(); ctx.fill();
        ctx.shadowColor='#ff00ff'; ctx.fillStyle='#ff55ff'; ctx.beginPath(); ctx.arc(0,0,e.w*0.18,0,Math.PI*2); ctx.fill();
      }
      ctx.restore();
    }
    for(const p of particles){ ctx.globalAlpha=Math.max(0,p.life/p.max); ctx.shadowBlur=10; ctx.shadowColor=p.c; ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,p.sz,0,Math.PI*2); ctx.fill(); }
    ctx.globalAlpha=1;
    if(player){
      ctx.save(); ctx.translate(player.x+player.w/2, player.y+player.h/2);
      if(player.shield>0){ ctx.globalAlpha=0.45+0.25*Math.sin(Date.now()*0.01); ctx.shadowBlur=28; ctx.shadowColor='#00ffff'; ctx.strokeStyle='#7fffff'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,2,player.w*0.85,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=1; }
      const blink = player.inv>0 ? 0.5+0.5*Math.sin(Date.now()*0.02) : 1; ctx.globalAlpha=blink;
      ctx.shadowBlur=22; ctx.shadowColor='#ff00ff'; ctx.fillStyle='#ff00ff'; ctx.strokeStyle='#ffffff'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(0,-player.h*0.52); ctx.lineTo(-player.w*0.48, player.h*0.48); ctx.lineTo(-player.w*0.20, player.h*0.28); ctx.lineTo(player.w*0.20, player.h*0.28); ctx.lineTo(player.w*0.48, player.h*0.48); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.shadowBlur=16; ctx.shadowColor='#00ffff'; ctx.fillStyle='#00ffff'; ctx.beginPath(); ctx.arc(0,-player.h*0.05,player.w*0.18,0,Math.PI*2); ctx.fill();
      ctx.shadowBlur=18; ctx.shadowColor='#00ffff'; ctx.fillStyle='rgba(0,255,255,0.8)'; ctx.fillRect(-player.w*0.18, player.h*0.3, player.w*0.14, rand(6,12)); ctx.fillRect(player.w*0.04, player.h*0.3, player.w*0.14, rand(6,12));
      ctx.restore();
    }
    ctx.restore();
  }

  function loop(t){
    requestAnimationFrame(loop);
    const dt = (t - lastTime)/1000 || 0.016; lastTime = t;
    update(dt);
    render();
  }
  requestAnimationFrame(loop);
  updateHUD();
  highStart.textContent = highScore;
  document.addEventListener('touchmove', e=>{ if(e.target===canvas) e.preventDefault(); }, {passive:false});
})();
</script>
</body>
</html>`;
