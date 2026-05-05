export const GAME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>Neon Arcade Blaster</title>
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
<style>
:root{--cyan:#00ffff;--magenta:#ff00ff;--gold:#ffdd33;--bg:#020208;--sat:env(safe-area-inset-top,0px);--sab:env(safe-area-inset-bottom,0px);--sal:env(safe-area-inset-left,0px);--sar:env(safe-area-inset-right,0px);}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
html,body{margin:0;padding:0;width:100%;height:100%;height:100dvh;overflow:hidden;background:var(--bg);touch-action:none;user-select:none;}
#game{display:block;width:100vw;height:100vh;height:100dvh;position:absolute;top:0;left:0;}
.ship-card canvas{width:44px!important;height:44px!important;display:block;}
body{font-family:'Press Start 2P',monospace;color:#fff;}
#soloHUD{position:absolute;top:0;left:0;right:0;padding-top:var(--sat);padding-left:var(--sal);padding-right:var(--sar);pointer-events:none;z-index:5;}
#hud{padding:12px 14px;display:flex;justify-content:space-between;align-items:flex-start;font-size:11px;text-shadow:0 0 6px var(--cyan);}
#score{color:#fff;font-size:13px;}
#lives{color:var(--magenta);text-shadow:0 0 8px var(--magenta);font-size:14px;letter-spacing:3px;}
#topCenter{position:absolute;left:50%;top:calc(10px + var(--sat));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;}
#level{font-size:10px;color:var(--cyan);}
#autoBar{position:absolute;top:calc(10px + var(--sat));left:50%;transform:translateX(-50%);display:none;align-items:center;gap:5px;font-size:9px;background:rgba(0,0,0,.55);padding:5px 10px;border:1px solid rgba(0,255,255,.35);border-radius:6px;color:#8ff;text-shadow:0 0 4px var(--cyan);z-index:7;pointer-events:auto;}
#autoBar input{width:14px;height:14px;accent-color:var(--magenta);margin:0;cursor:pointer;}
#powerBar{position:absolute;bottom:calc(16px + var(--sab));left:50%;transform:translateX(-50%);width:min(260px,68vw);height:14px;border:2px solid var(--cyan);background:rgba(0,0,0,.6);display:none;z-index:6;overflow:hidden;pointer-events:none;}
#powerFill{height:100%;width:0%;transition:width .1s linear;}
#powerText{position:absolute;top:-18px;width:100%;text-align:center;font-size:8px;color:var(--cyan);}
#battleHUD{position:absolute;top:0;left:0;right:0;bottom:0;padding:var(--sat) var(--sar) var(--sab) var(--sal);pointer-events:none;z-index:5;display:none;}
.bp{position:absolute;background:rgba(0,0,0,.6);border-radius:10px;padding:8px 12px;font-size:10px;line-height:1.8;backdrop-filter:blur(6px);}
.bp1{top:calc(12px + var(--sat));left:calc(12px + var(--sal));border:1px solid rgba(0,255,255,.4);color:var(--cyan);text-shadow:0 0 6px var(--cyan);}
.bp2{top:calc(12px + var(--sat));right:calc(12px + var(--sar));border:1px solid rgba(255,0,255,.4);color:var(--magenta);text-shadow:0 0 6px var(--magenta);}
#arenaLevel{position:absolute;top:calc(12px + var(--sat));left:50%;transform:translateX(-50%);font-size:9px;color:rgba(255,255,255,.75);text-shadow:0 0 6px #fff;}
#pauseBtn{position:absolute;top:calc(54px + var(--sat));right:calc(12px + var(--sar));width:40px;height:40px;border:2px solid var(--cyan);background:rgba(0,0,0,.55);color:var(--cyan);display:flex;align-items:center;justify-content:center;border-radius:8px;cursor:pointer;z-index:6;font-size:16px;box-shadow:0 0 12px rgba(0,255,255,.5);pointer-events:auto;touch-action:manipulation;}
#musicBtn{position:absolute;top:calc(54px + var(--sat));right:calc(60px + var(--sar));width:40px;height:40px;border:2px solid var(--magenta);background:rgba(0,0,0,.55);color:var(--magenta);display:flex;align-items:center;justify-content:center;border-radius:8px;cursor:pointer;z-index:6;font-size:18px;box-shadow:0 0 12px rgba(255,0,255,.5);pointer-events:auto;touch-action:manipulation;user-select:none;}
#musicBtn.off{opacity:.45;border-color:#555;color:#888;box-shadow:none;}
.ship-card{padding:8px 6px!important;gap:3px!important;}
.ship-card .sn{font-size:8px!important;}
.ship-card .ss{font-size:6px!important;}
.ship-card .sc{font-size:8px!important;margin:2px 0!important;}
.ship-card .sb{padding:5px 8px!important;font-size:7px!important;}
.overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(15,0,40,.92),rgba(0,0,0,.96));z-index:10;text-align:center;padding:calc(20px + var(--sat)) calc(20px + var(--sar)) calc(20px + var(--sab)) calc(20px + var(--sal));backdrop-filter:blur(6px);overflow-y:auto;-webkit-overflow-scrolling:touch;}
.hidden{display:none!important;}
.neon-title{font-size:clamp(26px,9vw,70px);line-height:1.05;margin:0 0 12px;color:#fff;text-shadow:0 0 8px #0ff,0 0 18px #0ff,0 0 36px var(--magenta),0 0 70px var(--magenta);animation:pulse 2s ease-in-out infinite alternate;}
@keyframes pulse{from{transform:scale(1)}to{transform:scale(1.03);filter:brightness(1.2)}}
.high{color:var(--cyan);margin:4px 0 8px;font-size:10px;text-shadow:0 0 8px var(--cyan);}
.mode-sel{display:flex;flex-direction:column;align-items:center;gap:10px;margin-top:16px;}
.nbtn{background:transparent;border:3px solid var(--cyan);color:#fff;padding:12px 22px;font-family:'Press Start 2P',monospace;font-size:11px;cursor:pointer;box-shadow:0 0 16px var(--cyan),inset 0 0 16px rgba(0,255,255,.12);text-shadow:0 0 8px var(--cyan);pointer-events:auto;touch-action:manipulation;}
.nbtn-m{border-color:var(--magenta);box-shadow:0 0 16px var(--magenta),inset 0 0 16px rgba(255,0,255,.12);text-shadow:0 0 8px var(--magenta);}
.nbtn-g{border-color:var(--gold);box-shadow:0 0 16px var(--gold),inset 0 0 16px rgba(255,221,51,.12);text-shadow:0 0 8px var(--gold);}
.bhint{margin-top:10px;font-size:7px;color:rgba(170,238,238,.7);line-height:2;}
.bhint p{margin:2px 0;}
.winner-text{font-size:clamp(16px,5vw,26px);margin:8px 0;text-shadow:0 0 20px currentColor;animation:pulse .8s ease-in-out infinite alternate;}
#paused h1{font-size:clamp(24px,7vw,56px);text-shadow:0 0 12px var(--magenta),0 0 30px var(--magenta);}
#paused p{color:var(--cyan);font-size:9px;margin-top:10px;}
#gameover h1{text-shadow:0 0 12px #f00,0 0 28px var(--magenta);font-size:clamp(22px,7vw,52px);}
.auto-lbl{margin-top:12px;font-size:9px;color:#8ff;display:flex;align-items:center;gap:6px;cursor:pointer;pointer-events:auto;}
.cred{color:var(--gold);text-shadow:0 0 8px var(--gold);}
.ships-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:14px 0;width:min(640px,92vw);}
.ship-card{background:rgba(0,0,0,.55);border:2px solid rgba(0,255,255,.3);border-radius:10px;padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:9px;}
.ship-card.selected{border-color:#00ff88;background:rgba(0,255,136,.08);box-shadow:0 0 16px rgba(0,255,136,.4);}
.ship-card .sn{color:var(--cyan);text-shadow:0 0 6px var(--cyan);font-size:9px;text-align:center;}
.ship-card .ss{font-size:7px;color:#aef;opacity:.85;text-align:center;line-height:1.6;}
.ship-card .sc{font-size:9px;}
.ship-card .sb{background:transparent;border:2px solid var(--cyan);color:#fff;padding:6px 10px;font-family:'Press Start 2P',monospace;font-size:8px;cursor:pointer;border-radius:6px;pointer-events:auto;}
.ship-card .sb:disabled{opacity:.45;cursor:not-allowed;}
.ship-card .sb.eq{border-color:#00ff88;color:#00ff88;text-shadow:0 0 4px #00ff88;}
.ship-card .sb.no{border-color:#ff5555;color:#ff5555;}
.online-box{background:rgba(0,0,0,.55);border:2px solid rgba(0,255,136,.5);border-radius:10px;padding:14px;margin:12px 0;width:min(360px,92vw);font-size:9px;line-height:1.8;color:#aef;}
.online-box input{width:100%;padding:10px;background:rgba(0,0,0,.6);border:2px solid #00ff88;color:#00ff88;font-family:'Press Start 2P',monospace;font-size:14px;text-align:center;letter-spacing:6px;border-radius:6px;text-transform:uppercase;margin-top:8px;}
.online-row{display:flex;gap:8px;margin-top:10px;}
.online-row .nbtn{flex:1;padding:10px 8px;font-size:9px;}
.code-display{font-size:24px;color:#00ff88;text-shadow:0 0 12px #00ff88;letter-spacing:8px;text-align:center;padding:10px;}
.nbtn-o{border-color:#00ff88;box-shadow:0 0 16px #00ff88,inset 0 0 16px rgba(0,255,136,.12);text-shadow:0 0 8px #00ff88;color:#00ff88;}
.joystick{position:absolute;bottom:calc(28px + var(--sab));width:128px;height:128px;border-radius:50%;border:3px solid currentColor;background:rgba(0,0,0,.22);pointer-events:none;z-index:7;opacity:.55;display:flex;align-items:center;justify-content:center;}
.joystick.hidden{display:none!important;}
.joy-p1{left:calc(18px + var(--sal));color:var(--cyan);box-shadow:0 0 18px var(--cyan),inset 0 0 18px rgba(0,255,255,.18);}
.joy-p2{right:calc(18px + var(--sar));color:var(--magenta);box-shadow:0 0 18px var(--magenta),inset 0 0 18px rgba(255,0,255,.18);}
.joy-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle,currentColor 0%,rgba(0,0,0,.4) 70%,transparent 100%);transform:translate(-50%,-50%);opacity:.85;will-change:transform;}
</style>
</head>
<body>
<canvas id="game"></canvas>
<div id="soloHUD">
  <div id="hud">
    <div id="score">000000</div>
    <div id="topCenter">
      <div id="level">LVL 1</div>
    </div>
    <div id="lives">&#9829;&#9829;&#9829;&#9829;&#9829;<span style="opacity:.22"></span></div>
  </div>
</div>
<div id="battleHUD">
  <div class="bp bp1"><div class="bp-role" id="bp1Role">P1 &#9664; DRAG BOTTOM</div><div id="p1Score">000000</div><div id="p1Lives">&#9829;&#9829;&#9829;&#9829;&#9829;</div></div>
  <div class="bp bp2"><div class="bp-role" id="bp2Role">DRAG TOP &#9654; P2</div><div id="p2Score">000000</div><div id="p2Lives">&#9829;&#9829;&#9829;&#9829;&#9829;</div></div>
  <div id="arenaLevel">LVL 1</div>
</div>
<div id="joyP1" class="joystick joy-p1 hidden"><div class="joy-knob"></div></div>
<div id="joyP2" class="joystick joy-p2 hidden"><div class="joy-knob"></div></div>
<div id="autoBar"><input type="checkbox" id="autofire"><label for="autofire">AUTO-FIRE</label></div>
<div id="powerBar"><div id="powerFill"></div><div id="powerText"></div></div>
<div id="pauseBtn">&#9208;</div>
<div id="musicBtn">&#9834;</div>
<div id="start" class="overlay">
  <h1 class="neon-title">NEON<br>ARCADE<br>BLASTER</h1>
  <div class="high">HIGH <span id="hiStart">0</span> &nbsp;|&nbsp; <span class="cred">CREDITS <span id="crStart">0</span></span></div>
  <div class="mode-sel">
    <button id="soloBtn" class="nbtn">&#9654; SOLO MISSION</button>
    <button id="battleBtn" class="nbtn nbtn-m">&#9876; 2P BATTLE ARENA</button>
    <button id="onlineBtn" class="nbtn nbtn-o">&#127760; ONLINE BATTLE</button>
    <button id="hangarBtn" class="nbtn nbtn-g">&#128760; SHIP HANGAR</button>
    <button id="storeBtn" class="nbtn" style="border-color:#ffdd33;box-shadow:0 0 16px #ffdd33,inset 0 0 16px rgba(255,221,51,.12);text-shadow:0 0 8px #ffdd33;color:#ffdd33;">&#128176; BUY CREDITS</button>
    <button id="settingsBtn" class="nbtn" style="border-color:#bbbbff;box-shadow:0 0 16px #bbbbff,inset 0 0 16px rgba(187,187,255,.12);text-shadow:0 0 8px #bbbbff;color:#ddddff;">&#9881; SETTINGS</button>
  </div>
  <div class="bhint">
    <p>SOLO: DRAG TO MOVE &middot; TAP TO FIRE</p>
    <p>BATTLE: LEFT JOYSTICK = P1 &middot; RIGHT JOYSTICK = P2</p>
    <p>EARN 1 CREDIT PER 10 PTS - UNLOCK SHIPS!</p>
  </div>
  <label class="auto-lbl"><input type="checkbox" id="autoStart"> Auto-Fire (Solo)</label>
</div>
<div id="shipSelect" class="overlay hidden">
  <h1 class="neon-title" style="font-size:clamp(20px,7vw,46px)">SHIP HANGAR</h1>
  <div class="high"><span class="cred">CREDITS: <span id="crHangar">0</span></span> &nbsp;|&nbsp; <span style="color:#8ff;">OWNED <span id="ownedCount">1</span></span></div>
  <div id="shipsGrid" class="ships-grid"></div>
  <div id="hangarPager" style="display:flex;gap:8px;align-items:center;justify-content:center;margin-top:10px;font-size:9px;color:#8ff;">
    <button id="pgPrev" class="nbtn" style="font-size:9px;padding:8px 12px;min-height:36px;">&#9664; PREV</button>
    <span id="pgLabel" style="min-width:90px;text-align:center;">PAGE 1 &middot; &#8734;</span>
    <button id="pgNext" class="nbtn" style="font-size:9px;padding:8px 12px;min-height:36px;">NEXT &#9654;</button>
    <button id="pgMine" class="nbtn nbtn-g" style="font-size:8px;padding:8px 10px;min-height:36px;">MY TIER</button>
  </div>
  <button id="hangarBackBtn" class="nbtn" style="margin-top:14px">&#9664; BACK</button>
</div>
<div id="onlineOv" class="overlay hidden">
  <h1 class="neon-title" style="font-size:clamp(22px,7vw,42px);color:#00ff88;text-shadow:0 0 8px #00ff88,0 0 22px #00ff88;">ONLINE<br>BATTLE</h1>
  <div id="onlineRoomBox" class="online-box hidden">
    <div>YOUR ROOM CODE:</div>
    <div id="onlineRoomCode" class="code-display">----</div>
    <div style="font-size:8px;color:#8ff;text-align:center;">SHARE THIS CODE WITH A FRIEND</div>
  </div>
  <div id="onlineMain">
    <button id="quickPlayBtn" class="nbtn nbtn-o" style="font-size:13px;padding:14px 22px;">&#9889; QUICK PLAY</button>
    <div style="margin:6px 0 12px;color:#8ff;font-size:8px;">Auto-match with anyone else looking</div>
    <button id="cancelQueueBtn" class="nbtn hidden" style="font-size:9px;padding:8px 14px;">&#10006; CANCEL SEARCH</button>
    <div style="margin:14px auto 8px;width:min(340px,90vw);border-top:1px solid rgba(255,255,255,.15);padding-top:10px;color:#888;font-size:8px;text-align:center;">- OR PRIVATE GAME -</div>
    <button id="onlineHostBtn" class="nbtn" style="font-size:9px;padding:8px 12px;">&#127968; HOST PRIVATE ROOM</button>
    <div class="online-box">
      <div>JOIN BY CODE:</div>
      <input id="onlineCodeInput" maxlength="4" placeholder="CODE" autocapitalize="characters" autocomplete="off" autocorrect="off" />
      <div class="online-row"><button id="onlineJoinBtn" class="nbtn nbtn-o">JOIN</button></div>
    </div>
  </div>
  <div id="onlineStatus" style="font-size:9px;color:#8ff;margin:10px 0;min-height:14px;"></div>
  <button id="onlineBackBtn" class="nbtn" style="margin-top:8px">&#9664; BACK</button>
</div>
<div id="store" class="overlay hidden">
  <h1 class="neon-title" style="font-size:clamp(20px,7vw,46px);color:#ffdd33;text-shadow:0 0 10px #ffdd33,0 0 24px #ffdd33;">CREDIT<br>STORE</h1>
  <div class="high"><span class="cred">CREDITS: <span id="crStore">0</span></span></div>
  <div id="storeMsg" style="min-height:16px;font-size:10px;color:#00ff88;text-align:center;margin:8px 0;text-shadow:0 0 6px #00ff88;"></div>
  <div style="display:flex;flex-direction:column;gap:10px;margin-top:10px;width:min(360px,92vw);">
    <button class="storeIap nbtn" data-sku="credits_100" data-credits="100" data-price="$0.99" style="font-size:11px;padding:14px;min-height:54px;">
      &#128176; 100 CREDITS &nbsp;&middot;&nbsp; $0.99
    </button>
    <button class="storeIap nbtn nbtn-m" data-sku="credits_600" data-credits="600" data-price="$4.99" style="font-size:11px;padding:14px;min-height:54px;">
      &#128176;&#128176; 600 CREDITS &nbsp;&middot;&nbsp; $4.99 &nbsp;<span style="font-size:8px;color:#ffdd33;">BEST VALUE</span>
    </button>
    <button id="removeAdsBtn" class="nbtn" data-sku="remove_ads" data-price="$2.99" style="border-color:#ff66cc;color:#ff66cc;text-shadow:0 0 8px #ff66cc;box-shadow:0 0 14px rgba(255,102,204,.5),inset 0 0 14px rgba(255,102,204,.12);font-size:10px;padding:12px;min-height:50px;">
      &#9988; REMOVE ADS &nbsp;&middot;&nbsp; $2.99
    </button>
  </div>
  <div style="font-size:8px;color:#668;margin-top:14px;text-align:center;width:min(340px,90vw);line-height:1.4;">
    One-time purchases billed to your Apple ID. Credits are consumable in-game and have no real-world value. Remove Ads is a one-time purchase restorable via the Settings menu.
  </div>
  <button id="storeBackBtn" class="nbtn" style="margin-top:14px;min-height:44px;">&#9664; BACK</button>
</div>
<div id="settings" class="overlay hidden">
  <h1 class="neon-title" style="font-size:clamp(20px,7vw,46px)">SETTINGS</h1>
  <div style="display:flex;flex-direction:column;gap:14px;margin-top:18px;width:min(340px,90vw);">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><span style="color:#aef;font-size:10px;">&#9834; MUSIC</span><button id="setMusicBtn" class="nbtn" style="font-size:9px;padding:8px 14px;min-width:72px;">ON</button></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><span style="color:#aef;font-size:10px;">&#128266; SOUND FX</span><button id="setSoundBtn" class="nbtn" style="font-size:9px;padding:8px 14px;min-width:72px;">ON</button></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><span style="color:#aef;font-size:10px;">&#128244; VIBRATION</span><button id="setVibrateBtn" class="nbtn" style="font-size:9px;padding:8px 14px;min-width:72px;">ON</button></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><span style="color:#aef;font-size:10px;">&#128299; AUTO-FIRE</span><button id="setAutoBtn" class="nbtn" style="font-size:9px;padding:8px 14px;min-width:72px;">OFF</button></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><span style="color:#aef;font-size:10px;">&#128274; PARENTAL LOCK</span><button id="setLockBtn" class="nbtn" style="font-size:9px;padding:8px 14px;min-width:72px;">OFF</button></div>
    <button id="setChangePinBtn" class="nbtn hidden" style="font-size:9px;padding:8px 14px;min-height:38px;">&#128273; CHANGE PIN</button>
    <div style="font-size:7px;color:#889;text-align:center;line-height:1.6;margin-top:-6px;">Locks Buy Credits &amp; Watch Ad with a 4-digit PIN.</div>
    <button id="restorePurchasesBtn" class="nbtn" style="margin-top:4px;font-size:9px;padding:10px 14px;min-height:44px;">&#8635; RESTORE PURCHASES</button>
    <button id="resetProgressBtn" class="nbtn" style="margin-top:4px;border-color:#ff5555;color:#ff5555;box-shadow:0 0 14px rgba(255,85,85,.5),inset 0 0 14px rgba(255,85,85,.12);text-shadow:0 0 6px #ff5555;font-size:9px;min-height:44px;">&#9888; RESET PROGRESS</button>
    <div id="resetMsg" style="min-height:14px;font-size:9px;color:#ffdd33;text-align:center;"></div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:6px;">
      <button id="privacyBtn" class="nbtn" style="flex:1;font-size:8px;padding:10px 6px;min-height:44px;">PRIVACY</button>
      <button id="termsBtn" class="nbtn" style="flex:1;font-size:8px;padding:10px 6px;min-height:44px;">TERMS</button>
    </div>
    <div style="text-align:center;font-size:8px;color:#668;margin-top:6px;">VERSION <span id="appVer">1.0.0</span></div>
  </div>
  <button id="settingsBackBtn" class="nbtn" style="margin-top:16px;min-height:44px;">&#9664; BACK</button>
</div>
<div id="pinModal" class="overlay hidden" style="z-index:9999;background:rgba(0,0,8,.92);">
  <h1 class="neon-title" id="pinTitle" style="font-size:clamp(18px,5vw,32px)">ENTER PIN</h1>
  <p id="pinSub" style="color:#aef;font-size:10px;margin:8px 12px;text-align:center;max-width:300px;"></p>
  <input id="pinInput" type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off"
    style="margin-top:14px;font-size:30px;text-align:center;letter-spacing:14px;width:180px;padding:10px;background:rgba(0,255,255,.06);border:2px solid #00ffff;color:#0ff;border-radius:8px;outline:none;font-family:'Press Start 2P',monospace;" />
  <div id="pinMsg" style="min-height:14px;font-size:9px;color:#ff5555;margin-top:10px;text-align:center;"></div>
  <div style="display:flex;gap:14px;margin-top:14px;">
    <button id="pinCancelBtn" class="nbtn" style="min-height:44px;padding:10px 18px;border-color:#ff5555;color:#ff5555;text-shadow:0 0 6px #ff5555;box-shadow:0 0 14px rgba(255,85,85,.5),inset 0 0 14px rgba(255,85,85,.12);">CANCEL</button>
    <button id="pinOkBtn" class="nbtn" style="min-height:44px;padding:10px 18px;">OK</button>
  </div>
</div>
<div id="paused" class="overlay hidden"><h1>PAUSED</h1><p>Tap background to Resume</p><button id="pausedMenuBtn" class="nbtn nbtn-m" style="margin-top:18px">MAIN MENU</button></div>
<div id="gameover" class="overlay hidden">
  <h1>GAME OVER</h1>
  <div id="winnerText" class="winner-text"></div>
  <p style="font-size:12px;margin:8px 0">SCORE <span id="finalScore">0</span></p>
  <p style="color:#ffdd33;font-size:10px">+ <span id="crEarned">0</span> CREDITS EARNED</p>
  <div class="high">BEST <span id="finalHigh">0</span></div>
  <button id="continueBtn" class="nbtn hidden" style="margin-top:14px;border-color:#00ff88;color:#00ff88;text-shadow:0 0 8px #00ff88;box-shadow:0 0 16px rgba(0,255,136,.5),inset 0 0 16px rgba(0,255,136,.12);">&#9654; WATCH AD &middot; CONTINUE</button>
  <button id="restartBtn" class="nbtn" style="margin-top:8px">RESTART</button>
  <button id="menuBtn" class="nbtn nbtn-m" style="margin-top:8px">MAIN MENU</button>
</div>
<script>
window.addEventListener('error',function(ev){
  try{
    var d=document.getElementById('__jserr');
    if(!d){ d=document.createElement('div'); d.id='__jserr';
      d.style.cssText='position:fixed;left:0;right:0;top:0;z-index:99999;background:#900;color:#fff;font:11px/1.3 monospace;padding:10px;white-space:pre-wrap;max-height:60vh;overflow:auto;';
      (document.body||document.documentElement).appendChild(d);
    }
    var msg=(ev&&ev.error&&(ev.error.stack||ev.error.message))||(ev&&ev.message)||String(ev);
    d.textContent='JS ERROR @ '+(ev.filename||'?')+':'+(ev.lineno||'?')+'\\n'+msg;
  }catch(e){}
});
(function(){try{
  var WS_URL='__WS_URL__';
  var API_URL='__API_URL__';
  var SHIPS=[
    {id:'viper',name:'VIPER X-1',cost:0,speed:480,cdMul:1.00,shape:'arrow',color:'#00ffff'},
    {id:'spark',name:'SPARK',cost:80,speed:495,cdMul:0.96,shape:'dart',color:'#7fffd4'},
    {id:'glider',name:'GLIDER',cost:160,speed:505,cdMul:0.93,shape:'wing',color:'#88ff88'},
    {id:'falcon',name:'FALCON Z',cost:250,speed:540,cdMul:0.80,shape:'rocket',color:'#ff66cc'},
    {id:'shard',name:'SHARD',cost:340,speed:520,cdMul:0.85,shape:'diamond',color:'#bb88ff'},
    {id:'pulse',name:'PULSE',cost:480,speed:530,cdMul:0.82,shape:'star',color:'#ffaa00'},
    {id:'raven',name:'RAVEN',cost:600,speed:545,cdMul:0.78,shape:'ghost',color:'#9966ff'},
    {id:'phoenix',name:'PHOENIX',cost:700,speed:500,cdMul:0.90,shape:'phoenix',color:'#ff8800'},
    {id:'comet',name:'COMET',cost:850,speed:560,cdMul:0.76,shape:'fish',color:'#33ddff'},
    {id:'orion',name:'ORION',cost:1000,speed:555,cdMul:0.72,shape:'cross',color:'#ff3377'},
    {id:'wraith',name:'WRAITH',cost:1200,speed:570,cdMul:0.70,shape:'alien',color:'#7733ff'},
    {id:'nova',name:'NOVA STAR',cost:1500,speed:560,cdMul:0.65,shape:'ufo',color:'#ffdd33'},
    {id:'lynx',name:'LYNX',cost:1800,speed:580,cdMul:0.66,shape:'cat',color:'#ffaa55'},
    {id:'siren',name:'SIREN',cost:2200,speed:575,cdMul:0.64,shape:'jellyfish',color:'#ff66ff'},
    {id:'aether',name:'AETHER',cost:2700,speed:585,cdMul:0.62,shape:'hex',color:'#66ffcc'},
    {id:'striker',name:'STRIKER',cost:3300,speed:600,cdMul:0.60,shape:'skull',color:'#ff5555'},
    {id:'eclipse',name:'ECLIPSE',cost:4000,speed:595,cdMul:0.58,shape:'ring',color:'#aa55ff'},
    {id:'jaguar',name:'JAGUAR',cost:4800,speed:615,cdMul:0.56,shape:'owl',color:'#ffcc00'},
    {id:'oracle',name:'ORACLE',cost:5700,speed:610,cdMul:0.55,shape:'heart',color:'#88ddff'},
    {id:'tempest',name:'TEMPEST',cost:6700,speed:625,cdMul:0.53,shape:'crab',color:'#33ff99'},
    {id:'helix',name:'HELIX',cost:7800,speed:620,cdMul:0.52,shape:'mushroom',color:'#cc44ff'},
    {id:'razor',name:'RAZOR',cost:9000,speed:640,cdMul:0.50,shape:'blade',color:'#ff2222'},
    {id:'echo',name:'ECHO',cost:10500,speed:635,cdMul:0.48,shape:'dart',color:'#22ffee'},
    {id:'banshee',name:'BANSHEE',cost:12000,speed:645,cdMul:0.47,shape:'phoenix',color:'#ff44aa'},
    {id:'specter',name:'SPECTER',cost:13500,speed:650,cdMul:0.45,shape:'ghost',color:'#5577ff'},
    {id:'titan',name:'TITAN',cost:15000,speed:630,cdMul:0.44,shape:'robot',color:'#ff7700'},
    {id:'mirage',name:'MIRAGE',cost:16500,speed:660,cdMul:0.43,shape:'alien',color:'#bbff44'},
    {id:'vector',name:'VECTOR',cost:18000,speed:665,cdMul:0.42,shape:'arrow',color:'#44eeff'},
    {id:'cyclone',name:'CYCLONE',cost:19500,speed:670,cdMul:0.41,shape:'ring',color:'#ffcc55'},
    {id:'omen',name:'OMEN',cost:21000,speed:675,cdMul:0.40,shape:'cross',color:'#9933ff'},
    {id:'lotus',name:'LOTUS',cost:22500,speed:670,cdMul:0.39,shape:'heart',color:'#ff99cc'},
    {id:'reaper',name:'REAPER',cost:24000,speed:680,cdMul:0.38,shape:'skull',color:'#cc0044'},
    {id:'kraken',name:'KRAKEN',cost:26000,speed:685,cdMul:0.37,shape:'crab',color:'#0088ff'},
    {id:'volt',name:'VOLT',cost:28000,speed:690,cdMul:0.36,shape:'wing',color:'#ffff33'},
    {id:'pyre',name:'PYRE',cost:30000,speed:680,cdMul:0.35,shape:'rocket',color:'#ff5500'},
    {id:'aurora',name:'AURORA',cost:32500,speed:695,cdMul:0.34,shape:'jellyfish',color:'#66ffaa'},
    {id:'nemesis',name:'NEMESIS',cost:35000,speed:700,cdMul:0.33,shape:'dog',color:'#ff0066'},
    {id:'sigma',name:'SIGMA',cost:38000,speed:710,cdMul:0.32,shape:'ufo',color:'#33ffff'},
    {id:'oblivion',name:'OBLIVION',cost:41000,speed:715,cdMul:0.31,shape:'ghost',color:'#aa00ff'},
    {id:'galaxy',name:'GALAXY',cost:44000,speed:720,cdMul:0.30,shape:'diamond',color:'#ffaaff'},
    {id:'inferno',name:'INFERNO',cost:47000,speed:725,cdMul:0.29,shape:'rocket',color:'#ff3300'},
    {id:'singularity',name:'SINGULARITY',cost:50000,speed:730,cdMul:0.28,shape:'star',color:'#ffffff'},
    {id:'monarch',name:'MONARCH',cost:55000,speed:735,cdMul:0.27,shape:'owl',color:'#ffd700'},
    {id:'leviathan',name:'LEVIATHAN',cost:60000,speed:740,cdMul:0.26,shape:'fish',color:'#1e90ff'},
    {id:'apex',name:'APEX',cost:68000,speed:750,cdMul:0.25,shape:'dart',color:'#ff88ff'},
    {id:'obelisk',name:'OBELISK',cost:75000,speed:745,cdMul:0.24,shape:'robot',color:'#88ffcc'},
    {id:'starlord',name:'STARLORD',cost:84000,speed:760,cdMul:0.23,shape:'person',color:'#ff5599'},
    {id:'celestial',name:'CELESTIAL',cost:92000,speed:765,cdMul:0.22,shape:'alien',color:'#ccaaff'},
    {id:'voidking',name:'VOID KING',cost:99000,speed:770,cdMul:0.21,shape:'skull',color:'#9d00ff'},
    {id:'omega',name:'OMEGA-X',cost:120000,speed:780,cdMul:0.20,shape:'blade',color:'#ff00ff'}
  ];
  // Procedural ship generator extends the named SHIPS list to infinity. The pool
  // intentionally mixes geometric ships with creatures, people, ghosts, UFOs,
  // rockets etc. so the hangar feels eclectic instead of repeating one silhouette.
  var SHIP_SHAPES_GEN=['arrow','dart','wing','diamond','phoenix','cross','hex','ring','blade','star','heart','cat','dog','person','ufo','rocket','ghost','alien','fish','crab','robot','skull','owl','jellyfish','mushroom'];
  var SHIP_PAL_GEN=['#00ffff','#ff66cc','#ffaa00','#9966ff','#ffdd33','#ff5555','#33ff99','#cc44ff','#22ffee','#88ddff','#ff44aa','#5577ff','#ff7700','#bbff44','#44eeff','#ffcc55','#9933ff','#ff99cc','#7fffd4','#ff8800','#33ddff','#bb88ff','#7733ff','#ffaa55','#ff66ff','#66ffcc','#aa55ff','#ffcc00','#ff2222','#aa00ff','#ffaaff','#ff3300','#ffffff','#ffd700','#1e90ff','#ff88ff','#88ffcc','#ff5599','#ccaaff','#9d00ff','#ff00ff'];
  var SHIP_PRE=['NOVA','RIFT','VEIL','CORE','PYRO','ION','HALO','CRUX','VEX','HEX','LUX','OMNI','ARC','XEN','VORT','APEX','LATH','MORN','VULC','ASTR','ZEN','TYR','LUMEN','GRAV','XAR','QUASR','REIGN','GAUSS','HYDRA','GLYPH','RUNE','PRIME','ULTRA','HYPER','VANTA','SAGA','ZENITH','ORB','CHRON','TANGO','PROXY','MERC','SOL','ASTRA','VEGA','PROCYON','ALTAIR','RIGEL','SIRIUS','POLARIS','BETA','GAMMA','DELTA','THETA','KAPPA','OMICRON','SIGMA-X','TAU','PHI','PSI','OMEGA-Z'];
  function _shHash(n,m){ var x=(n|0)*2654435761; x=(x^(x>>>13))*1664525+1013904223; return Math.abs(x|0)%m; }
  function buildShip(i){
    if(i<SHIPS.length) return SHIPS[i];
    var t=i-SHIPS.length+1;
    var cost=120000+Math.floor(t*15000+t*t*1500);
    // Speed cap raised so high tiers can exceed 900 and unlock special hyper visuals.
    var speed=Math.min(2000,790+Math.floor(t*8));
    var cdMul=Math.max(0.08,0.20-t*0.003);
    return {id:'s_'+i,name:SHIP_PRE[_shHash(i+1,SHIP_PRE.length)]+'-'+(_shHash(i*7+3,9000)+1000),cost:cost,speed:speed,cdMul:+cdMul.toFixed(3),shape:SHIP_SHAPES_GEN[_shHash(i+5,SHIP_SHAPES_GEN.length)],color:SHIP_PAL_GEN[_shHash(i*3+11,SHIP_PAL_GEN.length)]};
  }
  function shipIndexOfId(id){
    if(typeof id==='string'&&/^s_\d+$/.test(id)){ var n=parseInt(id.slice(2),10); if(n>=0&&n<1000000) return n; }
    for(var i=0;i<SHIPS.length;i++) if(SHIPS[i].id===id) return i;
    return -1;
  }
  function getShip(id){ var i=shipIndexOfId(id); return i>=0?buildShip(i):SHIPS[0]; }
  function drawShipShape(c,w,h,color,shape){
    c.fillStyle=color;c.strokeStyle='#fff';c.lineWidth=2;
    function fs(){c.fill();c.stroke();}
    function poly(pts){c.beginPath();for(var i=0;i<pts.length;i+=2){if(i===0)c.moveTo(pts[0],pts[1]);else c.lineTo(pts[i],pts[i+1]);}c.closePath();fs();}
    function circ(x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.closePath();fs();}
    function dot(x,y,r,col){c.save();c.fillStyle=col||'#000';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();c.restore();}
    if(shape==='wing'){poly([0,-h*.5,-w*.55,h*.42,-w*.3,h*.5,-w*.1,h*.28,w*.1,h*.28,w*.3,h*.5,w*.55,h*.42]);return;}
    if(shape==='phoenix'){poly([0,-h*.55,-w*.3,-h*.05,-w*.5,h*.5,-w*.15,h*.32,0,h*.5,w*.15,h*.32,w*.5,h*.5,w*.3,-h*.05]);return;}
    if(shape==='diamond'){poly([0,-h*.55,-w*.45,0,-w*.18,h*.4,0,h*.5,w*.18,h*.4,w*.45,0]);return;}
    if(shape==='dart'){poly([0,-h*.58,-w*.22,h*.5,0,h*.28,w*.22,h*.5]);return;}
    if(shape==='cross'){poly([-w*.5,-h*.5,0,-h*.18,w*.5,-h*.5,w*.18,0,w*.5,h*.5,0,h*.18,-w*.5,h*.5,-w*.18,0]);return;}
    if(shape==='hex'){poly([0,-h*.5,w*.43,-h*.25,w*.43,h*.25,0,h*.5,-w*.43,h*.25,-w*.43,-h*.25]);return;}
    if(shape==='ring'){poly([0,-h*.5,w*.4,-h*.3,w*.5,h*.1,w*.25,h*.5,-w*.25,h*.5,-w*.5,h*.1,-w*.4,-h*.3]);return;}
    if(shape==='blade'){poly([0,-h*.6,-w*.18,-h*.1,-w*.4,h*.5,-w*.05,h*.3,w*.05,h*.3,w*.4,h*.5,w*.18,-h*.1]);return;}
    if(shape==='star'){
      var pts=[];
      for(var si=0;si<10;si++){var sang=-Math.PI/2+si*Math.PI/5;var sr=(si%2===0)?h*.5:h*.22;pts.push(Math.cos(sang)*sr*(w/h),Math.sin(sang)*sr);}
      poly(pts);return;
    }
    if(shape==='heart'){
      c.beginPath();c.moveTo(0,h*.5);
      c.bezierCurveTo(w*.6,h*.05,w*.5,-h*.5,0,-h*.15);
      c.bezierCurveTo(-w*.5,-h*.5,-w*.6,h*.05,0,h*.5);
      c.closePath();fs();return;
    }
    if(shape==='cat'){
      poly([-w*.45,-h*.05,-w*.3,-h*.5,-w*.1,-h*.18]);
      poly([w*.45,-h*.05,w*.3,-h*.5,w*.1,-h*.18]);
      circ(0,h*.08,Math.min(w,h)*.4);
      dot(-w*.15,h*.0,w*.05);dot(w*.15,h*.0,w*.05);
      poly([0,h*.12,-w*.05,h*.18,w*.05,h*.18]);return;
    }
    if(shape==='dog'){
      poly([-w*.45,h*.1,-w*.45,h*.3,w*.3,h*.3,w*.3,h*.1]);
      poly([w*.2,-h*.05,w*.55,-h*.05,w*.55,h*.18,w*.2,h*.18]);
      poly([w*.55,h*.05,w*.65,h*.05,w*.65,h*.18,w*.55,h*.18]);
      poly([w*.25,-h*.05,w*.35,-h*.3,w*.45,-h*.05]);
      poly([-w*.42,h*.3,-w*.32,h*.3,-w*.32,h*.5,-w*.42,h*.5]);
      poly([w*.18,h*.3,w*.28,h*.3,w*.28,h*.5,w*.18,h*.5]);
      poly([-w*.45,h*.05,-w*.6,-h*.15,-w*.5,-h*.05]);
      dot(w*.45,h*.05,w*.03);return;
    }
    if(shape==='person'){
      circ(0,-h*.3,h*.18);
      poly([-w*.18,-h*.12,w*.18,-h*.12,w*.18,h*.18,-w*.18,h*.18]);
      poly([-w*.18,-h*.1,-w*.4,h*.05,-w*.32,h*.12,-w*.18,h*.0]);
      poly([w*.18,-h*.1,w*.4,h*.05,w*.32,h*.12,w*.18,h*.0]);
      poly([-w*.16,h*.18,-w*.04,h*.18,-w*.04,h*.5,-w*.16,h*.5]);
      poly([w*.04,h*.18,w*.16,h*.18,w*.16,h*.5,w*.04,h*.5]);return;
    }
    if(shape==='ufo'){
      c.beginPath();c.ellipse(0,h*.1,w*.55,h*.18,0,0,Math.PI*2);c.closePath();fs();
      c.beginPath();c.ellipse(0,-h*.05,w*.28,h*.22,0,Math.PI,0);c.closePath();fs();
      dot(-w*.3,h*.12,w*.04,'#fff');dot(0,h*.18,w*.04,'#fff');dot(w*.3,h*.12,w*.04,'#fff');return;
    }
    if(shape==='rocket'){
      poly([0,-h*.55,-w*.18,-h*.15,w*.18,-h*.15]);
      poly([-w*.18,-h*.15,w*.18,-h*.15,w*.18,h*.3,-w*.18,h*.3]);
      poly([-w*.18,h*.15,-w*.42,h*.45,-w*.18,h*.4]);
      poly([w*.18,h*.15,w*.42,h*.45,w*.18,h*.4]);
      dot(0,-h*.02,w*.08,'#fff');return;
    }
    if(shape==='ghost'){
      c.beginPath();c.moveTo(-w*.45,h*.4);c.lineTo(-w*.45,-h*.1);
      c.bezierCurveTo(-w*.45,-h*.6,w*.45,-h*.6,w*.45,-h*.1);
      c.lineTo(w*.45,h*.4);c.lineTo(w*.3,h*.28);c.lineTo(w*.15,h*.45);c.lineTo(0,h*.28);c.lineTo(-w*.15,h*.45);c.lineTo(-w*.3,h*.28);
      c.closePath();fs();
      dot(-w*.15,-h*.15,w*.07);dot(w*.15,-h*.15,w*.07);return;
    }
    if(shape==='alien'){
      c.beginPath();c.ellipse(0,-h*.1,w*.4,h*.4,0,0,Math.PI*2);c.closePath();fs();
      poly([-w*.18,h*.25,w*.18,h*.25,w*.1,h*.5,-w*.1,h*.5]);
      c.save();c.fillStyle='#000';
      c.beginPath();c.ellipse(-w*.15,-h*.12,w*.1,h*.06,Math.PI*0.15,0,Math.PI*2);c.fill();
      c.beginPath();c.ellipse(w*.15,-h*.12,w*.1,h*.06,-Math.PI*0.15,0,Math.PI*2);c.fill();
      c.restore();return;
    }
    if(shape==='fish'){
      c.beginPath();c.ellipse(-w*.05,0,w*.4,h*.28,0,0,Math.PI*2);c.closePath();fs();
      poly([w*.3,0,w*.55,-h*.3,w*.55,h*.3]);
      poly([-w*.05,-h*.25,w*.1,-h*.4,w*.15,-h*.22]);
      dot(-w*.25,-h*.05,w*.04);return;
    }
    if(shape==='crab'){
      c.beginPath();c.ellipse(0,h*.05,w*.4,h*.25,0,0,Math.PI*2);c.closePath();fs();
      poly([-w*.4,h*.0,-w*.55,-h*.2,-w*.4,-h*.3,-w*.32,-h*.15,-w*.42,-h*.1]);
      poly([w*.4,h*.0,w*.55,-h*.2,w*.4,-h*.3,w*.32,-h*.15,w*.42,-h*.1]);
      c.beginPath();c.moveTo(-w*.1,-h*.15);c.lineTo(-w*.12,-h*.35);c.stroke();
      c.beginPath();c.moveTo(w*.1,-h*.15);c.lineTo(w*.12,-h*.35);c.stroke();
      dot(-w*.12,-h*.38,w*.05);dot(w*.12,-h*.38,w*.05);
      c.beginPath();c.moveTo(-w*.3,h*.2);c.lineTo(-w*.45,h*.45);c.stroke();
      c.beginPath();c.moveTo(-w*.15,h*.25);c.lineTo(-w*.25,h*.5);c.stroke();
      c.beginPath();c.moveTo(w*.3,h*.2);c.lineTo(w*.45,h*.45);c.stroke();
      c.beginPath();c.moveTo(w*.15,h*.25);c.lineTo(w*.25,h*.5);c.stroke();return;
    }
    if(shape==='robot'){
      c.beginPath();c.moveTo(0,-h*.4);c.lineTo(0,-h*.55);c.stroke();
      dot(0,-h*.58,w*.05,color);
      poly([-w*.3,-h*.4,w*.3,-h*.4,w*.3,-h*.1,-w*.3,-h*.1]);
      dot(-w*.15,-h*.25,w*.06,'#fff');dot(w*.15,-h*.25,w*.06,'#fff');
      poly([-w*.4,-h*.05,w*.4,-h*.05,w*.4,h*.35,-w*.4,h*.35]);
      poly([-w*.25,h*.35,-w*.1,h*.35,-w*.1,h*.5,-w*.25,h*.5]);
      poly([w*.1,h*.35,w*.25,h*.35,w*.25,h*.5,w*.1,h*.5]);return;
    }
    if(shape==='skull'){
      c.beginPath();c.arc(0,-h*.05,Math.min(w,h)*.42,Math.PI,0,false);c.lineTo(w*.3,h*.2);c.lineTo(-w*.3,h*.2);c.closePath();fs();
      poly([-w*.25,h*.2,w*.25,h*.2,w*.15,h*.42,-w*.15,h*.42]);
      dot(-w*.15,-h*.1,w*.09);dot(w*.15,-h*.1,w*.09);
      poly([0,h*.0,-w*.05,h*.12,w*.05,h*.12]);return;
    }
    if(shape==='owl'){
      c.beginPath();c.ellipse(0,h*.05,w*.42,h*.45,0,0,Math.PI*2);c.closePath();fs();
      poly([-w*.4,-h*.3,-w*.25,-h*.5,-w*.18,-h*.3]);
      poly([w*.4,-h*.3,w*.25,-h*.5,w*.18,-h*.3]);
      dot(-w*.18,-h*.1,w*.13,'#fff');dot(w*.18,-h*.1,w*.13,'#fff');
      dot(-w*.18,-h*.1,w*.06);dot(w*.18,-h*.1,w*.06);
      poly([0,h*.0,-w*.07,h*.12,w*.07,h*.12]);return;
    }
    if(shape==='jellyfish'){
      c.beginPath();c.arc(0,-h*.05,w*.42,Math.PI,0,false);c.lineTo(w*.42,h*.05);c.lineTo(-w*.42,h*.05);c.closePath();fs();
      var ts=[-w*.3,-w*.15,0,w*.15,w*.3];
      for(var ti=0;ti<ts.length;ti++){var tx=ts[ti];c.beginPath();c.moveTo(tx,h*.05);c.bezierCurveTo(tx-w*.05,h*.2,tx+w*.05,h*.35,tx,h*.5);c.stroke();}
      return;
    }
    if(shape==='mushroom'){
      c.beginPath();c.arc(0,h*.0,w*.45,Math.PI,0,false);c.lineTo(w*.45,h*.05);c.lineTo(-w*.45,h*.05);c.closePath();fs();
      poly([-w*.18,h*.05,w*.18,h*.05,w*.18,h*.45,-w*.18,h*.45]);
      dot(-w*.18,-h*.15,w*.06,'#fff');dot(w*.15,-h*.1,w*.06,'#fff');dot(0,-h*.25,w*.05,'#fff');return;
    }
    poly([0,-h*.52,-w*.48,h*.48,-w*.20,h*.28,w*.20,h*.28,w*.48,h*.48]);
  }

  var canvas=document.getElementById('game'), ctx=canvas.getContext('2d');
  var $=function(id){return document.getElementById(id);};
  var soloHUD=$('soloHUD'), battleHUD=$('battleHUD');
  var joyP1El=$('joyP1'), joyP2El=$('joyP2');
  var joyP1Knob=joyP1El?joyP1El.querySelector('.joy-knob'):null;
  var joyP2Knob=joyP2El?joyP2El.querySelector('.joy-knob'):null;
  var scoreEl=$('score'), livesEl=$('lives'), levelEl=$('level');
  var p1ScoreEl=$('p1Score'), p1LivesEl=$('p1Lives'), p2ScoreEl=$('p2Score'), p2LivesEl=$('p2Lives');
  var arenaLevelEl=$('arenaLevel'), powerBar=$('powerBar'), powerFill=$('powerFill'), powerText=$('powerText');
  var startOv=$('start'), pausedOv=$('paused'), gameoverOv=$('gameover'), shipSelOv=$('shipSelect');
  var hiStart=$('hiStart'), crStart=$('crStart'), crHangar=$('crHangar'), crEarned=$('crEarned');
  var finalScoreEl=$('finalScore'), finalHighEl=$('finalHigh'), winnerEl=$('winnerText');
  var shipsGridEl=$('shipsGrid');

  var W=0,H=0,dpr=1,lastTime=0,afId=0;
  var state='start', gameMode='solo';
  var onlineRole=null, ws=null, lastStateSent=0, lastInputSent=0;
  var netRemoteInput={x:.5,shoot:false}, netLocalInput={x:.5,shoot:false};
  var netSentCount=0, netRecvCount=0, lastRecvAt=0;
  var onlineOv=null, onlineRoomBox=null, onlineRoomCode=null, onlineStatus=null, onlineMain=null, onlineCodeInput=null;
  var highScore=parseInt(localStorage.getItem('neonArcadeHigh')||'0');
  var credits=parseInt(localStorage.getItem('neonCredits')||'0');
  var musicOn=localStorage.getItem('neonMusic')!=='off';
  var savedAuto=localStorage.getItem('neonAuto')==='on';
  var vibrateOn=localStorage.getItem('neonVibrate')!=='off';
  var soundOn=localStorage.getItem('neonSound')!=='off';
  var musicTimeoutId=null;
  var ownedShips=JSON.parse(localStorage.getItem('neonOwnedShips')||'["viper"]');
  var currentShipId=localStorage.getItem('neonCurrentShip')||'viper';
  if(ownedShips.indexOf(currentShipId)<0) currentShipId='viper';
  var level=1, kills=0;
  var p1=null, p2=null, bullets=[], enemies=[], particles=[], powerups=[], stars=[];
  var keys={}, autoFire=false, shake=0, enemyTimer=0, gridOffset=0;
  var touchP1={active:false,x:0,dx:0,dy:0,joy:false,id:-1}, touchP2={active:false,x:0,dx:0,dy:0,joy:false,id:-1};
  function showJoysticks(on){
    if(!joyP1El||!joyP2El) return;
    joyP1El.classList.toggle('hidden',!on);
    joyP2El.classList.toggle('hidden',!on);
    if(!on){ joyReset(touchP1,joyP1Knob); joyReset(touchP2,joyP2Knob); }
  }
  function joyUpdate(joyEl,knob,touch,cx,cy){
    if(!joyEl||!knob) return;
    var r=joyEl.getBoundingClientRect();
    var bx=r.left+r.width/2, by=r.top+r.height/2, R=r.width/2;
    var dx=cx-bx, dy=cy-by, d=Math.sqrt(dx*dx+dy*dy);
    if(d>R){ dx=dx/d*R; dy=dy/d*R; }
    touch.dx=dx/R; touch.dy=dy/R;
    knob.style.transform='translate(calc(-50% + '+(dx*0.7)+'px), calc(-50% + '+(dy*0.7)+'px))';
  }
  function joyReset(touch,knob){
    touch.active=false; touch.joy=false; touch.dx=0; touch.dy=0; touch.id=-1;
    if(knob) knob.style.transform='translate(-50%,-50%)';
  }
  var audioCtx=null;

  function saveProgress(){
    localStorage.setItem('neonCredits',String(credits));
    localStorage.setItem('neonOwnedShips',JSON.stringify(ownedShips));
    localStorage.setItem('neonCurrentShip',currentShipId);
  }
  function updateCreditsUI(){ crStart.textContent=String(credits); crHangar.textContent=String(credits); }

  var HANGAR_PAGE_SIZE=12, hangarPage=0;
  function renderShipsGrid(){
    shipsGridEl.innerHTML='';
    var start=hangarPage*HANGAR_PAGE_SIZE;
    for(var i=start;i<start+HANGAR_PAGE_SIZE;i++){
      (function(idx){
        var ship=buildShip(idx);
        var owned=ownedShips.indexOf(ship.id)>=0, selected=currentShipId===ship.id;
        var card=document.createElement('div');
        card.className='ship-card'+(selected?' selected':'');
        var hyper=ship.speed>900;
        var cv=document.createElement('canvas'); cv.width=64;cv.height=64;
        var cc=cv.getContext('2d'); cc.translate(32,34);
        if(hyper){
          // Halo aura ring + radial sparkle for hyper-tier ships.
          cc.save(); cc.shadowBlur=18; cc.shadowColor=ship.color; cc.strokeStyle=ship.color; cc.lineWidth=1.5; cc.globalAlpha=.55;
          cc.beginPath(); cc.arc(0,-2,26,0,Math.PI*2); cc.stroke();
          cc.globalAlpha=.25; cc.beginPath(); cc.arc(0,-2,30,0,Math.PI*2); cc.stroke();
          cc.globalAlpha=.9; cc.fillStyle='#fff';
          for(var k=0;k<6;k++){ var ang=k*Math.PI/3+(_shHash(idx*9+k,628)/100); cc.fillRect(Math.cos(ang)*22-1,Math.sin(ang)*22-1,2,2); }
          cc.restore();
        }
        cc.shadowBlur=hyper?16:10; cc.shadowColor=ship.color;
        drawShipShape(cc,hyper?42:34,hyper?50:40,ship.color,ship.shape);
        if(hyper){
          // Twin engine plumes.
          cc.shadowBlur=12; cc.shadowColor=ship.color; cc.fillStyle=ship.color+'cc';
          cc.fillRect(-12,18,5,10); cc.fillRect(7,18,5,10);
        }
        var name=document.createElement('div'); name.className='sn'; name.textContent=ship.name;
        var stats=document.createElement('div'); stats.className='ss';
        stats.innerHTML='SPD '+ship.speed+'<br>RATE '+Math.round(100/ship.cdMul)+'%';
        var cost=document.createElement('div'); cost.className='sc';
        cost.textContent=ship.cost===0?'FREE':(ship.cost>=1000?(Math.round(ship.cost/100)/10)+'K':ship.cost)+' CR';
        cost.style.color=owned?'#00ff88':credits>=ship.cost?'#ffdd33':'#ff5555';
        var btn=document.createElement('button'); btn.className='sb';
        if(selected){ btn.textContent='EQUIPPED'; btn.className='sb eq'; btn.disabled=true; }
        else if(owned){ btn.textContent='SELECT'; btn.onclick=function(){ currentShipId=ship.id; saveProgress(); renderShipsGrid(); }; }
        else if(credits>=ship.cost){ btn.textContent='BUY'; btn.onclick=function(){ if(credits>=ship.cost&&ownedShips.indexOf(ship.id)<0){ credits-=ship.cost; ownedShips.push(ship.id); currentShipId=ship.id; saveProgress(); updateCreditsUI(); renderShipsGrid(); playPower(); } }; }
        else { btn.textContent='\uD83D\uDD12 LOCKED'; btn.className='sb no'; btn.style.opacity='.85'; btn.onclick=function(){ shipSelOv.classList.add('hidden'); openStore(); }; }
        card.appendChild(cv); card.appendChild(name); card.appendChild(cost); card.appendChild(stats); card.appendChild(btn);
        shipsGridEl.appendChild(card);
      })(i);
    }
    var pgL=$('pgLabel'); if(pgL) pgL.innerHTML='PAGE '+(hangarPage+1)+' &middot; &#8734;';
    var pgP=$('pgPrev'); if(pgP){ pgP.disabled=hangarPage<=0; pgP.style.opacity=hangarPage<=0?'.4':''; }
    var oc=$('ownedCount'); if(oc) oc.textContent=String(ownedShips.length);
  }
  function jumpToMyTier(){
    // Find page that contains the current ship; fall back to highest owned ship index.
    var i=shipIndexOfId(currentShipId);
    if(i<0){ i=0; for(var k=0;k<ownedShips.length;k++){ var idx=shipIndexOfId(ownedShips[k]); if(idx>i) i=idx; } }
    hangarPage=Math.floor(i/HANGAR_PAGE_SIZE);
    renderShipsGrid();
  }
  function openHangar(){ startOv.classList.add('hidden'); shipSelOv.classList.remove('hidden'); updateCreditsUI(); jumpToMyTier(); }
  function closeHangar(){ shipSelOv.classList.add('hidden'); startOv.classList.remove('hidden'); updateCreditsUI(); }

  function resize(){
    W=window.innerWidth;H=window.innerHeight;dpr=Math.max(1,window.devicePixelRatio||1);
    canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.width=W+'px';canvas.style.height=H+'px';
    ctx.setTransform(1,0,0,1,0,0);ctx.scale(dpr,dpr);initStars();
    if(p1) p1.y=H-p1.h-30; if(p2) p2.y=H-p2.h-30;
  }
  window.addEventListener('resize',resize);

  function initStars(){
    stars=[];
    for(var i=0;i<200;i++) stars.push({x:rand(0,W),y:rand(0,H),s:rand(.5,2.5),v:rand(15,45),a:rand(.4,.9)});
  }
  function initAudio(){ if(audioCtx) return; try{ audioCtx=new(window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
  function beep(freq,freq2,dur,type,vol){
    if(!soundOn) return;
    if(!audioCtx) return;
    try{
      var o=audioCtx.createOscillator(),g=audioCtx.createGain();
      o.type=type||'square';o.frequency.setValueAtTime(freq,audioCtx.currentTime);
      if(freq2) o.frequency.exponentialRampToValueAtTime(freq2,audioCtx.currentTime+(dur||.08));
      g.gain.setValueAtTime(vol||.12,audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+(dur||.08));
      o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+(dur||.08)+.02);
    }catch(e){}
  }
  function vibrate(ms){
    if(!vibrateOn) return;
    try{ if(navigator.vibrate) navigator.vibrate(ms); }catch(e){}
    try{ if(window.ReactNativeWebView&&window.ReactNativeWebView.postMessage) window.ReactNativeWebView.postMessage(JSON.stringify({type:'vibrate',ms:ms})); }catch(e){}
  }
  function playNote(when,freq,dur,type,vol){
    if(!audioCtx) return;
    try{
      var o=audioCtx.createOscillator(),g=audioCtx.createGain();
      o.type=type;o.frequency.setValueAtTime(freq,when);
      g.gain.setValueAtTime(0,when);
      g.gain.linearRampToValueAtTime(vol,when+.005);
      g.gain.exponentialRampToValueAtTime(.0001,when+dur);
      o.connect(g).connect(audioCtx.destination);o.start(when);o.stop(when+dur+.05);
    }catch(e){}
  }
  var BASS=[55,55,73.42,65.41,49,49,73.42,82.41];
  var ARP=[220,277.18,329.63,440,329.63,277.18,220,329.63];
  function scheduleMusic(){
    if(!musicOn||!audioCtx){ musicTimeoutId=null; return; }
    var beat=.22, t=audioCtx.currentTime;
    for(var i=0;i<8;i++) playNote(t+i*beat,BASS[i%BASS.length],beat*.85,'sawtooth',.05);
    for(var i=0;i<16;i++) playNote(t+i*(beat/2),ARP[i%ARP.length],.10,'square',.025);
    musicTimeoutId=setTimeout(scheduleMusic,8*beat*1000-50);
  }
  function startMusic(){ if(!audioCtx||musicTimeoutId!==null) return; scheduleMusic(); }
  function stopMusic(){ if(musicTimeoutId!==null){ clearTimeout(musicTimeoutId); musicTimeoutId=null; } }
  function updateMusicBtn(){ var b=$('musicBtn'); if(b){ if(musicOn){ b.classList.remove('off'); b.innerHTML='&#9834;'; } else { b.classList.add('off'); b.innerHTML='&#9834;&#824;'; } } }
  function toggleMusic(){ initAudio(); musicOn=!musicOn; localStorage.setItem('neonMusic',musicOn?'on':'off'); if(musicOn) startMusic(); else stopMusic(); updateMusicBtn(); }
  function playLaser(){ beep(900,320,.07,'square',.13); }
  function playHit(){ beep(220,null,.04,'sawtooth',.06); }
  function playPower(){ beep(600,null,.07); setTimeout(function(){beep(800,null,.07);},70); setTimeout(function(){beep(1100,null,.09,'triangle');},140); }
  function playExplode(){
    if(!audioCtx) return;
    try{
      var len=audioCtx.sampleRate*.28,buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate),d=buf.getChannelData(0);
      for(var i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2);
      var src=audioCtx.createBufferSource();src.buffer=buf;
      var f=audioCtx.createBiquadFilter();f.type='lowpass';f.frequency.value=1200;
      var g=audioCtx.createGain();g.gain.setValueAtTime(.5,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.01,audioCtx.currentTime+.25);
      src.connect(f).connect(g).connect(audioCtx.destination);src.start();
    }catch(e){}
  }
  function playGameOver(){ [520,420,320,220].forEach(function(f,i){ setTimeout(function(){ beep(f,null,.18,'sawtooth',.14); },i*160); }); }
  function playWin(){ [400,500,650,850,1100].forEach(function(f,i){ setTimeout(function(){ beep(f,null,.12,'triangle',.14); },i*100); }); }

  function rand(a,b){ return a+Math.random()*(b-a); }
  function circleHit(x1,y1,r1,x2,y2,r2){ var dx=x1-x2,dy=y1-y2; return dx*dx+dy*dy<(r1+r2)*(r1+r2); }
  function explode(x,y,col,amt){
    amt=amt||18;
    for(var i=0;i<amt;i++){ var a=Math.random()*Math.PI*2,sp=rand(60,280); particles.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:rand(.4,.9),max:1,sz:rand(2,5),c:col}); }
  }
  function mkPlayer(cx,y,pw,ph,col,facing,shipId){
    var s=getShip(shipId);
    return {x:cx-pw/2,y:y,w:pw,h:ph,speed:s.speed,cdMul:s.cdMul,targetX:cx-pw/2,cd:0,rapid:0,triple:0,shield:0,inv:0,justShot:false,score:0,lives:5,color:col,facing:facing,shipShape:s.shape};
  }
  var MAX_LIVES=5;
  function heartStr(lives){
    var s=''; for(var i=0;i<Math.max(0,lives);i++) s+='&#9829;';
    s+='<span style="opacity:.22">'; for(var j=0;j<Math.max(0,MAX_LIVES-lives);j++) s+='&#9829;'; return s+'</span>';
  }
  var autoBarEl=$('autoBar');
  function showHUD(mode){ soloHUD.style.display=mode==='solo'?'':'none'; battleHUD.style.display=mode==='battle'?'':'none'; if(autoBarEl) autoBarEl.style.display='flex'; }
  function updateSoloHUD(){ scoreEl.textContent=String(p1.score).padStart(6,'0'); levelEl.textContent='LVL '+level; livesEl.innerHTML=heartStr(p1.lives); hiStart.textContent=String(highScore); }
  function updateBattleHUD(){ p1ScoreEl.textContent=String(p1.score).padStart(6,'0'); p1LivesEl.innerHTML=heartStr(p1.lives); p2ScoreEl.textContent=String(p2.score).padStart(6,'0'); p2LivesEl.innerHTML=heartStr(p2.lives); arenaLevelEl.textContent='LVL '+level; }

  function startSolo(){
    initAudio(); gameMode='solo';
    var ship=getShip(currentShipId);
    var pw=Math.max(36,Math.min(64,W*.08)), ph=pw*1.25;
    p1=mkPlayer(W/2,H-ph-30,pw,ph,ship.color,-1,currentShipId); p2=null;
    bullets=[];enemies=[];particles=[];powerups=[];
    level=1;kills=0;enemyTimer=0;shake=0;
    autoFire=savedAuto;
    _continueUsed=false;
    var aH=$('autofire'), aS=$('autoStart');
    if(aH) aH.checked=autoFire; if(aS) aS.checked=autoFire;
    showHUD('solo'); updateSoloHUD(); showJoysticks(false);
    state='playing'; startOv.classList.add('hidden'); gameoverOv.classList.add('hidden');
  }
  function startBattle(){
    initAudio(); gameMode='battle';
    var pw=Math.max(30,Math.min(54,W*.072)), ph=pw*1.25;
    p1=mkPlayer(W*.35,H-ph-30,pw,ph,'#00ffff',-1,currentShipId);
    p2=mkPlayer(W*.65,H-ph-30,pw,ph,'#ff00ff',-1,currentShipId);
    bullets=[];enemies=[];particles=[];powerups=[];
    level=1;kills=0;enemyTimer=0;shake=0;
    autoFire=savedAuto;
    _continueUsed=false;
    var aH2=$('autofire'), aS2=$('autoStart');
    if(aH2) aH2.checked=autoFire; if(aS2) aS2.checked=autoFire;
    var r1=$('bp1Role'), r2=$('bp2Role');
    if(r1) r1.textContent='P1 \u25C0 LEFT JOY';
    if(r2) r2.textContent='RIGHT JOY \u25B6 P2';
    showHUD('battle'); updateBattleHUD(); showJoysticks(!onlineRole);
    state='playing'; startOv.classList.add('hidden'); gameoverOv.classList.add('hidden');
  }
  function togglePause(){
    if(state==='playing'){ state='paused'; pausedOv.classList.remove('hidden'); }
    else if(state==='paused'){ state='playing'; pausedOv.classList.add('hidden'); }
  }
  function returnToMenu(){
    if((state==='playing'||state==='paused')&&p1){
      var totalScore=(p1?p1.score:0)+(gameMode==='battle'&&p2?p2.score:0);
      var earned=Math.floor(totalScore/10);
      if(earned>0) credits+=earned;
      if(gameMode==='solo'){ var s=p1.score; if(s>highScore){ highScore=s; localStorage.setItem('neonArcadeHigh',String(s)); } }
      saveProgress(); hiStart.textContent=String(highScore);
    }
    state='start'; gameoverOv.classList.add('hidden'); pausedOv.classList.add('hidden');
    startOv.classList.remove('hidden'); soloHUD.style.display=''; battleHUD.style.display='none'; if(autoBarEl) autoBarEl.style.display='none'; powerBar.style.display='none'; showJoysticks(false); updateCreditsUI();
    teardownWS();
  }
  function endGame(winner){
    if(state==='gameover') return;
    state='gameover';
    // Send gameover even when winner is empty so the peer can stop cleanly.
    if(onlineRole==='host' && ws && ws.readyState===1){ try{ ws.send(JSON.stringify({t:'evt',k:'gameover',w:winner||null})); }catch(e){} }
    var totalScore=(p1?p1.score:0)+(gameMode==='battle'&&p2?p2.score:0);
    var earned=Math.floor(totalScore/10);
    credits+=earned; saveProgress(); crEarned.textContent=String(earned);
    if(winner==='p1'){ winnerEl.textContent='★ P1 WINS! ★'; winnerEl.style.color='#00ffff'; playWin(); }
    else if(winner==='p2'){ winnerEl.textContent='★ P2 WINS! ★'; winnerEl.style.color='#ff00ff'; playWin(); }
    else if(winner==='draw'){ winnerEl.textContent='DRAW!'; winnerEl.style.color='#fff'; playGameOver(); }
    else{ winnerEl.textContent=''; playGameOver(); }
    if(gameMode==='solo'){
      var s=p1.score; if(s>highScore){ highScore=s; localStorage.setItem('neonArcadeHigh',String(s)); }
      finalScoreEl.textContent=String(s); finalHighEl.textContent=String(highScore); hiStart.textContent=String(highScore);
    } else { finalScoreEl.textContent='P1: '+p1.score+'  P2: '+p2.score; finalHighEl.textContent=''; }
    updateCreditsUI();
    // Continue is offered once per solo run; hidden in battle/online modes.
    var cBtn=$('continueBtn');
    if(cBtn){
      if(gameMode==='solo' && !_continueUsed && !onlineRole && !parentalLock){ cBtn.classList.remove('hidden'); cBtn.disabled=false; cBtn.style.opacity=''; cBtn.innerHTML='\u25B6 WATCH AD \u00B7 CONTINUE'; }
      else { cBtn.classList.add('hidden'); }
    }
    gameoverOv.classList.remove('hidden');
  }
  var _continueUsed=false;
  function doContinue(){ if(parentalLock){ showPinInfo('PARENTAL LOCK','Watch Ad is locked. Disable Parental Lock in Settings to use it.'); return; } _doContinueNow(); }
  function _doContinueNow(){
    if(_continueUsed || state!=='gameover' || !p1) return;
    var cBtn=$('continueBtn'); if(!cBtn) return;
    _continueUsed=true;
    cBtn.disabled=true; cBtn.style.opacity='.55'; cBtn.innerHTML='LOADING AD...';
    var done=false;
    var prev=window.__adResult;
    var restoreCb=function(){ window.__adResult=prev; };
    window.__adResult=function(r){
      if(done) return; done=true; restoreCb();
      if(r && r.ok){
        // Grant continue: keep score + level, restore 1 life, brief invuln + shield.
        p1.lives=1; p1.inv=3.0; p1.shield=4;
        // Clear hazards in lower half so player isn't insta-killed on resume.
        for(var i=enemies.length-1;i>=0;i--){ if(enemies[i].y>H*.35) enemies.splice(i,1); }
        bullets.length=0; particles.length=0;
        gameoverOv.classList.add('hidden');
        updateSoloHUD(); updateCreditsUI();
        state='playing';
      } else {
        // Failed/cancelled — let the player try again or restart.
        _continueUsed=false; cBtn.disabled=false; cBtn.style.opacity=''; cBtn.innerHTML='\u25B6 WATCH AD \u00B7 CONTINUE';
      }
    };
    if(!postNative({type:'watchAd', reward:0, mode:'continue'})){
      // Web/dev fallback: simulate ad watch.
      setTimeout(function(){ window.__adResult({ok:true}); }, 1200);
    }
  }

  function shootPlayer(p,owner){
    if(p.cd>0) return;
    playLaser(); vibrate(8); p.cd=(p.rapid>0?.10:.20)*(p.cdMul||1);
    var cx=p.x+p.w/2, vy=p.facing*950, fy=p.facing===-1?p.y:p.y+p.h;
    if(p.triple>0){
      bullets.push({x:cx-14,y:fy,vx:0,vy:vy,w:4,h:16,owner:owner});
      bullets.push({x:cx,y:fy,vx:0,vy:vy,w:4,h:18,owner:owner});
      bullets.push({x:cx+14,y:fy,vx:0,vy:vy,w:4,h:16,owner:owner});
    } else { bullets.push({x:cx,y:fy,vx:0,vy:vy,w:4,h:18,owner:owner}); }
  }

  function spawnSoloEnemy(){
    var isAlien=Math.random()<.55+Math.min(.25,level*.03), size=isAlien?rand(28,40):rand(32,52);
    var poly=isAlien?null:[]; if(!isAlien) for(var i=0;i<9;i++) poly.push(.75+Math.random()*.35);
    enemies.push({type:isAlien?'alien':'asteroid',x:rand(size,W-size)-size/2,y:-size-10,w:size,h:size,vx:0,vy:rand(70,130)+level*14,hp:isAlien?1:level>3?3:2,rot:0,rs:rand(-1.8,1.8),phase:Math.random()*6.28,wob:isAlien?38:12,pts:isAlien?20:12,poly:poly});
  }
  function spawnBattleEnemy(){
    var isAlien=Math.random()<.6+Math.min(.2,level*.025);
    var size=isAlien?rand(22,36):rand(28,46);
    var poly=isAlien?null:[]; if(!isAlien) for(var i=0;i<9;i++) poly.push(.75+Math.random()*.35);
    enemies.push({type:isAlien?'alien':'asteroid',x:rand(size,W-size)-size/2,y:-size-10,w:size,h:size,vx:0,vy:rand(80,140)+level*14,hp:isAlien?1:level>2?3:2,rot:0,rs:rand(-2,2),phase:Math.random()*6.28,wob:isAlien?rand(30,50):14,pts:isAlien?20:15,poly:poly});
  }
  // Boss color palette by tier (1..N) — colour shifts with difficulty.
  var BOSS_TIERS=[
    {main:'#ffdd33',accent:'#ff5500'}, // tier 1 gold
    {main:'#ff8800',accent:'#ffdd33'}, // tier 2 orange
    {main:'#ff3355',accent:'#ff8800'}, // tier 3 red
    {main:'#ff00ff',accent:'#aa00ff'}, // tier 4 magenta
    {main:'#00ffff',accent:'#0088ff'}, // tier 5 cyan
    {main:'#00ff88',accent:'#00ffff'}, // tier 6 emerald
    {main:'#ffffff',accent:'#ff00ff'}  // tier 7+ prismatic
  ];
  function bossColor(tier){ return BOSS_TIERS[Math.min(Math.max(tier-1,0),BOSS_TIERS.length-1)]; }
  function spawnBoss(){
    var tier=Math.floor(level/5);
    var size=Math.max(80,Math.min(260,W*.22+tier*18));
    var hp=level*10+tier*tier*25;
    var speed=60+level*8+tier*22;
    var fall=30+tier*14;
    var poly=[]; for(var i=0;i<12;i++) poly.push(.85+Math.random()*.25);
    var col=bossColor(tier);
    enemies.push({type:'boss',x:W/2-size/2,y:60,w:size,h:size,vx:Math.random()<.5?speed:-speed,vy:fall,hp:hp,rot:0,rs:.4+tier*.15,phase:0,wob:18+tier*4,pts:level*250+tier*500,poly:poly,col:col,tier:tier});
    shake=Math.max(shake,24); explode(W/2,80,col.main,60); playExplode();
  }
  function applyPowerup(p,type){ if(type==='rapid') p.rapid=8; else if(type==='triple') p.triple=8; else p.shield=8; }
  function movePlayer(p,left,right,touch,dt){
    if(touch.joy && touch.active){
      p.x+=touch.dx*p.speed*dt;
      p.x=Math.max(4,Math.min(W-p.w-4,p.x));
    } else if(touch.active){ p.targetX=Math.max(0,Math.min(W-p.w,touch.x-p.w/2)); p.x+=(p.targetX-p.x)*.32; }
    else { p.x+=((left?-1:0)+(right?1:0))*p.speed*dt; p.x=Math.max(4,Math.min(W-p.w-4,p.x)); }
    p.cd-=dt; p.rapid=Math.max(0,p.rapid-dt); p.triple=Math.max(0,p.triple-dt); p.shield=Math.max(0,p.shield-dt); p.inv=Math.max(0,p.inv-dt);
  }
  function hitPlayer(p,who,dmg){
    if(p.inv>0) return false;
    if(p.shield>0){ p.shield=0; shake=Math.max(shake,8); explode(p.x+p.w/2,p.y+p.h/2,p.color,10); vibrate(40); return false; }
    var d=dmg||1; p.lives=Math.max(0,p.lives-d); p.inv=2.0; shake=Math.max(shake,18+d*4); playExplode(); vibrate([60,30,80]); explode(p.x+p.w/2,p.y+p.h/2,who==='p1'?'#00ffff':'#ff00ff',28+d*8); return true;
  }
  function pickActive(p){
    if(!p) return null;
    if(p.shield>0) return {t:p.shield,m:8,txt:'SHIELD',c:'#00ffff'};
    if(p.triple>0) return {t:p.triple,m:8,txt:'TRIPLE',c:'#ff00ff'};
    if(p.rapid>0) return {t:p.rapid,m:8,txt:'RAPID',c:'#0088ff'};
    return null;
  }
  function updatePowerBarMulti(){
    var a1=pickActive(p1), a2=pickActive(p2);
    var active=null, label='';
    if(a1&&a2){ active=(a1.t/a1.m)>=(a2.t/a2.m)?a1:a2; label='P1: '+a1.txt+' | P2: '+a2.txt; }
    else if(a1){ active=a1; label='P1: '+a1.txt; }
    else if(a2){ active=a2; label='P2: '+a2.txt; }
    if(active){ powerBar.style.display='block'; powerFill.style.width=(active.t/active.m*100)+'%'; powerFill.style.background=active.c; powerText.textContent=label; }
    else powerBar.style.display='none';
  }
  function updatePowerBar(p){
    if(gameMode==='battle'||onlineRole){ updatePowerBarMulti(); return; }
    var active=null;
    if(p.shield>0) active={t:p.shield,m:8,txt:'SHIELD',c:'#00ffff'};
    else if(p.triple>0) active={t:p.triple,m:8,txt:'TRIPLE',c:'#ff00ff'};
    else if(p.rapid>0) active={t:p.rapid,m:8,txt:'RAPID',c:'#0088ff'};
    if(active){ powerBar.style.display='block'; powerFill.style.width=(active.t/active.m*100)+'%'; powerFill.style.background=active.c; powerText.textContent=active.txt; }
    else powerBar.style.display='none';
  }
  function update(dt){
    if(state!=='playing') return;
    dt=Math.min(dt,.033);
    if(onlineRole==='client'){ sendClientInput(); return; }
    if(gameMode==='solo') updateSolo(dt); else updateBattle(dt);
    if(onlineRole==='host') sendHostState();
    if(shake>0) shake*=.88;
  }
  function updateSolo(dt){
    if(!p1) return;
    gridOffset=(gridOffset+dt*45)%40;
    movePlayer(p1,keys['ArrowLeft']||keys['KeyA'],keys['ArrowRight']||keys['KeyD'],touchP1,dt);
    if((keys['Space']||autoFire||p1.justShot)&&p1.cd<=0){ shootPlayer(p1,'p1'); p1.justShot=false; }
    for(var i=bullets.length-1;i>=0;i--){ bullets[i].y+=bullets[i].vy*dt; if(bullets[i].y<-20||bullets[i].y>H+20) bullets.splice(i,1); }
    enemyTimer-=dt;
    if(enemyTimer<=0){ enemyTimer=Math.max(.22,1.5-level*.13); var n=level<2?1:Math.random()<.35?2:1; for(var k=0;k<n;k++) spawnSoloEnemy(); }
    for(var i=enemies.length-1;i>=0;i--){
      var e=enemies[i];
      if(e.type==='boss'){
        // Boss falls straight down with a gentle sideways sway — no player tracking.
        e.y+=e.vy*dt;
        e.x+=Math.sin(Date.now()*.001+e.phase)*e.wob*dt;
        if(e.x<10) e.x=10; if(e.x+e.w>W-10) e.x=W-e.w-10;
        e.rot+=e.rs*dt;
      } else {
        e.y+=e.vy*dt; e.x+=Math.sin(e.y*.008+e.phase)*e.wob*dt; e.rot+=e.rs*dt;
      }
      if(e.y>H+80){ enemies.splice(i,1); continue; }
      if(circleHit(e.x+e.w/2,e.y+e.h/2,e.w*.45,p1.x+p1.w/2,p1.y+p1.h/2,p1.w*.4)){
        hitPlayer(p1,'p1',e.type==='boss'?2:1); if(e.type!=='boss') enemies.splice(i,1); updateSoloHUD(); if(p1.lives<=0){ endGame(); return; } continue;
      }
      var dead=false;
      for(var j=bullets.length-1;j>=0;j--){
        var b=bullets[j];
        if(Math.abs(b.x-(e.x+e.w/2))<e.w*.48&&Math.abs(b.y-(e.y+e.h/2))<e.h*.55){
          bullets.splice(j,1); e.hp--; playHit(); explode(b.x,b.y,'#00ffff',6);
          if(e.hp<=0){ p1.score+=e.pts; kills++; explode(e.x+e.w/2,e.y+e.h/2,e.type==='alien'?'#00ffff':'#ff00ff',24); playExplode(); shake=Math.max(shake,6); if(Math.random()<.16) powerups.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:0,vy:90,w:28,h:28,type:['rapid','triple','shield'][Math.floor(Math.random()*3)],t:0}); enemies.splice(i,1); updateSoloHUD(); dead=true; } break;
        }
      }
      if(dead) continue;
    }
    for(var i=powerups.length-1;i>=0;i--){
      var pu=powerups[i]; pu.y+=pu.vy*dt; pu.t+=dt;
      if(pu.y>H+40){ powerups.splice(i,1); continue; }
      if(circleHit(pu.x,pu.y,18,p1.x+p1.w/2,p1.y+p1.h/2,p1.w*.5)){ playPower(); applyPowerup(p1,pu.type); explode(pu.x,pu.y,pu.type==='rapid'?'#0088ff':pu.type==='triple'?'#ff00ff':'#00ffff',16); powerups.splice(i,1); }
    }
    for(var i=particles.length-1;i>=0;i--){ var p=particles[i]; p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=80*dt; if(p.life<=0) particles.splice(i,1); }
    if(particles.length>400) particles.splice(0,particles.length-400);
    if(kills>=16+level*4){ level++;kills=0;updateSoloHUD();explode(W/2,H*.3,'#fff',30); if(level%5===0) spawnBoss(); }
    updatePowerBar(p1);
  }
  function updateBattle(dt){
    if(!p1||!p2) return;
    gridOffset=(gridOffset+dt*20)%40;
    updatePowerBar(p1);
    var p1Alive=p1.lives>0, p2Alive=p2.lives>0;
    if(p1Alive){ movePlayer(p1,keys['KeyA'],keys['KeyD'],touchP1,dt); if(touchP1.active&&touchP1.joy) p1.justShot=true; }
    if(onlineRole==='host'){
      if(p2Alive){
        var fauxTouch={active:true,x:netRemoteInput.x*W};
        movePlayer(p2,false,false,fauxTouch,dt);
        if((netRemoteInput.shoot||true)&&p2.cd<=0){ shootPlayer(p2,'p2'); }
      }
    } else {
      if(p2Alive){
        movePlayer(p2,keys['ArrowLeft'],keys['ArrowRight'],touchP2,dt);
        if(touchP2.active&&touchP2.joy) p2.justShot=true;
        if((keys['Enter']||keys['ShiftRight']||keys['ShiftLeft']||autoFire||p2.justShot)&&p2.cd<=0){ shootPlayer(p2,'p2'); p2.justShot=false; }
      }
    }
    var autoOnline=!!onlineRole;
    if(p1Alive&&(keys['Space']||autoFire||autoOnline||p1.justShot)&&p1.cd<=0){ shootPlayer(p1,'p1'); p1.justShot=false; }
    for(var i=bullets.length-1;i>=0;i--){ var b=bullets[i]; b.x+=b.vx*dt;b.y+=b.vy*dt; if(b.x<-20||b.x>W+20||b.y<-20||b.y>H+20) bullets.splice(i,1); }
    enemyTimer-=dt;
    if(enemyTimer<=0){ enemyTimer=Math.max(.28,1.4-level*.11); spawnBattleEnemy(); if(level>2&&Math.random()<.4) spawnBattleEnemy(); }
    for(var i=enemies.length-1;i>=0;i--){
      var e=enemies[i];
      if(e.type==='boss'){
        e.x+=e.vx*dt;
        if(e.x<=10){ e.x=10; e.vx=Math.abs(e.vx); }
        if(e.x+e.w>=W-10){ e.x=W-e.w-10; e.vx=-Math.abs(e.vx); }
        e.y+=e.vy*dt + Math.sin(Date.now()*.001+e.phase)*8*dt;
        e.rot+=e.rs*dt;
        if(e.y>H+80){ enemies.splice(i,1); continue; }
      } else {
        e.y+=e.vy*dt; e.x+=Math.sin(e.y*.008+e.phase)*e.wob*dt; e.rot+=e.rs*dt;
        if(e.y>H+80){ enemies.splice(i,1); continue; }
      }
      var dead=false;
      for(var j=bullets.length-1;j>=0;j--){
        var b=bullets[j];
        if(Math.abs(b.x-(e.x+e.w/2))<e.w*.5&&Math.abs(b.y-(e.y+e.h/2))<e.h*.5){
          bullets.splice(j,1); e.hp--; playHit(); explode(b.x,b.y,'#aaffff',6);
          if(e.hp<=0){
            (b.owner==='p1'?p1:p2).score+=e.pts; kills++;
            var ec=e.type==='alien'?'#00ffff':e.type==='boss'?'#ffdd33':'#ff00ff';
            explode(e.x+e.w/2,e.y+e.h/2,ec,e.type==='boss'?80:24);
            playExplode(); shake=Math.max(shake,e.type==='boss'?28:6);
            if(e.type==='boss'){
              for(var k=0;k<3;k++) powerups.push({x:e.x+e.w/2+(k-1)*40,y:e.y+e.h/2,vx:0,vy:90,w:28,h:28,type:['rapid','triple','shield'][k],t:0});
            } else if(Math.random()<.18){
              powerups.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:0,vy:90,w:28,h:28,type:['rapid','triple','shield'][Math.floor(Math.random()*3)],t:0});
            }
            enemies.splice(i,1); updateBattleHUD(); dead=true;
          } break;
        }
      }
      if(dead) continue;
      if(circleHit(e.x+e.w/2,e.y+e.h/2,e.w*.42,p1.x+p1.w/2,p1.y+p1.h/2,p1.w*.4)){ hitPlayer(p1,'p1',e.type==='boss'?2:1); if(e.type!=='boss') enemies.splice(i,1); updateBattleHUD();continue; }
      if(circleHit(e.x+e.w/2,e.y+e.h/2,e.w*.42,p2.x+p2.w/2,p2.y+p2.h/2,p2.w*.4)){ hitPlayer(p2,'p2',e.type==='boss'?2:1); if(e.type!=='boss') enemies.splice(i,1); updateBattleHUD();continue; }
    }
    for(var i=powerups.length-1;i>=0;i--){
      var pu=powerups[i]; pu.x+=pu.vx*dt;pu.y+=pu.vy*dt;pu.t+=dt;
      if(pu.y>H+40||pu.y<-40){ powerups.splice(i,1); continue; }
      if(circleHit(pu.x,pu.y,16,p1.x+p1.w/2,p1.y+p1.h/2,p1.w*.5)){ playPower();applyPowerup(p1,pu.type);explode(pu.x,pu.y,pu.type==='shield'?'#00ffff':pu.type==='triple'?'#ff00ff':'#0088ff',16);powerups.splice(i,1);continue; }
      if(circleHit(pu.x,pu.y,16,p2.x+p2.w/2,p2.y+p2.h/2,p2.w*.5)){ playPower();applyPowerup(p2,pu.type);explode(pu.x,pu.y,pu.type==='shield'?'#ff00ff':pu.type==='triple'?'#00ffff':'#0088ff',16);powerups.splice(i,1);continue; }
    }
    for(var i=particles.length-1;i>=0;i--){ var p=particles[i]; p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt; if(p.life<=0) particles.splice(i,1); }
    if(particles.length>500) particles.splice(0,particles.length-500);
    if(kills>=12+level*3){
      level++;kills=0;updateBattleHUD();explode(W/2,H/2,'#fff',40);
      if(level%5===0) spawnBoss();
    }
    var p1d=p1.lives<=0, p2d=p2.lives<=0;
    if(p1d&&p2d){
      var w=p1.score>p2.score?'p1':p2.score>p1.score?'p2':'draw';
      if(onlineRole==='host'&&ws&&ws.readyState===1){ try{ ws.send(JSON.stringify({t:'evt',k:'gameover',w:w})); }catch(e){} }
      endGame(w); return;
    }
  }

  // Scenery rotates every 10 levels — each scene has its own planets/moons in the background.
  var SCENES=[
    {name:'DEEP SPACE',     base:'#020208', g0:'#0b0024', g1:'#050510', g2:'#000000', star:'#bff', glow:'#0ff',
      planets:[{cx:.78,cy:.18,r:.18,c1:'#5a6cff',c2:'#1a1a4a',ring:false},{cx:.18,cy:.72,r:.07,c1:'#aab',c2:'#223',ring:false}]},
    {name:'NEBULA DRIFT',   base:'#100428', g0:'#3a0a55', g1:'#1a0535', g2:'#05000f', star:'#fcf', glow:'#f6f',
      planets:[{cx:.22,cy:.22,r:.22,c1:'#ff6cd6',c2:'#3a0a55',ring:true,ringC:'#ff8de5'}]},
    {name:'CRIMSON RIFT',   base:'#1a0508', g0:'#5a0a14', g1:'#22040a', g2:'#080000', star:'#ffd', glow:'#f55',
      planets:[{cx:.78,cy:.7,r:.16,c1:'#ff5533',c2:'#3a0808',ring:false},{cx:.15,cy:.15,r:.06,c1:'#ffaa66',c2:'#552200',ring:false}]},
    {name:'EMERALD VOID',   base:'#03140a', g0:'#0a4a2a', g1:'#031a10', g2:'#000800', star:'#dfd', glow:'#0f8',
      planets:[{cx:.5,cy:.18,r:.14,c1:'#33ff99',c2:'#082a18',ring:true,ringC:'#88ffcc'}]},
    {name:'GOLDEN EXPANSE', base:'#1a1003', g0:'#553a05', g1:'#1f1503', g2:'#0a0500', star:'#ffd', glow:'#fc3',
      planets:[{cx:.8,cy:.25,r:.2,c1:'#ffcc55',c2:'#553a05',ring:true,ringC:'#ffe28a'},{cx:.2,cy:.78,r:.05,c1:'#ffaa44',c2:'#3a2200',ring:false}]},
    {name:'ICE BELT',       base:'#020812', g0:'#08305a', g1:'#021022', g2:'#000508', star:'#dff', glow:'#8df',
      planets:[{cx:.25,cy:.2,r:.16,c1:'#aaddff',c2:'#0a2a55',ring:false},{cx:.78,cy:.65,r:.09,c1:'#ddf2ff',c2:'#1a3a66',ring:true,ringC:'#cce8ff'}]}
  ];
  function getSceneIdx(){ return Math.floor(Math.max(0,level-1)/10)%SCENES.length; }
  function getScene(){ return SCENES[getSceneIdx()]; }
  var _curSceneIdx=0, _prevSceneIdx=0, _sceneFade=1;
  function paintScene(sc){
    ctx.fillStyle=sc.base;ctx.fillRect(0,0,W,H);
    var g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,sc.g0);g.addColorStop(.5,sc.g1);g.addColorStop(1,sc.g2);
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    drawPlanets(sc);
  }
  function drawBg(dt){
    var idx=getSceneIdx();
    if(idx!==_curSceneIdx){ _prevSceneIdx=_curSceneIdx; _curSceneIdx=idx; _sceneFade=0; }
    if(_sceneFade<1) _sceneFade=Math.min(1,_sceneFade+(dt||0)*.5); // ~2s crossfade
    paintScene(SCENES[_curSceneIdx]);
    if(_sceneFade<1){
      ctx.save(); ctx.globalAlpha=1-_sceneFade; paintScene(SCENES[_prevSceneIdx]); ctx.restore();
    }
  }
  function drawPlanets(sc){
    if(!sc.planets) return;
    var minD=Math.min(W,H);
    for(var i=0;i<sc.planets.length;i++){
      var pl=sc.planets[i], cx=pl.cx*W, cy=pl.cy*H, r=pl.r*minD;
      ctx.save();
      if(pl.ring){
        ctx.strokeStyle=pl.ringC||pl.c1; ctx.globalAlpha=.55; ctx.lineWidth=Math.max(2,r*.06);
        ctx.shadowBlur=24; ctx.shadowColor=pl.ringC||pl.c1;
        ctx.beginPath(); ctx.ellipse(cx,cy,r*1.7,r*.4,.35,0,Math.PI*2); ctx.stroke();
        ctx.globalAlpha=1;
      }
      var grad=ctx.createRadialGradient(cx-r*.35,cy-r*.35,r*.1,cx,cy,r);
      grad.addColorStop(0,pl.c1); grad.addColorStop(.7,pl.c1); grad.addColorStop(1,pl.c2);
      ctx.shadowBlur=30; ctx.shadowColor=pl.c1;
      ctx.fillStyle=grad; ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
      // Day/night terminator shading
      ctx.globalAlpha=.45; ctx.fillStyle='rgba(0,0,0,.6)';
      ctx.beginPath(); ctx.arc(cx+r*.35,cy+r*.2,r*.95,0,Math.PI*2); ctx.fill();
      ctx.globalAlpha=1;
      if(pl.ring){
        // Front half of ring drawn over the planet for depth
        ctx.strokeStyle=pl.ringC||pl.c1; ctx.globalAlpha=.7; ctx.lineWidth=Math.max(2,r*.06);
        ctx.shadowBlur=18; ctx.shadowColor=pl.ringC||pl.c1;
        ctx.beginPath(); ctx.ellipse(cx,cy,r*1.7,r*.4,.35,Math.PI,Math.PI*2); ctx.stroke();
      }
      ctx.restore();
    }
  }
  function drawStars(dt){
    var sc=getScene();
    ctx.save();
    for(var i=0;i<stars.length;i++){
      var s=stars[i]; s.y+=s.v*dt; if(s.y>H){s.y=0;s.x=Math.random()*W;}
      ctx.globalAlpha=s.a;ctx.fillStyle=sc.star;ctx.shadowBlur=8;ctx.shadowColor=sc.glow;ctx.fillRect(s.x,s.y,s.s,s.s);
    }
    ctx.restore();
  }
  function drawSoloGrid(){
    var hz=H*.58;
    ctx.save();
    ctx.shadowBlur=0;ctx.strokeStyle='rgba(0,255,255,.18)';ctx.lineWidth=1;
    for(var x=-W;x<W*2;x+=70){ctx.beginPath();ctx.moveTo(x,hz);ctx.lineTo(W/2+(x-W/2)*.12,H);ctx.stroke();}
    ctx.strokeStyle='rgba(0,255,255,.22)';
    for(var y=0;y<26;y++){
      var yy=hz+y*28+gridOffset*(y*.06+.6); if(yy>H) continue;
      ctx.globalAlpha=(.25+(yy-hz)/(H-hz)*.5)*.9;ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(W,yy);ctx.stroke();
    }
    ctx.restore();
  }
  function drawBattleArena(){
    var mid=H/2;
    ctx.save();
    ctx.fillStyle='rgba(0,255,255,.022)';ctx.fillRect(0,mid,W,H-mid);
    ctx.fillStyle='rgba(255,0,255,.022)';ctx.fillRect(0,0,W,mid);
    ctx.strokeStyle='rgba(255,0,255,.1)';ctx.lineWidth=1;
    var gx=(gridOffset*1.5)%60;
    for(var x=-60+gx;x<W+60;x+=60){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    ctx.strokeStyle='rgba(0,255,255,.1)';
    for(var y=-40;y<H+40;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    ctx.restore();
  }
  function drawShip(p){
    ctx.save();ctx.translate(p.x+p.w/2,p.y+p.h/2);
    if(p.facing===1) ctx.scale(1,-1);
    if(p.shield>0){
      ctx.globalAlpha=.45+.25*Math.sin(Date.now()*.01);ctx.shadowBlur=28;ctx.shadowColor=p.color;ctx.strokeStyle=p.color+'aa';ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(0,2,p.w*.85,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
    }
    var blink=p.inv>0?.5+.5*Math.sin(Date.now()*.02):1; ctx.globalAlpha=blink;
    var hyper=p.speed>900;
    if(hyper){
      // Hyper-tier aura: pulsing halo + trailing afterimage behind ship.
      var pulse=.55+.25*Math.sin(Date.now()*.012);
      ctx.save(); ctx.globalAlpha=pulse*blink; ctx.shadowBlur=34; ctx.shadowColor=p.color;
      ctx.strokeStyle=p.color; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(0,2,p.w*.95,0,Math.PI*2); ctx.stroke();
      ctx.globalAlpha=pulse*.4*blink; ctx.beginPath(); ctx.arc(0,2,p.w*1.15,0,Math.PI*2); ctx.stroke();
      ctx.restore();
      // After-image trail.
      ctx.save(); ctx.globalAlpha=.25*blink; ctx.shadowBlur=20; ctx.shadowColor=p.color;
      for(var ti=1;ti<=3;ti++){ ctx.translate(0,(p.facing===1?-1:1)*4); drawShipShape(ctx,p.w*(1-ti*.06),p.h*(1-ti*.06),p.color,p.shipShape); ctx.globalAlpha*=.55; }
      ctx.restore();
    }
    ctx.shadowBlur=hyper?30:22;ctx.shadowColor=p.color;
    drawShipShape(ctx,p.w,p.h,p.color,p.shipShape);
    ctx.shadowBlur=14;ctx.shadowColor='#fff';ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-p.h*.06,p.w*.15,0,Math.PI*2);ctx.fill();
    var fl=rand(6,14);ctx.fillStyle=p.color+'cc';ctx.shadowBlur=18;ctx.shadowColor=p.color;ctx.fillRect(-p.w*.18,p.h*.3,p.w*.14,fl);ctx.fillRect(p.w*.04,p.h*.3,p.w*.14,fl);
    ctx.restore();
  }
  function drawEnemy(e){
    ctx.save();ctx.translate(e.x+e.w/2,e.y+e.h/2);ctx.rotate(e.rot);
    if(e.type==='boss'){
      var bc=e.col||{main:'#ffdd33',accent:'#ff5500'};
      ctx.shadowBlur=32;ctx.shadowColor=bc.main;ctx.fillStyle=bc.main+'2e';ctx.strokeStyle=bc.main;ctx.lineWidth=4;
      ctx.beginPath();for(var i=0;i<e.poly.length;i++){var a=(i/e.poly.length)*Math.PI*2,r=(e.w/2)*e.poly[i];ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.stroke();
      ctx.shadowBlur=18;ctx.shadowColor=bc.accent;ctx.fillStyle=bc.accent;ctx.beginPath();ctx.arc(0,0,e.w*.18,0,Math.PI*2);ctx.fill();
      ctx.restore();return;
    }
    if(e.type==='asteroid'){
      ctx.shadowBlur=18;ctx.shadowColor='#ff00ff';ctx.fillStyle='rgba(255,0,255,.12)';ctx.strokeStyle='#ff00ff';ctx.lineWidth=2;
      ctx.beginPath();for(var i=0;i<e.poly.length;i++){var a=(i/e.poly.length)*Math.PI*2,r=(e.w/2)*e.poly[i];ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.stroke();
    } else {
      ctx.shadowBlur=20;ctx.shadowColor='#00ffff';ctx.fillStyle='#00e5ff';
      ctx.beginPath();ctx.moveTo(0,-e.h*.55);ctx.lineTo(-e.w*.5,e.h*.45);ctx.lineTo(-e.w*.22,e.h*.2);ctx.lineTo(e.w*.22,e.h*.2);ctx.lineTo(e.w*.5,e.h*.45);ctx.closePath();ctx.fill();
      ctx.shadowColor='#ff00ff';ctx.fillStyle='#ff55ff';ctx.beginPath();ctx.arc(0,0,e.w*.18,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  function render(dt){
    drawBg(dt); drawStars(dt);
    if(gameMode==='solo') drawSoloGrid(); else drawBattleArena();
    if(state==='start') return;
    ctx.save();
    if(shake>0) ctx.translate((Math.random()-.5)*shake*1.6,(Math.random()-.5)*shake);
    for(var i=0;i<powerups.length;i++){
      var pu=powerups[i]; ctx.save();ctx.translate(pu.x,pu.y);ctx.rotate(pu.t*2);
      var col=pu.type==='rapid'?'#0088ff':pu.type==='triple'?'#ff00ff':'#00ffff';
      ctx.shadowBlur=20;ctx.shadowColor=col;ctx.strokeStyle=col;ctx.fillStyle=col+'30';ctx.lineWidth=2;
      ctx.fillRect(-14,-14,28,28);ctx.strokeRect(-14,-14,28,28);
      ctx.fillStyle='#fff';ctx.font='bold 14px "Press Start 2P"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(pu.type==='rapid'?'R':pu.type==='triple'?'3':'S',0,1);ctx.restore();
    }
    for(var i=0;i<bullets.length;i++){
      var b=bullets[i], col=b.owner==='p1'?'#00ffff':'#ff00ff';
      ctx.shadowBlur=16;ctx.shadowColor=col;ctx.fillStyle=col+'aa';ctx.fillRect(b.x-2,b.y,4,b.h);ctx.fillStyle=col;ctx.fillRect(b.x-1,b.y,2,b.h);
    }
    ctx.shadowBlur=0;
    for(var i=0;i<enemies.length;i++) drawEnemy(enemies[i]);
    for(var i=0;i<particles.length;i++){
      var p=particles[i]; ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.shadowBlur=10;ctx.shadowColor=p.c;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.sz,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
    if(p1) drawShip(p1);
    if(p2) drawShip(p2);
    ctx.restore();
  }

  function isTypingTarget(t){ if(!t) return false; var tg=t.tagName; return tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT'||t.isContentEditable===true; }
  window.addEventListener('keydown',function(e){
    if(isTypingTarget(e.target)) return;
    var ctrl=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyA','KeyD','KeyW','KeyS','KeyP','Enter','ShiftRight','ShiftLeft'];
    if(ctrl.indexOf(e.code)>=0) e.preventDefault();
    keys[e.code]=true; if(e.code==='KeyP') togglePause(); if(state==='paused'&&e.code==='Enter') togglePause();
  });
  window.addEventListener('keyup',function(e){ if(isTypingTarget(e.target)) return; keys[e.code]=false; });
  function cPos(t){ var r=canvas.getBoundingClientRect(); return{x:(t.clientX-r.left)*(W/r.width),y:(t.clientY-r.top)*(H/r.height)}; }
  canvas.addEventListener('touchstart',function(e){
    e.preventDefault(); initAudio();
    if(state==='start'||state==='gameover') return;
    if(state==='paused'){ togglePause(); return; }
    var midX=window.innerWidth/2;
    for(var i=0;i<e.changedTouches.length;i++){
      var t=e.changedTouches[i], p=cPos(t);
      if(gameMode==='battle' && !onlineRole){
        if(t.clientX<midX){
          if(touchP1.active && touchP1.id!==-1) continue; // joystick already held by another finger
          touchP1.active=true; touchP1.joy=true; touchP1.id=t.identifier;
          joyUpdate(joyP1El,joyP1Knob,touchP1,t.clientX,t.clientY);
          if(p1) p1.justShot=true;
        } else {
          if(touchP2.active && touchP2.id!==-1) continue;
          touchP2.active=true; touchP2.joy=true; touchP2.id=t.identifier;
          joyUpdate(joyP2El,joyP2Knob,touchP2,t.clientX,t.clientY);
          if(p2) p2.justShot=true;
        }
      } else if(gameMode==='battle'){
        if(p.y>H*.52){ touchP1.active=true;touchP1.x=p.x;p1.justShot=true; }
        else{ touchP2.active=true;touchP2.x=p.x;p2.justShot=true; }
      } else { touchP1.active=true;touchP1.x=p.x; p1.justShot=true; }
    }
  },{passive:false});
  canvas.addEventListener('touchmove',function(e){
    e.preventDefault();
    for(var i=0;i<e.changedTouches.length;i++){
      var t=e.changedTouches[i],p=cPos(t);
      if(gameMode==='battle' && !onlineRole){
        if(t.identifier===touchP1.id) joyUpdate(joyP1El,joyP1Knob,touchP1,t.clientX,t.clientY);
        else if(t.identifier===touchP2.id) joyUpdate(joyP2El,joyP2Knob,touchP2,t.clientX,t.clientY);
      } else if(gameMode==='battle'){
        if(p.y>H*.52){ touchP1.active=true;touchP1.x=p.x; } else{ touchP2.active=true;touchP2.x=p.x; }
      } else{ touchP1.x=p.x; }
    }
  },{passive:false});
  canvas.addEventListener('touchend',function(e){
    e.preventDefault();
    if(gameMode==='battle' && !onlineRole){
      for(var i=0;i<e.changedTouches.length;i++){
        var t=e.changedTouches[i];
        if(t.identifier===touchP1.id) joyReset(touchP1,joyP1Knob);
        else if(t.identifier===touchP2.id) joyReset(touchP2,joyP2Knob);
      }
    } else if(e.touches.length===0){touchP1.active=false;touchP2.active=false;}
  },{passive:false});
  canvas.addEventListener('mousedown',function(e){ initAudio(); if(state==='playing'&&gameMode==='solo'&&p1) p1.justShot=true; });
  document.addEventListener('touchmove',function(e){ if(e.target===canvas) e.preventDefault(); },{passive:false});

  $('soloBtn').addEventListener('click',startSolo);
  $('battleBtn').addEventListener('click',startBattle);
  $('hangarBtn').addEventListener('click',openHangar);
  $('hangarBackBtn').addEventListener('click',closeHangar);
  $('pgPrev').addEventListener('click',function(){ if(hangarPage>0){ hangarPage--; renderShipsGrid(); } });
  $('pgNext').addEventListener('click',function(){ hangarPage++; renderShipsGrid(); });
  $('pgMine').addEventListener('click',jumpToMyTier);
  $('restartBtn').addEventListener('click',function(){
    if(onlineRole){
      if(ws&&ws.readyState===1){
        try{ ws.send(JSON.stringify({t:'rematch'})); }catch(e){}
        startOnlineBattle();
      } else {
        teardownWS(); returnToMenu(); openOnline();
      }
      return;
    }
    if(gameMode==='solo') startSolo(); else startBattle();
  });
  $('menuBtn').addEventListener('click',returnToMenu);
  if($('continueBtn')) $('continueBtn').addEventListener('click',doContinue);
  onlineOv=$('onlineOv'); onlineRoomBox=$('onlineRoomBox'); onlineRoomCode=$('onlineRoomCode');
  onlineStatus=$('onlineStatus'); onlineMain=$('onlineMain'); onlineCodeInput=$('onlineCodeInput');
  $('onlineBtn').addEventListener('click',openOnline);
  $('onlineBackBtn').addEventListener('click',function(){ teardownWS(); closeOnline(); });
  $('onlineHostBtn').addEventListener('click',hostGame);
  $('onlineJoinBtn').addEventListener('click',joinGame);
  $('quickPlayBtn').addEventListener('click',quickPlay);
  $('cancelQueueBtn').addEventListener('click',cancelQueue);

  function setQueueUI(searching){
    var c=$('cancelQueueBtn'), q=$('quickPlayBtn');
    if(c){ if(searching) c.classList.remove('hidden'); else c.classList.add('hidden'); }
    if(q) q.disabled=!!searching;
  }
  function openOnline(){
    initAudio();
    onlineStatus.textContent=''; onlineRoomBox.classList.add('hidden'); onlineMain.style.display='';
    onlineCodeInput.value=''; setQueueUI(false);
    startOv.classList.add('hidden'); onlineOv.classList.remove('hidden');
  }
  function closeOnline(){
    onlineOv.classList.add('hidden'); startOv.classList.remove('hidden');
    setQueueUI(false);
  }
  function teardownWS(){
    if(ws){ try{ ws.onmessage=null;ws.onclose=null;ws.onerror=null;ws.close(); }catch(e){} ws=null; }
    onlineRole=null;
  }
  function ensureWS(cb){
    if(ws&&ws.readyState===1){ cb(); return; }
    teardownWS();
    try{ ws=new WebSocket(WS_URL); }catch(e){ onlineStatus.textContent='WebSocket error'; return; }
    ws.onopen=function(){ cb(); };
    ws.onmessage=onWSMessage;
    ws.onerror=function(){ onlineStatus.textContent='Connection error'; };
    ws.onclose=function(){ if(state==='playing'&&onlineRole){ onlineStatus.textContent='Opponent disconnected'; endGame(null); } };
  }
  function hostGame(){
    onlineStatus.textContent='Connecting...';
    ensureWS(function(){ onlineRole='host'; ws.send(JSON.stringify({t:'create'})); onlineStatus.textContent='Creating room...'; });
  }
  function joinGame(){
    var code=(onlineCodeInput.value||'').toUpperCase().trim();
    if(code.length!==4){ onlineStatus.textContent='Code must be 4 characters'; return; }
    onlineStatus.textContent='Connecting...';
    ensureWS(function(){ onlineRole='client'; ws.send(JSON.stringify({t:'join',code:code})); onlineStatus.textContent='Joining '+code+'...'; });
  }
  function quickPlay(){
    setQueueUI(true);
    onlineStatus.textContent='Connecting...';
    ensureWS(function(){ ws.send(JSON.stringify({t:'quickplay'})); });
  }
  function cancelQueue(){
    if(ws&&ws.readyState===1){ try{ ws.send(JSON.stringify({t:'cancelqueue'})); }catch(e){} }
    teardownWS(); setQueueUI(false); onlineStatus.textContent='Search cancelled';
  }
  function onWSMessage(ev){
    netRecvCount++; lastRecvAt=Date.now();
    var msg; try{ msg=JSON.parse(ev.data); }catch(e){ return; }
    if(msg.t==='queued'){ onlineStatus.textContent='Searching for opponent...'; }
    else if(msg.t==='cancelled'){ /* local */ }
    else if(msg.t==='matched'){ onlineRole=msg.role==='host'?'host':'client'; setQueueUI(false); onlineStatus.textContent='Matched! Starting...'; setTimeout(startOnlineBattle,200); }
    else if(msg.t==='created'){ onlineRoomCode.textContent=msg.code; onlineRoomBox.classList.remove('hidden'); onlineMain.style.display='none'; onlineStatus.textContent='Waiting for opponent...'; }
    else if(msg.t==='opponent'&&msg.joined){ onlineStatus.textContent='Opponent joined!'; startOnlineBattle(); }
    else if(msg.t==='joined'){ onlineStatus.textContent='Joined! Starting...'; startOnlineBattle(); }
    else if(msg.t==='err'){ onlineStatus.textContent=msg.m||'Error'; teardownWS(); }
    else if(msg.t==='state'&&onlineRole==='client'){ applyNetState(msg); }
    else if(msg.t==='input'&&onlineRole==='host'){ if(typeof msg.x==='number') netRemoteInput.x=msg.x; netRemoteInput.shoot=!!msg.s; }
    else if(msg.t==='evt'&&msg.k==='gameover'&&onlineRole==='client'){ endGame(msg.w||null); }
    else if(msg.t==='rematch'){ if(onlineRole){ onlineStatus.textContent='Rematch! Starting...'; startOnlineBattle(); } }
  }
  function startOnlineBattle(){
    onlineOv.classList.add('hidden'); gameoverOv.classList.add('hidden');
    initAudio(); gameMode='battle';
    var pw=Math.max(30,Math.min(54,W*.072)), ph=pw*1.25;
    p1=mkPlayer(W*.35,H-ph-30,pw,ph,'#00ffff',-1,currentShipId);
    p2=mkPlayer(W*.65,H-ph-30,pw,ph,'#ff00ff',-1,currentShipId);
    bullets=[];enemies=[];particles=[];powerups=[];
    level=1;kills=0;enemyTimer=0;shake=0;
    netRemoteInput={x:.65,shoot:false}; netLocalInput={x:.5,shoot:false};
    var r1=$('bp1Role'), r2=$('bp2Role');
    if(r1) r1.textContent=onlineRole==='host'?'YOU (P1)':'OPPONENT';
    if(r2) r2.textContent=onlineRole==='client'?'YOU (P2)':'OPPONENT';
    showHUD('battle'); updateBattleHUD();
    autoFire=true;
    var aH=$('autofire'), aS=$('autoStart');
    if(aH) aH.checked=true; if(aS) aS.checked=true;
    state='playing';
  }
  function sendHostState(){
    if(!ws||ws.readyState!==1||!p1||!p2) return;
    var now=Date.now(); if(now-lastStateSent<33) return; lastStateSent=now;
    var b=[]; for(var i=0;i<bullets.length;i++){var bb=bullets[i];b.push([bb.x|0,bb.y|0,bb.vy|0,bb.owner==='p1'?1:2]);}
    var e=[]; for(var i=0;i<enemies.length;i++){var ee=enemies[i];var et=ee.type==='alien'?1:ee.type==='boss'?2:0;e.push([et,ee.x|0,ee.y|0,ee.w|0,ee.h|0,+(ee.rot.toFixed(2)),ee.hp,ee.poly?ee.poly.length:0]);}
    var pu=[]; for(var i=0;i<powerups.length;i++){var pp=powerups[i];pu.push([pp.x|0,pp.y|0,pp.type==='rapid'?0:pp.type==='triple'?1:2,+(pp.t.toFixed(2))]);}
    function pk(p){return{x:p.x|0,y:p.y|0,l:p.lives,s:p.score,sh:+(p.shield.toFixed(2)),tr:+(p.triple.toFixed(2)),r:+(p.rapid.toFixed(2)),i:+(p.inv.toFixed(2))};}
    try{ ws.send(JSON.stringify({t:'state',p1:pk(p1),p2:pk(p2),b:b,e:e,pu:pu,lv:level,sk:shake|0})); netSentCount++; }catch(err){}
  }
  function sendClientInput(){
    if(!ws||ws.readyState!==1) return;
    var now=Date.now(); if(now-lastInputSent<40) return; lastInputSent=now;
    try{ ws.send(JSON.stringify({t:'input',x:netLocalInput.x,s:!!netLocalInput.shoot})); netSentCount++; }catch(err){}
  }
  function applyNetState(msg){
    if(!p1||!p2) return;
    function ap(p,d){ p.x=d.x;p.y=d.y;p.lives=d.l;p.score=d.s;p.shield=d.sh;p.triple=d.tr;p.rapid=d.r;p.inv=d.i; }
    ap(p1,msg.p1); ap(p2,msg.p2);
    bullets=[]; for(var i=0;i<msg.b.length;i++){var a=msg.b[i];bullets.push({x:a[0],y:a[1],vx:0,vy:a[2],w:4,h:18,owner:a[3]===1?'p1':'p2'});}
    enemies=[]; for(var i=0;i<msg.e.length;i++){var a=msg.e[i];var poly=null;if(a[7]>0){poly=[];for(var k=0;k<a[7];k++)poly.push(1);}var et=a[0]===1?'alien':a[0]===2?'boss':'asteroid';enemies.push({type:et,x:a[1],y:a[2],w:a[3],h:a[4],rot:a[5],hp:a[6],poly:poly,vx:0,vy:0,phase:0,wob:0,rs:0,pts:0});}
    powerups=[]; for(var i=0;i<msg.pu.length;i++){var a=msg.pu[i];powerups.push({x:a[0],y:a[1],vx:0,vy:0,w:28,h:28,type:a[2]===0?'rapid':a[2]===1?'triple':'shield',t:a[3]});}
    level=msg.lv; shake=msg.sk;
    updateBattleHUD();
  }
  // Online client touch input
  canvas.addEventListener('touchstart',function(e){
    if(onlineRole!=='client') return;
    if(state!=='playing') return;
    var t=e.changedTouches[0]; var p=cPos(t);
    netLocalInput.x=Math.max(0,Math.min(1,p.x/W)); netLocalInput.shoot=true;
  },{passive:true});
  canvas.addEventListener('touchmove',function(e){
    if(onlineRole!=='client') return;
    if(state!=='playing') return;
    var t=e.changedTouches[0]; var p=cPos(t);
    netLocalInput.x=Math.max(0,Math.min(1,p.x/W));
  },{passive:true});
  // Auto-fire for online client
  setInterval(function(){ if(onlineRole==='client'&&state==='playing') netLocalInput.shoot=true; },100);

  $('pauseBtn').addEventListener('click',togglePause);
  $('paused').addEventListener('click',togglePause);
  $('pausedMenuBtn').addEventListener('click',function(e){ e.stopPropagation(); returnToMenu(); });

  var settingsOv=$('settings'), setMusicBtn=$('setMusicBtn'), setSoundBtn=$('setSoundBtn'), setVibrateBtn=$('setVibrateBtn'), setAutoBtn=$('setAutoBtn'), setLockBtn=$('setLockBtn'), setChangePinBtn=$('setChangePinBtn'), resetMsg=$('resetMsg');
  var parentalLock=localStorage.getItem('neonParentalLock')==='on';
  var parentalPin=localStorage.getItem('neonParentalPin')||'';
  if(parentalLock && !/^[0-9]{4}$/.test(parentalPin)){ parentalLock=false; localStorage.setItem('neonParentalLock','off'); }
  // ---- PIN modal (works inside iOS WKWebView; window.prompt is blocked there) ----
  var pinModal=$('pinModal'), pinTitle=$('pinTitle'), pinSub=$('pinSub'), pinInput=$('pinInput'), pinMsg=$('pinMsg'), pinOkBtn=$('pinOkBtn'), pinCancelBtn=$('pinCancelBtn');
  var _pinResolve=null;
  function askPin(title,sub){
    return new Promise(function(resolve){
      if(_pinResolve){ _pinResolve(null); }
      _pinResolve=resolve;
      pinTitle.textContent=title; pinSub.textContent=sub||''; pinInput.value=''; pinMsg.textContent='';
      pinModal.classList.remove('hidden');
      setTimeout(function(){ try{ pinInput.focus(); }catch(e){} },60);
    });
  }
  function _closePin(val){ pinModal.classList.add('hidden'); var r=_pinResolve; _pinResolve=null; if(r) r(val); }
  pinOkBtn.addEventListener('click',function(){
    var v=(pinInput.value||'').trim();
    if(!/^[0-9]{4}$/.test(v)){ pinMsg.textContent='PIN must be exactly 4 digits.'; return; }
    _closePin(v);
  });
  pinCancelBtn.addEventListener('click',function(){ _closePin(null); });
  pinInput.addEventListener('keydown',function(e){ if(e.key==='Enter'){ pinOkBtn.click(); } });
  pinInput.addEventListener('input',function(){ pinMsg.textContent=''; pinInput.value=pinInput.value.replace(/[^0-9]/g,'').slice(0,4); });
  function showPinInfo(title,sub){
    return new Promise(function(resolve){
      if(_pinResolve){ _pinResolve(null); }
      _pinResolve=function(){ resolve(); };
      pinTitle.textContent=title; pinSub.textContent=sub||''; pinInput.value=''; pinMsg.textContent='';
      pinInput.style.display='none'; pinCancelBtn.style.display='none';
      pinModal.classList.remove('hidden');
      var restore=function(){ pinInput.style.display=''; pinCancelBtn.style.display=''; };
      var oldOk=pinOkBtn.onclick;
      pinOkBtn.onclick=function(){ restore(); pinOkBtn.onclick=oldOk; _closePin(null); };
    });
  }
  function requirePin(reason){
    if(!parentalLock || !parentalPin) return Promise.resolve(true);
    return askPin('PARENTAL LOCK','Enter PIN to '+reason).then(function(entered){
      if(entered===null) return false;
      if(entered===parentalPin) return true;
      return showPinInfo('INCORRECT PIN','The PIN you entered is wrong.').then(function(){ return false; });
    });
  }
  function setupParentalPin(){
    return askPin('SET PARENTAL PIN','Choose a new 4-digit PIN').then(function(a){
      if(a===null) return false;
      return askPin('CONFIRM PIN','Re-enter your 4-digit PIN').then(function(b){
        if(b===null) return false;
        if(a!==b){ return showPinInfo('PINS DO NOT MATCH','Try setting your PIN again.').then(function(){ return false; }); }
        parentalPin=a; localStorage.setItem('neonParentalPin',parentalPin); return true;
      });
    });
  }
  function styleToggle(btn,on){ btn.textContent=on?'ON':'OFF'; btn.style.borderColor=on?'#00ff88':'#ff5555'; btn.style.color=on?'#00ff88':'#ff5555'; btn.style.textShadow=on?'0 0 6px #00ff88':'0 0 6px #ff5555'; btn.style.boxShadow=on?'0 0 14px rgba(0,255,136,.5)':'0 0 14px rgba(255,85,85,.4)'; }
  function refreshSettingsUI(){ styleToggle(setMusicBtn,musicOn); styleToggle(setSoundBtn,soundOn); styleToggle(setVibrateBtn,vibrateOn); styleToggle(setAutoBtn,savedAuto); if(setLockBtn) styleToggle(setLockBtn,parentalLock); if(setChangePinBtn){ if(parentalLock) setChangePinBtn.classList.remove('hidden'); else setChangePinBtn.classList.add('hidden'); } }
  function openSettings(){ startOv.classList.add('hidden'); settingsOv.classList.remove('hidden'); resetMsg.textContent=''; refreshSettingsUI(); }
  function closeSettings(){ settingsOv.classList.add('hidden'); startOv.classList.remove('hidden'); }
  $('settingsBtn').addEventListener('click',openSettings);
  $('settingsBackBtn').addEventListener('click',closeSettings);
  function postNative(obj){ try{ if(window.ReactNativeWebView&&window.ReactNativeWebView.postMessage){ window.ReactNativeWebView.postMessage(JSON.stringify(obj)); return true; } }catch(e){} return false; }
  function openExternal(url){ if(!postNative({type:'openUrl',url:url})){ try{ window.open(url,'_blank'); }catch(e){} } }
  var pBtn=$('privacyBtn'); if(pBtn) pBtn.addEventListener('click',function(){ openExternal('https://dashun.dev/neon-arcade/privacy'); });
  var tBtn=$('termsBtn'); if(tBtn) tBtn.addEventListener('click',function(){ openExternal('https://dashun.dev/neon-arcade/terms'); });
  var rBtn=$('restorePurchasesBtn'); if(rBtn) rBtn.addEventListener('click',function(){
    if(!postNative({type:'restorePurchases'})){ resetMsg.style.color='#8ff'; resetMsg.textContent='No purchases to restore.'; setTimeout(function(){ resetMsg.textContent=''; resetMsg.style.color='#ffdd33'; },1800); }
  });
  var verEl=$('appVer'); if(verEl) verEl.textContent='1.0.0';

  // ===== Credit Store (IAP + Rewarded Ad stubs) =====
  var storeOv=$('store'), crStore=$('crStore'), storeMsg=$('storeMsg');
  var noAds=localStorage.getItem('neonNoAds')==='on';
  var _storeMsgTimer=null;
  function showStoreMsg(text,color,sticky){ if(!storeMsg) return; if(_storeMsgTimer){ clearTimeout(_storeMsgTimer); _storeMsgTimer=null; } storeMsg.style.color=color||'#00ff88'; storeMsg.style.textShadow='0 0 6px '+(color||'#00ff88'); storeMsg.textContent=text; if(!sticky){ _storeMsgTimer=setTimeout(function(){ if(storeMsg.textContent===text) storeMsg.textContent=''; _storeMsgTimer=null; },5000); } }
  function refreshStoreUI(){ if(crStore) crStore.textContent=String(credits); var ra=$('removeAdsBtn'); if(ra&&noAds){ ra.disabled=true; ra.style.opacity='.5'; ra.textContent='\u2714 ADS REMOVED'; } }
  function _openStoreNow(){ startOv.classList.add('hidden'); storeOv.classList.remove('hidden'); if(storeMsg) storeMsg.textContent=''; refreshStoreUI(); }
  function openStore(){ if(parentalLock){ showPinInfo('PARENTAL LOCK','The store is locked. Disable Parental Lock in Settings to access it.'); return; } _openStoreNow(); }
  function refreshLockedUI(){
    var sb=$('storeBtn');
    if(sb){
      if(parentalLock){ sb.innerHTML='\uD83D\uDD12 BUY CREDITS'; sb.style.opacity='.55'; sb.style.filter='grayscale(.4)'; }
      else { sb.innerHTML='\uD83D\uDCB0 BUY CREDITS'; sb.style.opacity=''; sb.style.filter=''; }
    }
    var cb=$('continueBtn');
    if(cb && state==='gameover'){
      if(parentalLock){ cb.classList.add('hidden'); }
      else if(gameMode==='solo' && !_continueUsed && !onlineRole){ cb.classList.remove('hidden'); }
    }
  }
  function closeStore(){ storeOv.classList.add('hidden'); startOv.classList.remove('hidden'); }
  function grantCredits(n){ credits+=n; saveProgress(); updateCreditsUI(); refreshStoreUI(); playPower&&playPower(); }
  // Native bridge will call window.__creditGrant(n) / window.__purchaseResult({sku,ok,msg}) / window.__adResult({ok,msg})
  window.__creditGrant=function(n){ var v=parseInt(n,10); if(!isNaN(v)&&v>0){ grantCredits(v); showStoreMsg('+'+v+' CREDITS!','#00ff88'); } };
  window.__purchaseResult=function(r){
    if(!r) return;
    if(r.ok){
      if(r.sku==='remove_ads'){ noAds=true; localStorage.setItem('neonNoAds','on'); refreshStoreUI(); showStoreMsg('ADS REMOVED!','#ff66cc'); }
      else if(r.sku==='credits_100'){ grantCredits(100); showStoreMsg('+100 CREDITS!','#00ff88'); }
      else if(r.sku==='credits_600'){ grantCredits(600); showStoreMsg('+600 CREDITS!','#00ff88'); }
    } else {
      showStoreMsg(r.msg||'PURCHASE CANCELLED','#ff5555',true);
    }
  };
  window.__adResult=function(r){ if(r&&r.ok){ grantCredits(25); showStoreMsg('+25 CREDITS!','#00ff88'); } else { showStoreMsg((r&&r.msg)||'AD UNAVAILABLE','#ff5555'); } };
  // Native bridge: persisted "ads removed" entitlement loaded from SecureStore on boot.
  window.__noAdsInit=function(v){ if(v){ noAds=true; localStorage.setItem('neonNoAds','on'); refreshStoreUI(); } };
  // Native bridge: real localized prices fetched via InAppPurchases.getProductsAsync().
  window.__priceUpdate=function(prices){
    if(!prices) return;
    try{
      var ips=document.querySelectorAll('.storeIap');
      for(var i=0;i<ips.length;i++){
        var sku=ips[i].getAttribute('data-sku');
        if(prices[sku]){
          ips[i].setAttribute('data-price',prices[sku]);
          var label=ips[i].textContent||''; var nl=label.replace(/\$\d+(?:\.\d+)?/, prices[sku]);
          if(nl!==label) ips[i].textContent=nl;
        }
      }
      var ra=$('removeAdsBtn');
      if(ra&&prices['remove_ads']){
        ra.setAttribute('data-price',prices['remove_ads']);
        var rl=ra.textContent||''; var rn=rl.replace(/\$\d+(?:\.\d+)?/, prices['remove_ads']);
        if(rn!==rl&&!noAds) ra.textContent=rn;
      }
    }catch(e){}
  };

  // Pending-state lock prevents multi-tap credit grants / duplicate purchase sheets.
  var _storePending=false;
  function lockStore(label){
    if(_storePending) return false;
    _storePending=true;
    var ids=['removeAdsBtn','storeBackBtn'];
    for(var i=0;i<ids.length;i++){ var el=$(ids[i]); if(el){ el.disabled=true; el.style.opacity='.5'; } }
    var ips=document.querySelectorAll('.storeIap'); for(var j=0;j<ips.length;j++){ ips[j].disabled=true; ips[j].style.opacity='.5'; }
    if(label) showStoreMsg(label,'#aef');
    return true;
  }
  function unlockStore(){
    _storePending=false;
    var ids=['removeAdsBtn','storeBackBtn'];
    for(var i=0;i<ids.length;i++){ var el=$(ids[i]); if(el){ el.disabled=false; el.style.opacity=''; } }
    var ips=document.querySelectorAll('.storeIap'); for(var j=0;j<ips.length;j++){ ips[j].disabled=false; ips[j].style.opacity=''; }
    refreshStoreUI();
  }
  // Wrap callbacks so they always release the lock.
  var _origAdResult=window.__adResult, _origPurchaseResult=window.__purchaseResult;
  window.__adResult=function(r){ try{ _origAdResult(r); } finally { unlockStore(); } };
  window.__purchaseResult=function(r){ try{ _origPurchaseResult(r); } finally { unlockStore(); } };

  if($('storeBtn')) $('storeBtn').addEventListener('click',openStore);
  refreshLockedUI();
  if($('storeBackBtn')) $('storeBackBtn').addEventListener('click',function(){ if(_storePending) return; closeStore(); });
  var iapButtons=document.querySelectorAll('.storeIap'); for(var ix=0;ix<iapButtons.length;ix++){
    iapButtons[ix].addEventListener('click',function(ev){
      var b=ev.currentTarget, sku=b.getAttribute('data-sku'), price=b.getAttribute('data-price');
      if(!lockStore('OPENING STORE...')) return;
      if(!postNative({type:'purchase',sku:sku,price:price})){
        setTimeout(function(){ window.__purchaseResult({sku:sku,ok:false,msg:'IAP NOT AVAILABLE IN PREVIEW'}); },800);
      }
    });
  }
  if($('removeAdsBtn')) $('removeAdsBtn').addEventListener('click',function(){
    if(noAds) return;
    if(!lockStore('OPENING STORE...')) return;
    if(!postNative({type:'purchase',sku:'remove_ads',price:'$2.99'})){
      setTimeout(function(){ window.__purchaseResult({sku:'remove_ads',ok:false,msg:'IAP NOT AVAILABLE IN PREVIEW'}); },800);
    }
  });
  setMusicBtn.addEventListener('click',function(){ toggleMusic(); refreshSettingsUI(); });
  setSoundBtn.addEventListener('click',function(){ soundOn=!soundOn; localStorage.setItem('neonSound',soundOn?'on':'off'); if(soundOn) playLaser(); refreshSettingsUI(); });
  setVibrateBtn.addEventListener('click',function(){ vibrateOn=!vibrateOn; localStorage.setItem('neonVibrate',vibrateOn?'on':'off'); if(vibrateOn) vibrate(30); refreshSettingsUI(); });
  setAutoBtn.addEventListener('click',function(){ var v=!savedAuto; autoFire=v; savedAuto=v; localStorage.setItem('neonAuto',v?'on':'off'); var a1=$('autofire'),a2=$('autoStart'); if(a1) a1.checked=v; if(a2) a2.checked=v; refreshSettingsUI(); });
  if(setLockBtn) setLockBtn.addEventListener('click',function(){
    if(!parentalLock){
      setupParentalPin().then(function(ok){
        if(!ok) return;
        parentalLock=true; localStorage.setItem('neonParentalLock','on');
        refreshSettingsUI(); refreshLockedUI();
        showPinInfo('PARENTAL LOCK ON','Buy Credits and Watch Ad are now blocked.');
      });
    } else {
      requirePin('turn off Parental Lock').then(function(ok){
        if(!ok) return;
        parentalLock=false; localStorage.setItem('neonParentalLock','off');
        refreshSettingsUI(); refreshLockedUI();
      });
    }
  });
  if(setChangePinBtn) setChangePinBtn.addEventListener('click',function(){
    if(!parentalLock){ refreshSettingsUI(); return; }
    requirePin('change your PIN').then(function(ok){
      if(!ok) return;
      setupParentalPin().then(function(done){
        if(done) showPinInfo('PIN UPDATED','Your new PIN has been saved.');
      });
    });
  });
  $('resetProgressBtn').addEventListener('click',function(){
    if(!confirm('Reset all progress? This will erase your high score, credits and unlocked ships.')) return;
    localStorage.removeItem('neonCredits'); localStorage.removeItem('neonOwnedShips'); localStorage.removeItem('neonCurrentShip'); localStorage.removeItem('neonArcadeHigh');
    credits=0; ownedShips=['viper']; currentShipId='viper'; highScore=0;
    updateCreditsUI(); hiStart.textContent='0';
    resetMsg.textContent='\u2714 PROGRESS RESET';
  });
  $('musicBtn').addEventListener('click',toggleMusic);
  function syncAuto(v){ autoFire=v; savedAuto=v; localStorage.setItem('neonAuto',v?'on':'off');
    var a1=$('autofire'), a2=$('autoStart'); if(a1) a1.checked=v; if(a2) a2.checked=v; }
  ($('autofire')||{addEventListener:function(){}}).addEventListener('change',function(e){ syncAuto(e.target.checked); });
  ($('autoStart')||{addEventListener:function(){}}).addEventListener('change',function(e){ syncAuto(e.target.checked); });
  (function(){ var a1=$('autofire'), a2=$('autoStart'); if(a1) a1.checked=savedAuto; if(a2) a2.checked=savedAuto; })();
  updateMusicBtn();
  var firstInteract=function(){ initAudio(); if(musicOn) startMusic(); document.removeEventListener('pointerdown',firstInteract); document.removeEventListener('keydown',firstInteract); };
  document.addEventListener('pointerdown',firstInteract);
  document.addEventListener('keydown',firstInteract);

  function loop(t){
    afId=requestAnimationFrame(loop);
    var dt=Math.min((t-lastTime)/1000,.033)||.016; lastTime=t;
    update(dt); render(dt);
  }
  showHUD('solo'); hiStart.textContent=String(highScore); updateCreditsUI(); resize(); requestAnimationFrame(loop);
}catch(__e){
  try{
    var d=document.getElementById('__jserr');
    if(!d){ d=document.createElement('div'); d.id='__jserr';
      d.style.cssText='position:fixed;left:0;right:0;top:0;z-index:99999;background:#900;color:#fff;font:11px/1.3 monospace;padding:10px;white-space:pre-wrap;max-height:60vh;overflow:auto;';
      (document.body||document.documentElement).appendChild(d);
    }
    d.textContent='IIFE THREW: '+((__e&&(__e.stack||__e.message))||String(__e));
  }catch(__e2){}
}})();
</script>
</body>
</html>`;
