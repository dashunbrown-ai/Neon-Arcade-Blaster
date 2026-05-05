import { useEffect, useRef } from "react";

type GameMode = "solo" | "battle";
type BulletOwner = "p1" | "p2";

interface Ship {
  id: string; name: string; cost: number;
  speed: number; cdMul: number; shape: string; color: string;
}

interface Player {
  x: number; y: number; w: number; h: number;
  speed: number; cdMul: number;
  targetX: number;
  cd: number; rapid: number; triple: number; shield: number; inv: number;
  justShot: boolean;
  score: number; lives: number;
  color: string;
  facing: -1 | 1;
  shipShape: string;
}
interface Bullet { x: number; y: number; vx: number; vy: number; w: number; h: number; owner: BulletOwner; }
interface Enemy { type: string; x: number; y: number; w: number; h: number; vx: number; vy: number; hp: number; rot: number; rs: number; phase: number; wob: number; pts: number; poly: number[] | null; }
interface Particle { x: number; y: number; vx: number; vy: number; life: number; max: number; sz: number; c: string; }
interface Powerup { x: number; y: number; vx: number; vy: number; w: number; h: number; type: string; t: number; }
interface Star { x: number; y: number; s: number; v: number; a: number; }

const SHIPS: Ship[] = [
  { id: "viper",       name: "VIPER X-1",    cost: 0,      speed: 480, cdMul: 1.00, shape: "arrow",     color: "#00ffff" },
  { id: "spark",       name: "SPARK",        cost: 80,     speed: 495, cdMul: 0.96, shape: "dart",      color: "#7fffd4" },
  { id: "glider",      name: "GLIDER",       cost: 160,    speed: 505, cdMul: 0.93, shape: "wing",      color: "#88ff88" },
  { id: "falcon",      name: "FALCON Z",     cost: 250,    speed: 540, cdMul: 0.80, shape: "rocket",    color: "#ff66cc" },
  { id: "shard",       name: "SHARD",        cost: 340,    speed: 520, cdMul: 0.85, shape: "diamond",   color: "#bb88ff" },
  { id: "pulse",       name: "PULSE",        cost: 480,    speed: 530, cdMul: 0.82, shape: "star",      color: "#ffaa00" },
  { id: "raven",       name: "RAVEN",        cost: 600,    speed: 545, cdMul: 0.78, shape: "ghost",     color: "#9966ff" },
  { id: "phoenix",     name: "PHOENIX",      cost: 700,    speed: 500, cdMul: 0.90, shape: "phoenix",   color: "#ff8800" },
  { id: "comet",       name: "COMET",        cost: 850,    speed: 560, cdMul: 0.76, shape: "fish",      color: "#33ddff" },
  { id: "orion",       name: "ORION",        cost: 1000,   speed: 555, cdMul: 0.72, shape: "cross",     color: "#ff3377" },
  { id: "wraith",      name: "WRAITH",       cost: 1200,   speed: 570, cdMul: 0.70, shape: "alien",     color: "#7733ff" },
  { id: "nova",        name: "NOVA STAR",    cost: 1500,   speed: 560, cdMul: 0.65, shape: "ufo",       color: "#ffdd33" },
  { id: "lynx",        name: "LYNX",         cost: 1800,   speed: 580, cdMul: 0.66, shape: "cat",       color: "#ffaa55" },
  { id: "siren",       name: "SIREN",        cost: 2200,   speed: 575, cdMul: 0.64, shape: "jellyfish", color: "#ff66ff" },
  { id: "aether",      name: "AETHER",       cost: 2700,   speed: 585, cdMul: 0.62, shape: "hex",       color: "#66ffcc" },
  { id: "striker",     name: "STRIKER",      cost: 3300,   speed: 600, cdMul: 0.60, shape: "skull",     color: "#ff5555" },
  { id: "eclipse",     name: "ECLIPSE",      cost: 4000,   speed: 595, cdMul: 0.58, shape: "ring",      color: "#aa55ff" },
  { id: "jaguar",      name: "JAGUAR",       cost: 4800,   speed: 615, cdMul: 0.56, shape: "owl",       color: "#ffcc00" },
  { id: "oracle",      name: "ORACLE",       cost: 5700,   speed: 610, cdMul: 0.55, shape: "heart",     color: "#88ddff" },
  { id: "tempest",     name: "TEMPEST",      cost: 6700,   speed: 625, cdMul: 0.53, shape: "crab",      color: "#33ff99" },
  { id: "helix",       name: "HELIX",        cost: 7800,   speed: 620, cdMul: 0.52, shape: "mushroom",  color: "#cc44ff" },
  { id: "razor",       name: "RAZOR",        cost: 9000,   speed: 640, cdMul: 0.50, shape: "blade",     color: "#ff2222" },
  { id: "echo",        name: "ECHO",         cost: 10500,  speed: 635, cdMul: 0.48, shape: "dart",      color: "#22ffee" },
  { id: "banshee",     name: "BANSHEE",      cost: 12000,  speed: 645, cdMul: 0.47, shape: "phoenix",   color: "#ff44aa" },
  { id: "specter",     name: "SPECTER",      cost: 13500,  speed: 650, cdMul: 0.45, shape: "ghost",     color: "#5577ff" },
  { id: "titan",       name: "TITAN",        cost: 15000,  speed: 630, cdMul: 0.44, shape: "robot",     color: "#ff7700" },
  { id: "mirage",      name: "MIRAGE",       cost: 16500,  speed: 660, cdMul: 0.43, shape: "alien",     color: "#bbff44" },
  { id: "vector",      name: "VECTOR",       cost: 18000,  speed: 665, cdMul: 0.42, shape: "arrow",     color: "#44eeff" },
  { id: "cyclone",     name: "CYCLONE",      cost: 19500,  speed: 670, cdMul: 0.41, shape: "ring",      color: "#ffcc55" },
  { id: "omen",        name: "OMEN",         cost: 21000,  speed: 675, cdMul: 0.40, shape: "cross",     color: "#9933ff" },
  { id: "lotus",       name: "LOTUS",        cost: 22500,  speed: 670, cdMul: 0.39, shape: "heart",     color: "#ff99cc" },
  { id: "reaper",      name: "REAPER",       cost: 24000,  speed: 680, cdMul: 0.38, shape: "skull",     color: "#cc0044" },
  { id: "kraken",      name: "KRAKEN",       cost: 26000,  speed: 685, cdMul: 0.37, shape: "crab",      color: "#0088ff" },
  { id: "volt",        name: "VOLT",         cost: 28000,  speed: 690, cdMul: 0.36, shape: "wing",      color: "#ffff33" },
  { id: "pyre",        name: "PYRE",         cost: 30000,  speed: 680, cdMul: 0.35, shape: "rocket",    color: "#ff5500" },
  { id: "aurora",      name: "AURORA",       cost: 32500,  speed: 695, cdMul: 0.34, shape: "jellyfish", color: "#66ffaa" },
  { id: "nemesis",     name: "NEMESIS",      cost: 35000,  speed: 700, cdMul: 0.33, shape: "dog",       color: "#ff0066" },
  { id: "sigma",       name: "SIGMA",        cost: 38000,  speed: 710, cdMul: 0.32, shape: "ufo",       color: "#33ffff" },
  { id: "oblivion",    name: "OBLIVION",     cost: 41000,  speed: 715, cdMul: 0.31, shape: "ghost",     color: "#aa00ff" },
  { id: "galaxy",      name: "GALAXY",       cost: 44000,  speed: 720, cdMul: 0.30, shape: "diamond",   color: "#ffaaff" },
  { id: "inferno",     name: "INFERNO",      cost: 47000,  speed: 725, cdMul: 0.29, shape: "rocket",    color: "#ff3300" },
  { id: "singularity", name: "SINGULARITY",  cost: 50000,  speed: 730, cdMul: 0.28, shape: "star",      color: "#ffffff" },
  { id: "monarch",     name: "MONARCH",      cost: 55000,  speed: 735, cdMul: 0.27, shape: "owl",       color: "#ffd700" },
  { id: "leviathan",   name: "LEVIATHAN",    cost: 60000,  speed: 740, cdMul: 0.26, shape: "fish",      color: "#1e90ff" },
  { id: "apex",        name: "APEX",         cost: 68000,  speed: 750, cdMul: 0.25, shape: "dart",      color: "#ff88ff" },
  { id: "obelisk",     name: "OBELISK",      cost: 75000,  speed: 745, cdMul: 0.24, shape: "robot",     color: "#88ffcc" },
  { id: "starlord",    name: "STARLORD",     cost: 84000,  speed: 760, cdMul: 0.23, shape: "person",    color: "#ff5599" },
  { id: "celestial",   name: "CELESTIAL",    cost: 92000,  speed: 765, cdMul: 0.22, shape: "alien",     color: "#ccaaff" },
  { id: "voidking",    name: "VOID KING",    cost: 99000,  speed: 770, cdMul: 0.21, shape: "skull",     color: "#9d00ff" },
  { id: "omega",       name: "OMEGA-X",      cost: 120000, speed: 780, cdMul: 0.20, shape: "blade",     color: "#ff00ff" },
];

// Procedural ship generator pulls from a wide pool: classic geometric ship
// silhouettes mixed with creatures, people, ghosts, UFOs, rockets etc. so the
// hangar feels eclectic instead of repeating one shape.
const SHIP_SHAPES_GEN = ["arrow","dart","wing","diamond","phoenix","cross","hex","ring","blade","star","heart","cat","dog","person","ufo","rocket","ghost","alien","fish","crab","robot","skull","owl","jellyfish","mushroom"];
const SHIP_PAL_GEN = ["#00ffff","#ff66cc","#ffaa00","#9966ff","#ffdd33","#ff5555","#33ff99","#cc44ff","#22ffee","#88ddff","#ff44aa","#5577ff","#ff7700","#bbff44","#44eeff","#ffcc55","#9933ff","#ff99cc","#7fffd4","#ff8800","#33ddff","#bb88ff","#7733ff","#ffaa55","#ff66ff","#66ffcc","#aa55ff","#ffcc00","#ff2222","#aa00ff","#ffaaff","#ff3300","#ffffff","#ffd700","#1e90ff","#ff88ff","#88ffcc","#ff5599","#ccaaff","#9d00ff","#ff00ff"];
const SHIP_PRE = ["NOVA","RIFT","VEIL","CORE","PYRO","ION","HALO","CRUX","VEX","HEX","LUX","OMNI","ARC","XEN","VORT","APEX","LATH","MORN","VULC","ASTR","ZEN","TYR","LUMEN","GRAV","XAR","QUASR","REIGN","GAUSS","HYDRA","GLYPH","RUNE","PRIME","ULTRA","HYPER","VANTA","SAGA","ZENITH","ORB","CHRON","TANGO","PROXY","MERC","SOL","ASTRA","VEGA","PROCYON","ALTAIR","RIGEL","SIRIUS","POLARIS","BETA","GAMMA","DELTA","THETA","KAPPA","OMICRON","SIGMA-X","TAU","PHI","PSI","OMEGA-Z"];
function _shHash(n: number, m: number): number { let x = (n | 0) * 2654435761; x = (x ^ (x >>> 13)) * 1664525 + 1013904223; return Math.abs(x | 0) % m; }
function buildShip(i: number): Ship {
  if (i < SHIPS.length) return SHIPS[i];
  const t = i - SHIPS.length + 1;
  const cost = 120000 + Math.floor(t * 15000 + t * t * 1500);
  const speed = Math.min(2000, 790 + Math.floor(t * 8));
  const cdMul = Math.max(0.08, 0.20 - t * 0.003);
  return { id: "s_" + i, name: SHIP_PRE[_shHash(i + 1, SHIP_PRE.length)] + "-" + (_shHash(i * 7 + 3, 9000) + 1000), cost, speed, cdMul: +cdMul.toFixed(3), shape: SHIP_SHAPES_GEN[_shHash(i + 5, SHIP_SHAPES_GEN.length)], color: SHIP_PAL_GEN[_shHash(i * 3 + 11, SHIP_PAL_GEN.length)] };
}
function shipIndexOfId(id: string): number {
  if (typeof id === "string" && /^s_\d+$/.test(id)) { const n = parseInt(id.slice(2), 10); if (n >= 0 && n < 1_000_000) return n; }
  for (let i = 0; i < SHIPS.length; i++) if (SHIPS[i].id === id) return i;
  return -1;
}
function getShip(id: string): Ship { const i = shipIndexOfId(id); return i >= 0 ? buildShip(i) : SHIPS[0]; }

function drawShipShape(ctx: CanvasRenderingContext2D, w: number, h: number, color: string, shape: string) {
  ctx.fillStyle = color; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
  const fs = () => { ctx.fill(); ctx.stroke(); };
  const poly = (pts: number[]) => {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i += 2) {
      if (i === 0) ctx.moveTo(pts[0], pts[1]); else ctx.lineTo(pts[i], pts[i + 1]);
    }
    ctx.closePath(); fs();
  };
  const circ = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.closePath(); fs(); };
  const dot = (x: number, y: number, r: number, col?: string) => {
    ctx.save(); ctx.fillStyle = col || "#000";
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  };

  // Classic geometric ship silhouettes.
  if (shape === "wing")    { poly([0, -h * .5, -w * .55, h * .42, -w * .3, h * .5, -w * .1, h * .28, w * .1, h * .28, w * .3, h * .5, w * .55, h * .42]); return; }
  if (shape === "phoenix") { poly([0, -h * .55, -w * .3, -h * .05, -w * .5, h * .5, -w * .15, h * .32, 0, h * .5, w * .15, h * .32, w * .5, h * .5, w * .3, -h * .05]); return; }
  if (shape === "diamond") { poly([0, -h * .55, -w * .45, 0, -w * .18, h * .4, 0, h * .5, w * .18, h * .4, w * .45, 0]); return; }
  if (shape === "dart")    { poly([0, -h * .58, -w * .22, h * .5, 0, h * .28, w * .22, h * .5]); return; }
  if (shape === "cross")   { poly([-w * .5, -h * .5, 0, -h * .18, w * .5, -h * .5, w * .18, 0, w * .5, h * .5, 0, h * .18, -w * .5, h * .5, -w * .18, 0]); return; }
  if (shape === "hex")     { poly([0, -h * .5, w * .43, -h * .25, w * .43, h * .25, 0, h * .5, -w * .43, h * .25, -w * .43, -h * .25]); return; }
  if (shape === "ring")    { poly([0, -h * .5, w * .4, -h * .3, w * .5, h * .1, w * .25, h * .5, -w * .25, h * .5, -w * .5, h * .1, -w * .4, -h * .3]); return; }
  if (shape === "blade")   { poly([0, -h * .6, -w * .18, -h * .1, -w * .4, h * .5, -w * .05, h * .3, w * .05, h * .3, w * .4, h * .5, w * .18, -h * .1]); return; }
  if (shape === "star") {
    const pts: number[] = [];
    for (let si = 0; si < 10; si++) {
      const sang = -Math.PI / 2 + si * Math.PI / 5;
      const sr = (si % 2 === 0) ? h * .5 : h * .22;
      pts.push(Math.cos(sang) * sr * (w / h), Math.sin(sang) * sr);
    }
    poly(pts); return;
  }
  if (shape === "heart") {
    ctx.beginPath(); ctx.moveTo(0, h * .5);
    ctx.bezierCurveTo(w * .6, h * .05, w * .5, -h * .5, 0, -h * .15);
    ctx.bezierCurveTo(-w * .5, -h * .5, -w * .6, h * .05, 0, h * .5);
    ctx.closePath(); fs(); return;
  }

  // Creative non-ship silhouettes — keeps the hangar feeling eclectic.
  if (shape === "cat") {
    poly([-w * .45, -h * .05, -w * .3, -h * .5, -w * .1, -h * .18]);
    poly([w * .45, -h * .05, w * .3, -h * .5, w * .1, -h * .18]);
    circ(0, h * .08, Math.min(w, h) * .4);
    dot(-w * .15, 0, w * .05); dot(w * .15, 0, w * .05);
    poly([0, h * .12, -w * .05, h * .18, w * .05, h * .18]);
    return;
  }
  if (shape === "dog") {
    poly([-w * .45, h * .1, -w * .45, h * .3, w * .3, h * .3, w * .3, h * .1]);
    poly([w * .2, -h * .05, w * .55, -h * .05, w * .55, h * .18, w * .2, h * .18]);
    poly([w * .55, h * .05, w * .65, h * .05, w * .65, h * .18, w * .55, h * .18]);
    poly([w * .25, -h * .05, w * .35, -h * .3, w * .45, -h * .05]);
    poly([-w * .42, h * .3, -w * .32, h * .3, -w * .32, h * .5, -w * .42, h * .5]);
    poly([w * .18, h * .3, w * .28, h * .3, w * .28, h * .5, w * .18, h * .5]);
    poly([-w * .45, h * .05, -w * .6, -h * .15, -w * .5, -h * .05]);
    dot(w * .45, h * .05, w * .03);
    return;
  }
  if (shape === "person") {
    circ(0, -h * .3, h * .18);
    poly([-w * .18, -h * .12, w * .18, -h * .12, w * .18, h * .18, -w * .18, h * .18]);
    poly([-w * .18, -h * .1, -w * .4, h * .05, -w * .32, h * .12, -w * .18, 0]);
    poly([w * .18, -h * .1, w * .4, h * .05, w * .32, h * .12, w * .18, 0]);
    poly([-w * .16, h * .18, -w * .04, h * .18, -w * .04, h * .5, -w * .16, h * .5]);
    poly([w * .04, h * .18, w * .16, h * .18, w * .16, h * .5, w * .04, h * .5]);
    return;
  }
  if (shape === "ufo") {
    ctx.beginPath(); ctx.ellipse(0, h * .1, w * .55, h * .18, 0, 0, Math.PI * 2); ctx.closePath(); fs();
    ctx.beginPath(); ctx.ellipse(0, -h * .05, w * .28, h * .22, 0, Math.PI, 0); ctx.closePath(); fs();
    dot(-w * .3, h * .12, w * .04, "#fff"); dot(0, h * .18, w * .04, "#fff"); dot(w * .3, h * .12, w * .04, "#fff");
    return;
  }
  if (shape === "rocket") {
    poly([0, -h * .55, -w * .18, -h * .15, w * .18, -h * .15]);
    poly([-w * .18, -h * .15, w * .18, -h * .15, w * .18, h * .3, -w * .18, h * .3]);
    poly([-w * .18, h * .15, -w * .42, h * .45, -w * .18, h * .4]);
    poly([w * .18, h * .15, w * .42, h * .45, w * .18, h * .4]);
    dot(0, -h * .02, w * .08, "#fff");
    return;
  }
  if (shape === "ghost") {
    ctx.beginPath();
    ctx.moveTo(-w * .45, h * .4); ctx.lineTo(-w * .45, -h * .1);
    ctx.bezierCurveTo(-w * .45, -h * .6, w * .45, -h * .6, w * .45, -h * .1);
    ctx.lineTo(w * .45, h * .4); ctx.lineTo(w * .3, h * .28); ctx.lineTo(w * .15, h * .45);
    ctx.lineTo(0, h * .28); ctx.lineTo(-w * .15, h * .45); ctx.lineTo(-w * .3, h * .28);
    ctx.closePath(); fs();
    dot(-w * .15, -h * .15, w * .07); dot(w * .15, -h * .15, w * .07);
    return;
  }
  if (shape === "alien") {
    ctx.beginPath(); ctx.ellipse(0, -h * .1, w * .4, h * .4, 0, 0, Math.PI * 2); ctx.closePath(); fs();
    poly([-w * .18, h * .25, w * .18, h * .25, w * .1, h * .5, -w * .1, h * .5]);
    ctx.save(); ctx.fillStyle = "#000";
    ctx.beginPath(); ctx.ellipse(-w * .15, -h * .12, w * .1, h * .06, Math.PI * 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(w * .15, -h * .12, w * .1, h * .06, -Math.PI * 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    return;
  }
  if (shape === "fish") {
    ctx.beginPath(); ctx.ellipse(-w * .05, 0, w * .4, h * .28, 0, 0, Math.PI * 2); ctx.closePath(); fs();
    poly([w * .3, 0, w * .55, -h * .3, w * .55, h * .3]);
    poly([-w * .05, -h * .25, w * .1, -h * .4, w * .15, -h * .22]);
    dot(-w * .25, -h * .05, w * .04);
    return;
  }
  if (shape === "crab") {
    ctx.beginPath(); ctx.ellipse(0, h * .05, w * .4, h * .25, 0, 0, Math.PI * 2); ctx.closePath(); fs();
    poly([-w * .4, 0, -w * .55, -h * .2, -w * .4, -h * .3, -w * .32, -h * .15, -w * .42, -h * .1]);
    poly([w * .4, 0, w * .55, -h * .2, w * .4, -h * .3, w * .32, -h * .15, w * .42, -h * .1]);
    ctx.beginPath(); ctx.moveTo(-w * .1, -h * .15); ctx.lineTo(-w * .12, -h * .35); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w * .1, -h * .15); ctx.lineTo(w * .12, -h * .35); ctx.stroke();
    dot(-w * .12, -h * .38, w * .05); dot(w * .12, -h * .38, w * .05);
    ctx.beginPath(); ctx.moveTo(-w * .3, h * .2); ctx.lineTo(-w * .45, h * .45); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w * .15, h * .25); ctx.lineTo(-w * .25, h * .5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w * .3, h * .2); ctx.lineTo(w * .45, h * .45); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w * .15, h * .25); ctx.lineTo(w * .25, h * .5); ctx.stroke();
    return;
  }
  if (shape === "robot") {
    ctx.beginPath(); ctx.moveTo(0, -h * .4); ctx.lineTo(0, -h * .55); ctx.stroke();
    dot(0, -h * .58, w * .05, color);
    poly([-w * .3, -h * .4, w * .3, -h * .4, w * .3, -h * .1, -w * .3, -h * .1]);
    dot(-w * .15, -h * .25, w * .06, "#fff"); dot(w * .15, -h * .25, w * .06, "#fff");
    poly([-w * .4, -h * .05, w * .4, -h * .05, w * .4, h * .35, -w * .4, h * .35]);
    poly([-w * .25, h * .35, -w * .1, h * .35, -w * .1, h * .5, -w * .25, h * .5]);
    poly([w * .1, h * .35, w * .25, h * .35, w * .25, h * .5, w * .1, h * .5]);
    return;
  }
  if (shape === "skull") {
    ctx.beginPath(); ctx.arc(0, -h * .05, Math.min(w, h) * .42, Math.PI, 0, false);
    ctx.lineTo(w * .3, h * .2); ctx.lineTo(-w * .3, h * .2); ctx.closePath(); fs();
    poly([-w * .25, h * .2, w * .25, h * .2, w * .15, h * .42, -w * .15, h * .42]);
    dot(-w * .15, -h * .1, w * .09); dot(w * .15, -h * .1, w * .09);
    poly([0, 0, -w * .05, h * .12, w * .05, h * .12]);
    return;
  }
  if (shape === "owl") {
    ctx.beginPath(); ctx.ellipse(0, h * .05, w * .42, h * .45, 0, 0, Math.PI * 2); ctx.closePath(); fs();
    poly([-w * .4, -h * .3, -w * .25, -h * .5, -w * .18, -h * .3]);
    poly([w * .4, -h * .3, w * .25, -h * .5, w * .18, -h * .3]);
    dot(-w * .18, -h * .1, w * .13, "#fff"); dot(w * .18, -h * .1, w * .13, "#fff");
    dot(-w * .18, -h * .1, w * .06); dot(w * .18, -h * .1, w * .06);
    poly([0, 0, -w * .07, h * .12, w * .07, h * .12]);
    return;
  }
  if (shape === "jellyfish") {
    ctx.beginPath(); ctx.arc(0, -h * .05, w * .42, Math.PI, 0, false);
    ctx.lineTo(w * .42, h * .05); ctx.lineTo(-w * .42, h * .05); ctx.closePath(); fs();
    const ts = [-w * .3, -w * .15, 0, w * .15, w * .3];
    for (let ti = 0; ti < ts.length; ti++) {
      const tx = ts[ti];
      ctx.beginPath(); ctx.moveTo(tx, h * .05);
      ctx.bezierCurveTo(tx - w * .05, h * .2, tx + w * .05, h * .35, tx, h * .5);
      ctx.stroke();
    }
    return;
  }
  if (shape === "mushroom") {
    ctx.beginPath(); ctx.arc(0, 0, w * .45, Math.PI, 0, false);
    ctx.lineTo(w * .45, h * .05); ctx.lineTo(-w * .45, h * .05); ctx.closePath(); fs();
    poly([-w * .18, h * .05, w * .18, h * .05, w * .18, h * .45, -w * .18, h * .45]);
    dot(-w * .18, -h * .15, w * .06, "#fff"); dot(w * .15, -h * .1, w * .06, "#fff"); dot(0, -h * .25, w * .05, "#fff");
    return;
  }

  // Default: arrow
  poly([0, -h * .52, -w * .48, h * .48, -w * .20, h * .28, w * .20, h * .28, w * .48, h * .48]);
}

export default function NeonArcadeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const $ = (id: string) => document.getElementById(id)!;
    const soloHUD = $("soloHUD");
    const battleHUD = $("battleHUD");
    const joyP1El = document.getElementById("joyP1");
    const joyP2El = document.getElementById("joyP2");
    const joyP1Knob = joyP1El ? (joyP1El.querySelector(".joy-knob") as HTMLElement | null) : null;
    const joyP2Knob = joyP2El ? (joyP2El.querySelector(".joy-knob") as HTMLElement | null) : null;
    const scoreEl = $("score");
    const livesEl = $("lives");
    const levelEl = $("level");
    const p1ScoreEl = $("p1Score");
    const p1LivesEl = $("p1Lives");
    const p2ScoreEl = $("p2Score");
    const p2LivesEl = $("p2Lives");
    const arenaLevelEl = $("arenaLevel");
    const autoFireEl = $("autofire") as HTMLInputElement;
    const powerBar = $("powerBar");
    const powerFill = $("powerFill") as HTMLElement;
    const powerText = $("powerText");
    const startOverlay = $("start");
    const pausedOverlay = $("paused");
    const gameoverOverlay = $("gameover");
    const shipSelectOverlay = $("shipSelect");
    const soloStartBtn = $("soloStartBtn");
    const battleStartBtn = $("battleStartBtn");
    const hangarBtn = $("hangarBtn");
    const hangarBackBtn = $("hangarBackBtn");
    const restartBtn = $("restartBtn");
    const menuBtn = $("menuBtn");
    const highStart = $("highScoreStart");
    const creditsStart = $("creditsStart");
    const creditsHangar = $("creditsHangar");
    const creditsEarnedEl = $("creditsEarned");
    const finalScoreEl = $("finalScore");
    const finalHighEl = $("finalHigh");
    const winnerEl = $("winnerText");
    const shipsGridEl = $("shipsGrid");

    let W = 0, H = 0, dpr = 1, lastTime = 0, animFrameId = 0;
    let state = "start";
    let gameMode: GameMode = "solo";
    let highScore = parseInt(localStorage.getItem("neonArcadeHigh") || "0");
    let credits = parseInt(localStorage.getItem("neonCredits") || "0");
    let musicOn = localStorage.getItem("neonMusic") !== "off";
    let savedAuto = localStorage.getItem("neonAuto") === "on";
    let vibrateOn = localStorage.getItem("neonVibrate") !== "off";
    let soundOn = localStorage.getItem("neonSound") !== "off";
    let musicTimeoutId: number | null = null;
    let ownedShips: string[] = JSON.parse(localStorage.getItem("neonOwnedShips") || '["viper"]');
    let currentShipId = localStorage.getItem("neonCurrentShip") || "viper";
    if (!ownedShips.includes(currentShipId)) currentShipId = "viper";

    let level = 1, kills = 0;
    let p1: Player | null = null;
    let p2: Player | null = null;
    let bullets: Bullet[] = [];
    let enemies: Enemy[] = [];
    let particles: Particle[] = [];
    let powerups: Powerup[] = [];
    let stars: Star[] = [];
    const keys: Record<string, boolean> = {};
    let autoFire = false;
    let shake = 0, enemyTimer = 0, gridOffset = 0;
    let touchP1 = { active: false, x: 0, dx: 0, dy: 0, joy: false, id: -1 };
    let touchP2 = { active: false, x: 0, dx: 0, dy: 0, joy: false, id: -1 };
    function showJoysticks(on: boolean) {
      if (!joyP1El || !joyP2El) return;
      joyP1El.classList.toggle("hidden", !on);
      joyP2El.classList.toggle("hidden", !on);
      if (!on) { joyReset(touchP1, joyP1Knob); joyReset(touchP2, joyP2Knob); }
    }
    function joyUpdate(joyEl: HTMLElement | null, knob: HTMLElement | null, touch: typeof touchP1, cx: number, cy: number) {
      if (!joyEl || !knob) return;
      const r = joyEl.getBoundingClientRect();
      const bx = r.left + r.width / 2, by = r.top + r.height / 2, R = r.width / 2;
      let dx = cx - bx, dy = cy - by;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d > R) { dx = dx / d * R; dy = dy / d * R; }
      touch.dx = dx / R; touch.dy = dy / R;
      knob.style.transform = `translate(calc(-50% + ${dx * 0.7}px), calc(-50% + ${dy * 0.7}px))`;
    }
    function joyReset(touch: typeof touchP1, knob: HTMLElement | null) {
      touch.active = false; touch.joy = false; touch.dx = 0; touch.dy = 0; touch.id = -1;
      if (knob) knob.style.transform = "translate(-50%,-50%)";
    }
    let audioCtx: AudioContext | null = null;

    function saveProgress() {
      localStorage.setItem("neonCredits", String(credits));
      localStorage.setItem("neonOwnedShips", JSON.stringify(ownedShips));
      localStorage.setItem("neonCurrentShip", currentShipId);
    }

    function updateCreditsUI() {
      creditsStart.textContent = String(credits);
      creditsHangar.textContent = String(credits);
    }

    const HANGAR_PAGE_SIZE = 12;
    let hangarPage = 0;
    const pgPrev = $("pgPrev") as HTMLButtonElement | null;
    const pgNext = $("pgNext") as HTMLButtonElement | null;
    const pgMine = $("pgMine") as HTMLButtonElement | null;
    const pgLabel = $("pgLabel");
    const ownedCountEl = $("ownedCount");

    function renderShipsGrid() {
      shipsGridEl.innerHTML = "";
      const start = hangarPage * HANGAR_PAGE_SIZE;
      for (let i = start; i < start + HANGAR_PAGE_SIZE; i++) {
        const ship = buildShip(i);
        const owned = ownedShips.includes(ship.id);
        const selected = currentShipId === ship.id;
        const card = document.createElement("div");
        card.className = "ship-card" + (selected ? " selected" : "");

        const hyper = ship.speed > 900;
        const cv = document.createElement("canvas");
        cv.width = 64; cv.height = 64;
        cv.className = "ship-preview";
        const cctx = cv.getContext("2d")!;
        cctx.translate(32, 34);
        if (hyper) {
          // Halo aura ring + radial sparkle for hyper-tier ships (>900 speed).
          cctx.save();
          cctx.shadowBlur = 18; cctx.shadowColor = ship.color;
          cctx.strokeStyle = ship.color; cctx.lineWidth = 1.5; cctx.globalAlpha = 0.55;
          cctx.beginPath(); cctx.arc(0, -2, 26, 0, Math.PI * 2); cctx.stroke();
          cctx.globalAlpha = 0.25; cctx.beginPath(); cctx.arc(0, -2, 30, 0, Math.PI * 2); cctx.stroke();
          cctx.globalAlpha = 0.9; cctx.fillStyle = "#fff";
          for (let k = 0; k < 6; k++) {
            const ang = k * Math.PI / 3 + (_shHash(i * 9 + k, 628) / 100);
            cctx.fillRect(Math.cos(ang) * 22 - 1, Math.sin(ang) * 22 - 1, 2, 2);
          }
          cctx.restore();
        }
        cctx.shadowBlur = hyper ? 16 : 10; cctx.shadowColor = ship.color;
        drawShipShape(cctx, hyper ? 42 : 34, hyper ? 50 : 40, ship.color, ship.shape);
        if (hyper) {
          // Twin engine plumes.
          cctx.shadowBlur = 12; cctx.shadowColor = ship.color; cctx.fillStyle = ship.color + "cc";
          cctx.fillRect(-12, 18, 5, 10); cctx.fillRect(7, 18, 5, 10);
        }

        const name = document.createElement("div");
        name.className = "ship-name";
        name.textContent = ship.name;

        const stats = document.createElement("div");
        stats.className = "ship-stats";
        stats.innerHTML = `SPD ${ship.speed}<br/>RATE ${Math.round(100 / ship.cdMul)}%`;

        const cost = document.createElement("div");
        cost.className = "ship-cost";
        cost.textContent = ship.cost === 0 ? "FREE" : `${ship.cost >= 1000 ? (Math.round(ship.cost / 100) / 10) + "K" : ship.cost} CR`;
        cost.style.color = owned ? "#00ff88" : credits >= ship.cost ? "#ffdd33" : "#ff5555";

        const btn = document.createElement("button");
        btn.className = "ship-btn";
        if (selected) {
          btn.textContent = "EQUIPPED";
          btn.classList.add("equipped");
          btn.disabled = true;
        } else if (owned) {
          btn.textContent = "SELECT";
          btn.onclick = () => { currentShipId = ship.id; saveProgress(); renderShipsGrid(); };
        } else if (credits >= ship.cost) {
          btn.textContent = "BUY";
          btn.onclick = () => {
            if (credits >= ship.cost && !ownedShips.includes(ship.id)) {
              credits -= ship.cost;
              ownedShips.push(ship.id);
              currentShipId = ship.id;
              saveProgress(); updateCreditsUI(); renderShipsGrid();
              playPower();
            }
          };
        } else {
          btn.textContent = "🔒 LOCKED";
          btn.classList.add("buy-cant");
          btn.disabled = true;
        }

        card.appendChild(cv);
        card.appendChild(name);
        card.appendChild(cost);
        card.appendChild(stats);
        card.appendChild(btn);
        shipsGridEl.appendChild(card);
      }
      if (pgLabel) pgLabel.innerHTML = "PAGE " + (hangarPage + 1) + " &middot; &#8734;";
      if (pgPrev) { pgPrev.disabled = hangarPage <= 0; pgPrev.style.opacity = hangarPage <= 0 ? "0.4" : ""; }
      if (ownedCountEl) ownedCountEl.textContent = String(ownedShips.length);
    }

    function jumpToMyTier() {
      let i = shipIndexOfId(currentShipId);
      if (i < 0) { i = 0; for (const sid of ownedShips) { const idx = shipIndexOfId(sid); if (idx > i) i = idx; } }
      hangarPage = Math.floor(i / HANGAR_PAGE_SIZE);
      renderShipsGrid();
    }

    pgPrev?.addEventListener("click", () => { if (hangarPage > 0) { hangarPage--; renderShipsGrid(); } });
    pgNext?.addEventListener("click", () => { hangarPage++; renderShipsGrid(); });
    pgMine?.addEventListener("click", jumpToMyTier);

    function openHangar() { startOverlay.classList.add("hidden"); shipSelectOverlay.classList.remove("hidden"); updateCreditsUI(); jumpToMyTier(); }
    function closeHangar() { shipSelectOverlay.classList.add("hidden"); startOverlay.classList.remove("hidden"); updateCreditsUI(); }

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.scale(dpr, dpr);
      initStars();
      if (p1) p1.y = H - p1.h - 30;
      if (p2) p2.y = H - p2.h - 30;
    }

    function initStars() {
      stars = [];
      for (let i = 0; i < 200; i++)
        stars.push({ x: rand(0, W), y: rand(0, H), s: rand(0.5, 2.5), v: rand(15, 45), a: rand(0.4, 0.9) });
    }

    function initAudio() {
      if (audioCtx) return;
      try { audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)(); } catch (e) {}
    }

    function beep({ freq = 440, freq2 = null as number | null, dur = 0.08, type = "square" as OscillatorType, vol = 0.12 }) {
      if (!soundOn) return;
      if (!audioCtx) return;
      try {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = type; o.frequency.setValueAtTime(freq, audioCtx.currentTime);
        if (freq2) o.frequency.exponentialRampToValueAtTime(freq2, audioCtx.currentTime + dur);
        g.gain.setValueAtTime(vol, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur + 0.02);
      } catch (e) {}
    }

    // === ONLINE MULTIPLAYER STATE ===
    let onlineRole: "none" | "host" | "client" = "none";
    let ws: WebSocket | null = null;
    let roomCode = "";
    let netRemoteInput = { x: 0.5, shoot: false };
    let netLocalInput = { x: 0.5, shoot: false };
    let lastStateSend = 0;
    let lastInputSend = 0;
    let netSentCount = 0;
    let netRecvCount = 0;
    let lastRecvAt = 0;

    const playLaser = () => beep({ freq: 900, freq2: 320, dur: 0.07, type: "square", vol: 0.13 });
    const playHit = () => beep({ freq: 220, dur: 0.04, type: "sawtooth", vol: 0.06 });

    function vibrate(ms: number | number[]) {
      if (!vibrateOn) return;
      try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
      try {
        const w: any = window;
        if (w.ReactNativeWebView?.postMessage) w.ReactNativeWebView.postMessage(JSON.stringify({ type: "vibrate", ms }));
      } catch (e) {}
    }

    function playNote(when: number, freq: number, dur: number, type: OscillatorType, vol: number) {
      if (!audioCtx) return;
      try {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = type; o.frequency.setValueAtTime(freq, when);
        g.gain.setValueAtTime(0, when);
        g.gain.linearRampToValueAtTime(vol, when + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
        o.connect(g).connect(audioCtx.destination); o.start(when); o.stop(when + dur + 0.05);
      } catch (e) {}
    }

    const BASS = [55, 55, 73.42, 65.41, 49, 49, 73.42, 82.41];
    const ARP  = [220, 277.18, 329.63, 440, 329.63, 277.18, 220, 329.63];
    function scheduleMusic() {
      if (!musicOn || !audioCtx) { musicTimeoutId = null; return; }
      const beat = 0.22;
      const t = audioCtx.currentTime;
      for (let i = 0; i < 8; i++) {
        playNote(t + i * beat, BASS[i % BASS.length], beat * 0.85, "sawtooth", 0.05);
      }
      for (let i = 0; i < 16; i++) {
        playNote(t + i * (beat / 2), ARP[i % ARP.length] * (i % 4 === 0 ? 1 : 1), 0.10, "square", 0.025);
      }
      musicTimeoutId = window.setTimeout(scheduleMusic, 8 * beat * 1000 - 50);
    }
    function startMusic() { if (!audioCtx || musicTimeoutId !== null) return; scheduleMusic(); }
    function stopMusic() { if (musicTimeoutId !== null) { clearTimeout(musicTimeoutId); musicTimeoutId = null; } }
    function updateMusicBtn() {
      const b = document.getElementById("musicBtn");
      if (b) { b.classList.toggle("off", !musicOn); b.textContent = musicOn ? "♪" : "♪̸"; }
    }
    function toggleMusic() {
      initAudio();
      musicOn = !musicOn;
      localStorage.setItem("neonMusic", musicOn ? "on" : "off");
      if (musicOn) startMusic(); else stopMusic();
      updateMusicBtn();
    }
    function playPower() {
      beep({ freq: 600, dur: 0.07 });
      setTimeout(() => beep({ freq: 800, dur: 0.07 }), 70);
      setTimeout(() => beep({ freq: 1100, dur: 0.09, type: "triangle" }), 140);
    }
    function playExplode() {
      if (!audioCtx) return;
      try {
        const len = audioCtx.sampleRate * 0.28;
        const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
        const src = audioCtx.createBufferSource(); src.buffer = buf;
        const f = audioCtx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1200;
        const g = audioCtx.createGain();
        g.gain.setValueAtTime(0.5, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
        src.connect(f).connect(g).connect(audioCtx.destination); src.start();
      } catch (e) {}
    }
    function playGameOver() { [520, 420, 320, 220].forEach((f, i) => setTimeout(() => beep({ freq: f, dur: 0.18, type: "sawtooth", vol: 0.14 }), i * 160)); }
    function playWin() { [400, 500, 650, 850, 1100].forEach((f, i) => setTimeout(() => beep({ freq: f, dur: 0.12, type: "triangle", vol: 0.14 }), i * 100)); }

    function rand(a: number, b: number) { return a + Math.random() * (b - a); }
    function circleHit(x1: number, y1: number, r1: number, x2: number, y2: number, r2: number) {
      const dx = x1 - x2, dy = y1 - y2; return dx * dx + dy * dy < (r1 + r2) * (r1 + r2);
    }
    function explode(x: number, y: number, color: string, amount = 18) {
      for (let i = 0; i < amount; i++) {
        const a = Math.random() * Math.PI * 2, sp = rand(60, 280);
        particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rand(0.4, 0.9), max: 1, sz: rand(2, 5), c: color });
      }
    }

    function makePlayer(cx: number, y: number, pw: number, ph: number, color: string, facing: -1 | 1, shipId: string): Player {
      const ship = getShip(shipId);
      return {
        x: cx - pw / 2, y, w: pw, h: ph,
        speed: ship.speed, cdMul: ship.cdMul,
        targetX: cx - pw / 2, cd: 0, rapid: 0, triple: 0, shield: 0, inv: 0, justShot: false,
        score: 0, lives: 5, color, facing, shipShape: ship.shape,
      };
    }

    const autoBar = $("autoBar");
    function showHUD(mode: GameMode) {
      soloHUD.style.display = mode === "solo" ? "" : "none";
      battleHUD.style.display = mode === "battle" ? "" : "none";
      autoBar.style.display = "flex";
    }

    const MAX_LIVES = 5;
    function heartStr(lives: number) {
      return "♥".repeat(Math.max(0, lives)) + `<span style="opacity:.22">${"♥".repeat(Math.max(0, MAX_LIVES - lives))}</span>`;
    }

    function updateSoloHUD() {
      scoreEl.textContent = String(p1!.score).padStart(6, "0");
      levelEl.textContent = "LVL " + level;
      livesEl.innerHTML = heartStr(p1!.lives);
      highStart.textContent = String(highScore);
    }

    function updateBattleHUD() {
      p1ScoreEl.textContent = String(p1!.score).padStart(6, "0");
      p1LivesEl.innerHTML = heartStr(p1!.lives);
      p2ScoreEl.textContent = String(p2!.score).padStart(6, "0");
      p2LivesEl.innerHTML = heartStr(p2!.lives);
      arenaLevelEl.textContent = "LVL " + level;
    }

    function startSolo() {
      initAudio();
      gameMode = "solo";
      const ship = getShip(currentShipId);
      const pw = Math.max(36, Math.min(64, W * 0.08)), ph = pw * 1.25;
      p1 = makePlayer(W / 2, H - ph - 30, pw, ph, ship.color, -1, currentShipId);
      p2 = null;
      bullets = []; enemies = []; particles = []; powerups = [];
      level = 1; kills = 0; enemyTimer = 0; shake = 0;
      autoFire = savedAuto;
      _continueUsed = false;
      const aHud = document.getElementById("autofire") as HTMLInputElement | null;
      const aStart = document.getElementById("autoStart") as HTMLInputElement | null;
      if (aHud) aHud.checked = autoFire;
      if (aStart) aStart.checked = autoFire;
      showHUD("solo"); updateSoloHUD(); showJoysticks(false);
      state = "playing";
      startOverlay.classList.add("hidden");
      gameoverOverlay.classList.add("hidden");
    }

    function startBattle() {
      initAudio();
      gameMode = "battle";
      const pw = Math.max(32, Math.min(56, W * 0.075)), ph = pw * 1.25;
      p1 = makePlayer(W * 0.35, H - ph - 30, pw, ph, "#00ffff", -1, currentShipId);
      p2 = makePlayer(W * 0.65, H - ph - 30, pw, ph, "#ff00ff", -1, currentShipId);
      bullets = []; enemies = []; particles = []; powerups = [];
      level = 1; kills = 0; enemyTimer = 0; shake = 0;
      autoFire = savedAuto;
      _continueUsed = false;
      const aHud2 = document.getElementById("autofire") as HTMLInputElement | null;
      const aSt2 = document.getElementById("autoStart") as HTMLInputElement | null;
      if (aHud2) aHud2.checked = autoFire;
      if (aSt2) aSt2.checked = autoFire;
      showHUD("battle"); updateBattleHUD();
      const bp1 = document.querySelector(".battle-p1 .bp-role") as HTMLElement | null;
      const bp2 = document.querySelector(".battle-p2 .bp-role") as HTMLElement | null;
      if (bp1) bp1.textContent = "P1 \u25C0 WASD / LEFT JOY";
      if (bp2) bp2.textContent = "RIGHT JOY / ARROWS \u25B6 P2";
      showJoysticks(onlineRole === "none");
      state = "playing";
      startOverlay.classList.add("hidden");
      gameoverOverlay.classList.add("hidden");
    }

    // === ONLINE MULTIPLAYER FUNCTIONS ===
    function wsURL() {
      const proto = location.protocol === "https:" ? "wss:" : "ws:";
      return `${proto}//${location.host}/api/ws`;
    }
    function setOnlineStatus(s: string) {
      const el = document.getElementById("onlineStatus");
      if (el) el.textContent = s;
    }
    function showRoomCode(code: string) {
      const box = document.getElementById("onlineRoomBox");
      const codeEl = document.getElementById("onlineRoomCode");
      if (box && codeEl) { box.classList.remove("hidden"); codeEl.textContent = code; }
    }
    function hideRoomCode() {
      document.getElementById("onlineRoomBox")?.classList.add("hidden");
    }
    function setQueueUI(searching: boolean) {
      const cancelBtn = document.getElementById("cancelQueueBtn");
      const qpBtn = document.getElementById("quickPlayBtn") as HTMLButtonElement | null;
      if (cancelBtn) cancelBtn.classList.toggle("hidden", !searching);
      if (qpBtn) qpBtn.disabled = searching;
    }
    function openOnlineMenu() {
      startOverlay.classList.add("hidden");
      document.getElementById("onlineOv")?.classList.remove("hidden");
      hideRoomCode();
      setOnlineStatus("");
      setQueueUI(false);
      const main = document.getElementById("onlineMain");
      if (main) main.style.display = "";
    }
    function closeOnlineMenu() {
      document.getElementById("onlineOv")?.classList.add("hidden");
      startOverlay.classList.remove("hidden");
      teardownWS();
      setQueueUI(false);
    }
    function teardownWS() {
      if (ws) { try { ws.close(); } catch {} ws = null; }
      onlineRole = "none";
      roomCode = "";
      netRemoteInput = { x: 0.5, shoot: false };
      netLocalInput = { x: 0.5, shoot: false };
    }
    function startOnlineBattle() {
      initAudio();
      gameMode = "battle";
      const pw = Math.max(32, Math.min(56, W * 0.075)), ph = pw * 1.25;
      p1 = makePlayer(W * 0.35, H - ph - 30, pw, ph, "#00ffff", -1, currentShipId);
      p2 = makePlayer(W * 0.65, H - ph - 30, pw, ph, "#ff00ff", -1, currentShipId);
      bullets = []; enemies = []; particles = []; powerups = [];
      level = 1; kills = 0; enemyTimer = 0; shake = 0;
      netRemoteInput = { x: 0.65, shoot: false };
      netLocalInput = { x: 0.5, shoot: false };
      showHUD("battle"); updateBattleHUD();
      // Update battle HUD labels so each side knows which ship is theirs
      const bp1Label = document.querySelector(".battle-p1 .bp-role") as HTMLElement | null;
      const bp2Label = document.querySelector(".battle-p2 .bp-role") as HTMLElement | null;
      if (bp1Label) bp1Label.textContent = onlineRole === "host" ? "YOU (P1)" : "OPPONENT";
      if (bp2Label) bp2Label.textContent = onlineRole === "client" ? "YOU (P2)" : "OPPONENT";
      autoFire = true;
      const aOn = document.getElementById("autofire") as HTMLInputElement | null;
      const aOnS = document.getElementById("autoStart") as HTMLInputElement | null;
      if (aOn) aOn.checked = true;
      if (aOnS) aOnS.checked = true;
      state = "playing";
      startOverlay.classList.add("hidden");
      gameoverOverlay.classList.add("hidden");
      document.getElementById("onlineOv")?.classList.add("hidden");
    }
    function connectWS(): Promise<void> {
      return new Promise((resolve, reject) => {
        try {
          const w = new WebSocket(wsURL());
          ws = w;
          w.onopen = () => resolve();
          w.onerror = () => reject(new Error("ws error"));
          w.onmessage = onWSMessage;
          w.onclose = onWSClose;
        } catch (e) {
          reject(e);
        }
      });
    }
    async function hostGame() {
      teardownWS();
      setOnlineStatus("Connecting...");
      try {
        await connectWS();
        onlineRole = "host";
        ws!.send(JSON.stringify({ t: "create" }));
      } catch {
        setOnlineStatus("Connection failed");
      }
    }
    async function quickPlay() {
      teardownWS();
      setOnlineStatus("Connecting...");
      setQueueUI(true);
      try {
        await connectWS();
        ws!.send(JSON.stringify({ t: "quickplay" }));
      } catch {
        setOnlineStatus("Connection failed");
        setQueueUI(false);
      }
    }
    function cancelQueue() {
      if (ws && ws.readyState === ws.OPEN) {
        try { ws.send(JSON.stringify({ t: "cancelqueue" })); } catch {}
      }
      teardownWS();
      setOnlineStatus("Search cancelled");
      setQueueUI(false);
    }
    async function joinGame(code: string) {
      if (!code || code.length < 3) { setOnlineStatus("Enter a valid code"); return; }
      teardownWS();
      setOnlineStatus("Connecting...");
      try {
        await connectWS();
        onlineRole = "client";
        ws!.send(JSON.stringify({ t: "join", code: code.toUpperCase() }));
      } catch {
        setOnlineStatus("Connection failed");
      }
    }
    function onWSMessage(ev: MessageEvent) {
      netRecvCount++;
      lastRecvAt = performance.now();
      let m: { t?: string; [k: string]: unknown };
      try { m = JSON.parse(ev.data); } catch { return; }
      if (m.t === "queued") {
        setOnlineStatus("Searching for opponent...");
      } else if (m.t === "cancelled") {
        // handled locally
      } else if (m.t === "matched") {
        const role = m["role"];
        onlineRole = role === "host" ? "host" : "client";
        roomCode = String(m["code"] || "");
        setQueueUI(false);
        setOnlineStatus("Matched! Starting...");
        setTimeout(startOnlineBattle, 200);
      } else if (m.t === "created") {
        roomCode = String(m["code"] || "");
        setOnlineStatus("Waiting for opponent...");
        showRoomCode(roomCode);
      } else if (m.t === "joined") {
        roomCode = String(m["code"] || "");
        setOnlineStatus("Joined! Starting...");
        setTimeout(startOnlineBattle, 200);
      } else if (m.t === "opponent" && (m as Record<string, unknown>)["joined"]) {
        setOnlineStatus("Opponent joined! Starting...");
        setTimeout(startOnlineBattle, 200);
      } else if (m.t === "opponent" && (m as Record<string, unknown>)["left"]) {
        if (state === "playing") {
          // Don't auto-declare a winner — that's how host & client end up
          // disagreeing. End the match neutrally and show why.
          setOnlineStatus("Opponent disconnected");
          endGame();
        } else {
          setOnlineStatus("Opponent left");
        }
      } else if (m.t === "err") {
        setOnlineStatus(String(m["m"] || "Error"));
      } else if (m.t === "state" && onlineRole === "client") {
        applyNetState(m as NetState);
      } else if (m.t === "input" && onlineRole === "host") {
        const x = Number((m as Record<string, unknown>)["x"]);
        if (!Number.isNaN(x)) netRemoteInput.x = Math.max(0, Math.min(1, x));
        netRemoteInput.shoot = !!(m as Record<string, unknown>)["s"];
      } else if (m.t === "evt") {
        const k = (m as Record<string, unknown>)["k"];
        if (k === "gameover" && state === "playing") {
          const w = (m as Record<string, unknown>)["w"];
          endGame(w === "p1" || w === "p2" || w === "draw" ? w : undefined);
        }
      } else if (m.t === "rematch") {
        if (onlineRole !== "none") {
          setOnlineStatus("Rematch! Starting...");
          startOnlineBattle();
        }
      }
    }
    function onWSClose() {
      if (onlineRole !== "none") {
        if (state === "playing") {
          // Neutral end on disconnect — never auto-pick yourself as winner.
          endGame();
        }
        const ovOpen = !document.getElementById("onlineOv")?.classList.contains("hidden");
        if (ovOpen) setOnlineStatus("Disconnected");
        teardownWS();
      }
    }
    type NetState = {
      t?: string;
      p1?: { x: number; y: number; l: number; s: number; sh: number; tr: number; r: number; i: number };
      p2?: { x: number; y: number; l: number; s: number; sh: number; tr: number; r: number; i: number };
      b?: number[][]; e?: number[][]; pu?: number[][];
      lv?: number; sk?: number;
    };
    function sendHostState(now: number) {
      if (onlineRole !== "host" || !ws || ws.readyState !== ws.OPEN || !p1 || !p2) return;
      if (now - lastStateSend < 33) return;
      lastStateSend = now;
      const sp1 = { x: p1.x, y: p1.y, l: p1.lives, s: p1.score, sh: p1.shield, tr: p1.triple, r: p1.rapid, i: p1.inv };
      const sp2 = { x: p2.x, y: p2.y, l: p2.lives, s: p2.score, sh: p2.shield, tr: p2.triple, r: p2.rapid, i: p2.inv };
      const b = bullets.slice(0, 80).map((bb) => [Math.round(bb.x), Math.round(bb.y), bb.vy, bb.owner === "p1" ? 0 : 1]);
      const e = enemies.slice(0, 40).map((ee) => [ee.type === "asteroid" ? 0 : ee.type === "boss" ? 2 : 1, Math.round(ee.x), Math.round(ee.y), Math.round(ee.w), Math.round(ee.h), +ee.rot.toFixed(2), ee.hp, ee.poly ? ee.poly.length : 0]);
      const pu = powerups.slice(0, 12).map((p) => [Math.round(p.x), Math.round(p.y), ["rapid","triple","shield"].indexOf(p.type), +p.t.toFixed(2)]);
      try { ws.send(JSON.stringify({ t: "state", p1: sp1, p2: sp2, b, e, pu, lv: level, sk: shake })); netSentCount++; } catch {}
    }
    function sendClientInput(now: number) {
      if (onlineRole !== "client" || !ws || ws.readyState !== ws.OPEN) return;
      if (now - lastInputSend < 40) return;
      lastInputSend = now;
      try { ws.send(JSON.stringify({ t: "input", x: netLocalInput.x, s: netLocalInput.shoot })); netSentCount++; } catch {}
    }
    function netSendGameOver(winner: "p1" | "p2" | "draw") {
      if (onlineRole === "none" || !ws || ws.readyState !== ws.OPEN) return;
      try { ws.send(JSON.stringify({ t: "evt", k: "gameover", w: winner })); } catch {}
    }
    function applyNetState(m: NetState) {
      if (!p1 || !p2) return;
      if (m.p1) { p1.x = m.p1.x; p1.y = m.p1.y; p1.lives = m.p1.l; p1.score = m.p1.s; p1.shield = m.p1.sh; p1.triple = m.p1.tr; p1.rapid = m.p1.r; p1.inv = m.p1.i; }
      if (m.p2) { p2.x = m.p2.x; p2.y = m.p2.y; p2.lives = m.p2.l; p2.score = m.p2.s; p2.shield = m.p2.sh; p2.triple = m.p2.tr; p2.rapid = m.p2.r; p2.inv = m.p2.i; }
      bullets = (m.b || []).map((a) => ({ x: a[0], y: a[1], vx: 0, vy: a[2], w: 4, h: 18, owner: a[3] === 0 ? "p1" : "p2" } as Bullet));
      enemies = (m.e || []).map((a) => ({ type: a[0] === 0 ? "asteroid" : a[0] === 2 ? "boss" : "alien", x: a[1], y: a[2], w: a[3], h: a[4], vx: 0, vy: 0, hp: a[6], rot: a[5], rs: 0, phase: 0, wob: 0, pts: 0, poly: a[7] ? new Array(a[7]).fill(1) : null } as Enemy));
      powerups = (m.pu || []).map((a) => ({ x: a[0], y: a[1], vx: 0, vy: 0, w: 28, h: 28, type: ["rapid","triple","shield"][a[2]] || "rapid", t: a[3] } as Powerup));
      level = m.lv || 1;
      if (typeof m.sk === "number") shake = Math.max(shake, m.sk);
      updateBattleHUD();
    }

    function togglePause() {
      if (state === "playing") { state = "paused"; pausedOverlay.classList.remove("hidden"); }
      else if (state === "paused") { state = "playing"; pausedOverlay.classList.add("hidden"); }
    }

    function returnToMenu() {
      if ((state === "playing" || state === "paused") && p1) {
        const totalScore = (p1?.score || 0) + (gameMode === "battle" ? (p2?.score || 0) : 0);
        const earned = Math.floor(totalScore / 10);
        if (earned > 0) credits += earned;
        if (gameMode === "solo") {
          const s = p1.score;
          if (s > highScore) { highScore = s; localStorage.setItem("neonArcadeHigh", String(s)); }
        }
        saveProgress();
        highStart.textContent = String(highScore);
      }
      state = "start";
      gameoverOverlay.classList.add("hidden");
      pausedOverlay.classList.add("hidden");
      startOverlay.classList.remove("hidden");
      soloHUD.style.display = "";
      battleHUD.style.display = "none";
      autoBar.style.display = "none";
      powerBar.style.display = "none";
      showJoysticks(false);
      teardownWS();
      updateCreditsUI();
    }

    function endGame(winner?: "p1" | "p2" | "draw") {
      if (state === "gameover") return;
      state = "gameover";
      const totalScore = (p1?.score || 0) + (gameMode === "battle" ? (p2?.score || 0) : 0);
      const earned = Math.floor(totalScore / 10);
      credits += earned;
      saveProgress();
      creditsEarnedEl.textContent = String(earned);

      if (winner === "p1") { winnerEl.textContent = "★ P1 WINS! ★"; winnerEl.style.color = "#00ffff"; playWin(); }
      else if (winner === "p2") { winnerEl.textContent = "★ P2 WINS! ★"; winnerEl.style.color = "#ff00ff"; playWin(); }
      else if (winner === "draw") { winnerEl.textContent = "DRAW!"; winnerEl.style.color = "#ffffff"; playGameOver(); }
      else { winnerEl.textContent = ""; playGameOver(); }
      if (gameMode === "solo") {
        const s = p1!.score;
        if (s > highScore) { highScore = s; localStorage.setItem("neonArcadeHigh", String(s)); }
        finalScoreEl.textContent = String(s);
        finalHighEl.textContent = String(highScore);
        highStart.textContent = String(highScore);
      } else {
        finalScoreEl.textContent = `P1: ${p1!.score}  P2: ${p2!.score}`;
        finalHighEl.textContent = "";
      }
      updateCreditsUI();
      // Continue is offered once per solo run; hidden in battle/online.
      const cBtn = document.getElementById("continueBtn") as HTMLButtonElement | null;
      if (cBtn) {
        if (gameMode === "solo" && !_continueUsed && onlineRole === "none" && !parentalLock) {
          cBtn.classList.remove("hidden");
          cBtn.disabled = false; cBtn.style.opacity = "";
          cBtn.innerHTML = "▶ WATCH AD · CONTINUE";
        } else {
          cBtn.classList.add("hidden");
        }
      }
      gameoverOverlay.classList.remove("hidden");
    }

    let _continueUsed = false;
    function doContinue() {
      if (_continueUsed || state !== "gameover" || !p1) return;
      if (parentalLock) {
        showPinInfo("PARENTAL LOCK", "Watch Ad is locked. Disable Parental Lock in Settings to use it.");
        return;
      }
      _doContinueNow();
    }
    function refreshLockedUI() {
      const cb = document.getElementById("continueBtn") as HTMLButtonElement | null;
      if (cb && state === "gameover") {
        if (parentalLock) cb.classList.add("hidden");
        else if (gameMode === "solo" && !_continueUsed && onlineRole === "none") cb.classList.remove("hidden");
      }
    }
    function _doContinueNow() {
      if (_continueUsed || state !== "gameover" || !p1) return;
      const cBtn = document.getElementById("continueBtn") as HTMLButtonElement | null;
      if (!cBtn) return;
      _continueUsed = true;
      cBtn.disabled = true; cBtn.style.opacity = "0.55"; cBtn.innerHTML = "LOADING AD...";
      // Simulated ad pause for the web build (no native rewarded ad SDK).
      setTimeout(() => {
        // Bail if the player navigated away (e.g. tapped MAIN MENU) while the ad simulated.
        if (!p1 || state !== "gameover") return;
        p1.lives = 1; p1.inv = 3.0; p1.shield = 4;
        for (let i = enemies.length - 1; i >= 0; i--) {
          if (enemies[i].y > H * 0.35) enemies.splice(i, 1);
        }
        bullets.length = 0; particles.length = 0;
        gameoverOverlay.classList.add("hidden");
        updateSoloHUD(); updateCreditsUI();
        state = "playing";
      }, 1200);
    }

    function shootPlayer(p: Player, owner: BulletOwner) {
      if (p.cd > 0) return;
      playLaser(); vibrate(8);
      p.cd = (p.rapid > 0 ? 0.10 : 0.20) * (p.cdMul || 1);
      const cx = p.x + p.w / 2;
      // facing = -1 means shoots up (negative y); facing = +1 shoots down
      const vy = p.facing * 950;
      const fy = p.facing === -1 ? p.y : p.y + p.h;
      if (p.triple > 0) {
        bullets.push({ x: cx - 14, y: fy, vx: 0, vy, w: 4, h: 16, owner });
        bullets.push({ x: cx, y: fy, vx: 0, vy, w: 4, h: 18, owner });
        bullets.push({ x: cx + 14, y: fy, vx: 0, vy, w: 4, h: 16, owner });
      } else {
        bullets.push({ x: cx, y: fy, vx: 0, vy, w: 4, h: 18, owner });
      }
    }

    function spawnSoloEnemy() {
      const isAlien = Math.random() < 0.55 + Math.min(0.25, level * 0.03);
      const size = isAlien ? rand(28, 40) : rand(32, 52);
      enemies.push({
        type: isAlien ? "alien" : "asteroid",
        x: rand(size, W - size) - size / 2, y: -size - 10,
        w: size, h: size, vx: 0, vy: rand(70, 130) + level * 14,
        hp: isAlien ? 1 : level > 3 ? 3 : 2,
        rot: 0, rs: rand(-1.8, 1.8), phase: Math.random() * 6.28,
        wob: isAlien ? 38 : 12, pts: isAlien ? 20 : 12,
        poly: isAlien ? null : Array.from({ length: 9 }, () => 0.75 + Math.random() * 0.35),
      });
    }

    function spawnBattleEnemy() {
      const isAlien = Math.random() < 0.6 + Math.min(0.2, level * 0.025);
      const size = isAlien ? rand(22, 36) : rand(28, 46);
      enemies.push({
        type: isAlien ? "alien" : "asteroid",
        x: rand(size, W - size) - size / 2, y: -size - 10,
        w: size, h: size, vx: 0, vy: rand(80, 140) + level * 14,
        hp: isAlien ? 1 : level > 2 ? 3 : 2,
        rot: 0, rs: rand(-2, 2), phase: Math.random() * 6.28,
        wob: isAlien ? rand(30, 50) : 14, pts: isAlien ? 20 : 15,
        poly: isAlien ? null : Array.from({ length: 9 }, () => 0.75 + Math.random() * 0.35),
      });
    }

    function applyPowerup(p: Player, type: string) {
      if (type === "rapid") p.rapid = 8; else if (type === "triple") p.triple = 8; else p.shield = 8;
    }

    function movePlayer(p: Player, left: boolean, right: boolean, touch: { active: boolean; x: number; dx?: number; dy?: number; joy?: boolean }, dt: number) {
      if (touch.joy && touch.active) {
        p.x += (touch.dx || 0) * p.speed * dt;
        p.x = Math.max(4, Math.min(W - p.w - 4, p.x));
      } else if (touch.active) {
        p.targetX = Math.max(0, Math.min(W - p.w, touch.x - p.w / 2));
        p.x += (p.targetX - p.x) * 0.32;
      } else {
        p.x += ((left ? -1 : 0) + (right ? 1 : 0)) * p.speed * dt;
        p.x = Math.max(4, Math.min(W - p.w - 4, p.x));
      }
      p.cd -= dt;
      p.rapid = Math.max(0, p.rapid - dt);
      p.triple = Math.max(0, p.triple - dt);
      p.shield = Math.max(0, p.shield - dt);
      p.inv = Math.max(0, p.inv - dt);
    }

    function hitPlayer(p: Player, who: "p1" | "p2", dmg: number = 1): boolean {
      if (p.inv > 0) return false;
      if (p.shield > 0) { p.shield = 0; shake = Math.max(shake, 8); explode(p.x + p.w / 2, p.y + p.h / 2, p.color, 10); vibrate(40); return false; }
      p.lives = Math.max(0, p.lives - dmg);
      p.inv = 2.0; shake = Math.max(shake, 18 + dmg * 4);
      playExplode(); vibrate([60, 30, 80]);
      explode(p.x + p.w / 2, p.y + p.h / 2, who === "p1" ? "#00ffff" : "#ff00ff", 28 + dmg * 8);
      return true;
    }

    function pickActive(p: Player | null) {
      if (!p) return null;
      if (p.shield > 0) return { t: p.shield, m: 8, txt: "SHIELD", c: "#00ffff" };
      if (p.triple > 0) return { t: p.triple, m: 8, txt: "TRIPLE", c: "#ff00ff" };
      if (p.rapid > 0) return { t: p.rapid, m: 8, txt: "RAPID", c: "#0088ff" };
      return null;
    }
    function updatePowerBar(p: Player) {
      let active = pickActive(p);
      let label = active ? active.txt : "";
      if (gameMode === "battle" || onlineRole !== "none") {
        const a1 = pickActive(p1), a2 = pickActive(p2);
        if (a1 && a2) {
          active = (a1.t / a1.m) >= (a2.t / a2.m) ? a1 : a2;
          label = "P1: " + a1.txt + " | P2: " + a2.txt;
        } else if (a1) { active = a1; label = "P1: " + a1.txt; }
        else if (a2) { active = a2; label = "P2: " + a2.txt; }
        else active = null;
      }
      if (active) {
        powerBar.style.display = "block";
        powerFill.style.width = (active.t / active.m * 100) + "%";
        powerFill.style.background = active.c;
        powerText.textContent = label;
      } else powerBar.style.display = "none";
    }

    function update(dt: number) {
      if (state !== "playing") return;
      dt = Math.min(dt, 0.033);
      const now = performance.now();
      if (onlineRole === "client" && gameMode === "battle") {
        // client: don't simulate, just send input & decay particles/shake
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt;
          if (p.life <= 0) particles.splice(i, 1);
        }
        sendClientInput(now);
      } else if (gameMode === "solo") {
        updateSolo(dt);
      } else {
        updateBattle(dt);
        if (onlineRole === "host") sendHostState(now);
      }
      if (shake > 0) shake *= 0.88;
    }

    function updateSolo(dt: number) {
      if (!p1) return;
      gridOffset = (gridOffset + dt * 45) % 40;
      movePlayer(p1, keys["ArrowLeft"] || keys["KeyA"], keys["ArrowRight"] || keys["KeyD"], touchP1, dt);
      if ((keys["Space"] || autoFire || p1.justShot) && p1.cd <= 0) { shootPlayer(p1, "p1"); p1.justShot = false; }

      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i]; b.y += b.vy * dt;
        if (b.y < -20 || b.y > H + 20) bullets.splice(i, 1);
      }

      enemyTimer -= dt;
      if (enemyTimer <= 0) {
        enemyTimer = Math.max(0.22, 1.5 - level * 0.13);
        const n = level < 2 ? 1 : Math.random() < 0.35 ? 2 : 1;
        for (let i = 0; i < n; i++) spawnSoloEnemy();
      }

      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (e.type === "boss") {
          // Boss falls straight down with a gentle sideways sway — no player tracking.
          e.y += e.vy * dt;
          e.x += Math.sin(performance.now() * 0.001 + e.phase) * e.wob * dt;
          if (e.x < 10) e.x = 10;
          if (e.x + e.w > W - 10) e.x = W - e.w - 10;
          e.rot += e.rs * dt;
        } else {
          e.y += e.vy * dt;
          e.x += Math.sin(e.y * 0.008 + e.phase) * e.wob * dt;
          e.rot += e.rs * dt;
        }
        if (e.y > H + 80) { enemies.splice(i, 1); continue; }
        if (circleHit(e.x + e.w / 2, e.y + e.h / 2, e.w * 0.45, p1.x + p1.w / 2, p1.y + p1.h / 2, p1.w * 0.4)) {
          hitPlayer(p1, "p1", e.type === "boss" ? 2 : 1);
          if (e.type !== "boss") enemies.splice(i, 1);
          updateSoloHUD();
          if (p1.lives <= 0) { endGame(); return; }
          continue;
        }
        let dead = false;
        for (let j = bullets.length - 1; j >= 0; j--) {
          const b = bullets[j];
          if (Math.abs(b.x - (e.x + e.w / 2)) < e.w * 0.48 && Math.abs(b.y - (e.y + e.h / 2)) < e.h * 0.55) {
            bullets.splice(j, 1); e.hp--; playHit(); explode(b.x, b.y, "#00ffff", 6);
            if (e.hp <= 0) {
              p1.score += e.pts; kills++;
              explode(e.x + e.w / 2, e.y + e.h / 2, e.type === "alien" ? "#00ffff" : "#ff00ff", 24);
              playExplode(); shake = Math.max(shake, 6);
              if (Math.random() < 0.16) powerups.push({ x: e.x + e.w / 2, y: e.y + e.h / 2, vx: 0, vy: 90, w: 28, h: 28, type: ["rapid","triple","shield"][Math.floor(Math.random()*3)], t: 0 });
              enemies.splice(i, 1); updateSoloHUD(); dead = true;
            }
            break;
          }
        }
        if (dead) continue;
      }

      for (let i = powerups.length - 1; i >= 0; i--) {
        const pu = powerups[i]; pu.y += pu.vy * dt; pu.t += dt;
        if (pu.y > H + 40) { powerups.splice(i, 1); continue; }
        if (circleHit(pu.x, pu.y, 18, p1.x + p1.w / 2, p1.y + p1.h / 2, p1.w * 0.5)) {
          playPower(); applyPowerup(p1, pu.type);
          explode(pu.x, pu.y, pu.type === "rapid" ? "#0088ff" : pu.type === "triple" ? "#ff00ff" : "#00ffff", 16);
          powerups.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 80 * dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
      if (particles.length > 400) particles.splice(0, particles.length - 400);

      if (kills >= 16 + level * 4) { level++; kills = 0; updateSoloHUD(); explode(W / 2, H * 0.3, "#fff", 30); if (level % 5 === 0) spawnBoss(); }
      updatePowerBar(p1);
    }

    function updateBattle(dt: number) {
      if (!p1 || !p2) return;
      gridOffset = (gridOffset + dt * 20) % 40;
      updatePowerBar(p1);
      const p1Alive = p1.lives > 0, p2Alive = p2.lives > 0;

      if (p1Alive) { movePlayer(p1, keys["KeyA"], keys["KeyD"], touchP1, dt); if (touchP1.active && touchP1.joy) p1.justShot = true; }
      if (onlineRole === "host") {
        if (p2Alive) {
          const tx = netRemoteInput.x * W - p2.w / 2;
          p2.targetX = Math.max(0, Math.min(W - p2.w, tx));
          p2.x += (p2.targetX - p2.x) * 0.32;
          p2.cd -= dt;
          p2.rapid = Math.max(0, p2.rapid - dt);
          p2.triple = Math.max(0, p2.triple - dt);
          p2.shield = Math.max(0, p2.shield - dt);
          p2.inv = Math.max(0, p2.inv - dt);
        }
      } else {
        if (p2Alive) { movePlayer(p2, keys["ArrowLeft"], keys["ArrowRight"], touchP2, dt); if (touchP2.active && touchP2.joy) p2.justShot = true; }
      }

      // In online mode auto-fire is forced ON for both players (advertised in UI).
      const autoOnline = onlineRole !== "none";
      if (p1Alive && (keys["Space"] || autoFire || autoOnline || p1.justShot) && p1.cd <= 0) { shootPlayer(p1, "p1"); p1.justShot = false; }
      if (onlineRole === "host") {
        if (p2Alive && (netRemoteInput.shoot || autoOnline) && p2.cd <= 0) { shootPlayer(p2, "p2"); }
      } else {
        if (p2Alive && (keys["Enter"] || keys["ShiftRight"] || keys["ShiftLeft"] || autoFire || p2.justShot) && p2.cd <= 0) { shootPlayer(p2, "p2"); p2.justShot = false; }
      }

      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i]; b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < -20 || b.x > W + 20 || b.y < -20 || b.y > H + 20) bullets.splice(i, 1);
      }

      enemyTimer -= dt;
      if (enemyTimer <= 0) {
        enemyTimer = Math.max(0.28, 1.4 - level * 0.11);
        spawnBattleEnemy();
        if (level > 2 && Math.random() < 0.4) spawnBattleEnemy();
      }

      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (e.type === "boss") {
          e.x += e.vx * dt;
          if (e.x <= 10) { e.x = 10; e.vx = Math.abs(e.vx); }
          if (e.x + e.w >= W - 10) { e.x = W - e.w - 10; e.vx = -Math.abs(e.vx); }
          e.y += e.vy * dt + Math.sin(performance.now() * 0.001 + e.phase) * 8 * dt;
          e.rot += e.rs * dt;
          if (e.y > H + 80) { enemies.splice(i, 1); continue; }
        } else {
          e.y += e.vy * dt;
          e.x += Math.sin(e.y * 0.008 + e.phase) * e.wob * dt;
          e.rot += e.rs * dt;
          if (e.y > H + 80) { enemies.splice(i, 1); continue; }
        }

        let dead = false;
        for (let j = bullets.length - 1; j >= 0; j--) {
          const b = bullets[j];
          if (Math.abs(b.x - (e.x + e.w / 2)) < e.w * 0.5 && Math.abs(b.y - (e.y + e.h / 2)) < e.h * 0.5) {
            bullets.splice(j, 1); e.hp--; playHit(); explode(b.x, b.y, "#aaffff", 6);
            if (e.hp <= 0) {
              (b.owner === "p1" ? p1 : p2)!.score += e.pts; kills++;
              const ec = e.type === "alien" ? "#00ffff" : e.type === "boss" ? "#ffdd33" : "#ff00ff";
              explode(e.x + e.w / 2, e.y + e.h / 2, ec, e.type === "boss" ? 80 : 24);
              playExplode(); shake = Math.max(shake, e.type === "boss" ? 28 : 6);
              if (e.type === "boss") {
                for (let k = 0; k < 3; k++) {
                  powerups.push({ x: e.x + e.w / 2 + (k - 1) * 40, y: e.y + e.h / 2, vx: 0, vy: 90, w: 28, h: 28, type: ["rapid","triple","shield"][k], t: 0 });
                }
              } else if (Math.random() < 0.18) {
                powerups.push({ x: e.x + e.w / 2, y: e.y + e.h / 2, vx: 0, vy: 90, w: 28, h: 28, type: ["rapid","triple","shield"][Math.floor(Math.random()*3)], t: 0 });
              }
              enemies.splice(i, 1); updateBattleHUD(); dead = true;
            }
            break;
          }
        }
        if (dead) continue;

        if (circleHit(e.x + e.w / 2, e.y + e.h / 2, e.w * 0.42, p1.x + p1.w / 2, p1.y + p1.h / 2, p1.w * 0.4)) {
          hitPlayer(p1, "p1"); enemies.splice(i, 1); updateBattleHUD(); continue;
        }
        if (circleHit(e.x + e.w / 2, e.y + e.h / 2, e.w * 0.42, p2.x + p2.w / 2, p2.y + p2.h / 2, p2.w * 0.4)) {
          hitPlayer(p2, "p2"); enemies.splice(i, 1); updateBattleHUD(); continue;
        }
      }

      for (let i = powerups.length - 1; i >= 0; i--) {
        const pu = powerups[i]; pu.x += pu.vx * dt; pu.y += pu.vy * dt; pu.t += dt;
        if (pu.y > H + 40 || pu.y < -40) { powerups.splice(i, 1); continue; }
        if (circleHit(pu.x, pu.y, 16, p1.x + p1.w / 2, p1.y + p1.h / 2, p1.w * 0.5)) {
          playPower(); applyPowerup(p1, pu.type);
          explode(pu.x, pu.y, pu.type === "shield" ? "#00ffff" : pu.type === "triple" ? "#ff00ff" : "#0088ff", 16);
          powerups.splice(i, 1); continue;
        }
        if (circleHit(pu.x, pu.y, 16, p2.x + p2.w / 2, p2.y + p2.h / 2, p2.w * 0.5)) {
          playPower(); applyPowerup(p2, pu.type);
          explode(pu.x, pu.y, pu.type === "shield" ? "#ff00ff" : pu.type === "triple" ? "#00ffff" : "#0088ff", 16);
          powerups.splice(i, 1); continue;
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
      if (particles.length > 500) particles.splice(0, particles.length - 500);

      if (kills >= 12 + level * 3) {
        level++; kills = 0; updateBattleHUD(); explode(W / 2, H / 2, "#fff", 40);
        if (level % 5 === 0) spawnBoss();
      }

      const p1Dead = p1.lives <= 0, p2Dead = p2.lives <= 0;
      if (p1Dead && p2Dead) {
        const w: "p1" | "p2" | "draw" = p1.score > p2.score ? "p1" : p2.score > p1.score ? "p2" : "draw";
        netSendGameOver(w); endGame(w); return;
      }
    }
    // Boss color palette by tier (1..N) — colour shifts with difficulty.
    const BOSS_TIERS = [
      { main: "#ffdd33", accent: "#ff5500" }, // tier 1 gold
      { main: "#ff8800", accent: "#ffdd33" }, // tier 2 orange
      { main: "#ff3355", accent: "#ff8800" }, // tier 3 red
      { main: "#ff00ff", accent: "#aa00ff" }, // tier 4 magenta
      { main: "#00ffff", accent: "#0088ff" }, // tier 5 cyan
      { main: "#00ff88", accent: "#00ffff" }, // tier 6 emerald
      { main: "#ffffff", accent: "#ff00ff" }, // tier 7+ prismatic
    ];
    const bossColor = (tier: number) => BOSS_TIERS[Math.min(Math.max(tier - 1, 0), BOSS_TIERS.length - 1)];
    function spawnBoss() {
      // Bosses now FALL toward the player and grant much bigger rewards.
      const tier = Math.floor(level / 5);
      const size = Math.max(80, Math.min(260, W * 0.22 + tier * 18));
      const hp = level * 10 + tier * tier * 25;
      const speed = 60 + level * 8 + tier * 22;
      const fall = 30 + tier * 14;
      const col = bossColor(tier);
      enemies.push({
        type: "boss",
        x: W / 2 - size / 2, y: 60,
        w: size, h: size,
        vx: Math.random() < 0.5 ? speed : -speed, vy: fall,
        hp, rot: 0, rs: 0.4 + tier * 0.15, phase: 0, wob: 18 + tier * 4,
        pts: level * 250 + tier * 500,
        poly: Array.from({ length: 12 }, () => 0.85 + Math.random() * 0.25),
        col, tier,
      } as Enemy);
      shake = Math.max(shake, 24);
      explode(W / 2, 80, col.main, 60);
      playExplode();
    }

    // Scenery rotates every 10 levels — each scene has its own background planets.
    type Planet = { cx: number; cy: number; r: number; c1: string; c2: string; ring?: boolean; ringC?: string };
    type Scene = { name: string; base: string; g0: string; g1: string; g2: string; star: string; glow: string; planets: Planet[] };
    const SCENES: Scene[] = [
      { name: "DEEP SPACE", base: "#020208", g0: "#0b0024", g1: "#050510", g2: "#000000", star: "#bff", glow: "#0ff",
        planets: [{ cx: 0.78, cy: 0.18, r: 0.18, c1: "#5a6cff", c2: "#1a1a4a" }, { cx: 0.18, cy: 0.72, r: 0.07, c1: "#aab", c2: "#223" }] },
      { name: "NEBULA DRIFT", base: "#100428", g0: "#3a0a55", g1: "#1a0535", g2: "#05000f", star: "#fcf", glow: "#f6f",
        planets: [{ cx: 0.22, cy: 0.22, r: 0.22, c1: "#ff6cd6", c2: "#3a0a55", ring: true, ringC: "#ff8de5" }] },
      { name: "CRIMSON RIFT", base: "#1a0508", g0: "#5a0a14", g1: "#22040a", g2: "#080000", star: "#ffd", glow: "#f55",
        planets: [{ cx: 0.78, cy: 0.7, r: 0.16, c1: "#ff5533", c2: "#3a0808" }, { cx: 0.15, cy: 0.15, r: 0.06, c1: "#ffaa66", c2: "#552200" }] },
      { name: "EMERALD VOID", base: "#03140a", g0: "#0a4a2a", g1: "#031a10", g2: "#000800", star: "#dfd", glow: "#0f8",
        planets: [{ cx: 0.5, cy: 0.18, r: 0.14, c1: "#33ff99", c2: "#082a18", ring: true, ringC: "#88ffcc" }] },
      { name: "GOLDEN EXPANSE", base: "#1a1003", g0: "#553a05", g1: "#1f1503", g2: "#0a0500", star: "#ffd", glow: "#fc3",
        planets: [{ cx: 0.8, cy: 0.25, r: 0.2, c1: "#ffcc55", c2: "#553a05", ring: true, ringC: "#ffe28a" }, { cx: 0.2, cy: 0.78, r: 0.05, c1: "#ffaa44", c2: "#3a2200" }] },
      { name: "ICE BELT", base: "#020812", g0: "#08305a", g1: "#021022", g2: "#000508", star: "#dff", glow: "#8df",
        planets: [{ cx: 0.25, cy: 0.2, r: 0.16, c1: "#aaddff", c2: "#0a2a55" }, { cx: 0.78, cy: 0.65, r: 0.09, c1: "#ddf2ff", c2: "#1a3a66", ring: true, ringC: "#cce8ff" }] },
    ];
    function getScene() { return SCENES[Math.floor(Math.max(0, level - 1) / 10) % SCENES.length]; }

    function getSceneIdx() { return Math.floor(Math.max(0, level - 1) / 10) % SCENES.length; }
    let _curSceneIdx = 0, _prevSceneIdx = 0, _sceneFade = 1;
    function paintScene(sc: Scene) {
      ctx.fillStyle = sc.base; ctx.fillRect(0, 0, W, H);
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, sc.g0); g.addColorStop(0.5, sc.g1); g.addColorStop(1, sc.g2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      drawPlanets(sc);
    }
    function drawBg(dt: number) {
      const idx = getSceneIdx();
      if (idx !== _curSceneIdx) { _prevSceneIdx = _curSceneIdx; _curSceneIdx = idx; _sceneFade = 0; }
      if (_sceneFade < 1) _sceneFade = Math.min(1, _sceneFade + (dt || 0) * 0.5); // ~2s crossfade
      paintScene(SCENES[_curSceneIdx]);
      if (_sceneFade < 1) {
        ctx.save(); ctx.globalAlpha = 1 - _sceneFade; paintScene(SCENES[_prevSceneIdx]); ctx.restore();
      }
    }
    function drawPlanets(sc: Scene) {
      if (!sc.planets) return;
      const minD = Math.min(W, H);
      for (const pl of sc.planets) {
        const cx = pl.cx * W, cy = pl.cy * H, r = pl.r * minD;
        ctx.save();
        if (pl.ring) {
          ctx.strokeStyle = pl.ringC || pl.c1; ctx.globalAlpha = 0.55;
          ctx.lineWidth = Math.max(2, r * 0.06); ctx.shadowBlur = 24; ctx.shadowColor = pl.ringC || pl.c1;
          ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.7, r * 0.4, 0.35, 0, Math.PI * 2); ctx.stroke();
          ctx.globalAlpha = 1;
        }
        const grad = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
        grad.addColorStop(0, pl.c1); grad.addColorStop(0.7, pl.c1); grad.addColorStop(1, pl.c2);
        ctx.shadowBlur = 30; ctx.shadowColor = pl.c1;
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.45; ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.beginPath(); ctx.arc(cx + r * 0.35, cy + r * 0.2, r * 0.95, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        if (pl.ring) {
          ctx.strokeStyle = pl.ringC || pl.c1; ctx.globalAlpha = 0.7;
          ctx.lineWidth = Math.max(2, r * 0.06); ctx.shadowBlur = 18; ctx.shadowColor = pl.ringC || pl.c1;
          ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.7, r * 0.4, 0.35, Math.PI, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }
    }

    function drawStars(dt: number) {
      const sc = getScene();
      ctx.save();
      for (const s of stars) {
        s.y += s.v * dt; if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
        ctx.globalAlpha = s.a; ctx.fillStyle = sc.star; ctx.shadowBlur = 8; ctx.shadowColor = sc.glow;
        ctx.fillRect(s.x, s.y, s.s, s.s);
      }
      ctx.restore();
    }

    function drawSoloGrid() {
      const hz = H * 0.58;
      ctx.save();
      ctx.shadowBlur = 0; ctx.strokeStyle = "rgba(0,255,255,0.18)"; ctx.lineWidth = 1;
      for (let x = -W; x < W * 2; x += 70) {
        ctx.beginPath(); ctx.moveTo(x, hz); ctx.lineTo(W / 2 + (x - W / 2) * 0.12, H); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(0,255,255,0.22)";
      for (let y = 0; y < 26; y++) {
        const yy = hz + y * 28 + gridOffset * (y * 0.06 + 0.6);
        if (yy > H) continue;
        ctx.globalAlpha = (0.25 + (yy - hz) / (H - hz) * 0.5) * 0.9;
        ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
      }
      ctx.restore();
    }

    function drawBattleArena() {
      const mid = H / 2;
      ctx.save();
      ctx.fillStyle = "rgba(0,255,255,0.022)"; ctx.fillRect(0, mid, W, H - mid);
      ctx.fillStyle = "rgba(255,0,255,0.022)"; ctx.fillRect(0, 0, W, mid);
      ctx.strokeStyle = "rgba(255,0,255,0.1)"; ctx.lineWidth = 1;
      const gx = (gridOffset * 1.5) % 60;
      for (let x = -60 + gx; x < W + 60; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      ctx.strokeStyle = "rgba(0,255,255,0.1)";
      for (let y = -40; y < H + 40; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.restore();
    }

    function drawShip(p: Player) {
      ctx.save(); ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      if (p.facing === 1) ctx.scale(1, -1);
      if (p.shield > 0) {
        ctx.globalAlpha = 0.45 + 0.25 * Math.sin(Date.now() * 0.01);
        ctx.shadowBlur = 28; ctx.shadowColor = p.color; ctx.strokeStyle = p.color + "aa"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 2, p.w * 0.85, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
      }
      const blink = p.inv > 0 ? 0.5 + 0.5 * Math.sin(Date.now() * 0.02) : 1;
      ctx.globalAlpha = blink;
      const hyper = p.speed > 900;
      if (hyper) {
        // Hyper-tier aura: pulsing halo + trailing afterimage.
        const pulse = 0.55 + 0.25 * Math.sin(Date.now() * 0.012);
        ctx.save();
        ctx.globalAlpha = pulse * blink; ctx.shadowBlur = 34; ctx.shadowColor = p.color;
        ctx.strokeStyle = p.color; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 2, p.w * 0.95, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = pulse * 0.4 * blink;
        ctx.beginPath(); ctx.arc(0, 2, p.w * 1.15, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = 0.25 * blink; ctx.shadowBlur = 20; ctx.shadowColor = p.color;
        for (let ti = 1; ti <= 3; ti++) {
          ctx.translate(0, (p.facing === 1 ? -1 : 1) * 4);
          drawShipShape(ctx, p.w * (1 - ti * 0.06), p.h * (1 - ti * 0.06), p.color, p.shipShape);
          ctx.globalAlpha *= 0.55;
        }
        ctx.restore();
      }
      ctx.shadowBlur = hyper ? 30 : 22; ctx.shadowColor = p.color;
      drawShipShape(ctx, p.w, p.h, p.color, p.shipShape);
      ctx.shadowBlur = 14; ctx.shadowColor = "#fff"; ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(0, -p.h * 0.06, p.w * 0.15, 0, Math.PI * 2); ctx.fill();
      const fl = rand(6, 14);
      ctx.fillStyle = p.color + "cc"; ctx.shadowBlur = 18; ctx.shadowColor = p.color;
      ctx.fillRect(-p.w * 0.18, p.h * 0.3, p.w * 0.14, fl);
      ctx.fillRect(p.w * 0.04, p.h * 0.3, p.w * 0.14, fl);
      ctx.restore();
    }

    function drawEnemy(e: Enemy) {
      ctx.save(); ctx.translate(e.x + e.w / 2, e.y + e.h / 2); ctx.rotate(e.rot);
      if (e.type === "boss") {
        const bc = (e as any).col || { main: "#ffdd33", accent: "#ff5500" };
        ctx.shadowBlur = 32; ctx.shadowColor = bc.main; ctx.fillStyle = bc.main + "2e"; ctx.strokeStyle = bc.main; ctx.lineWidth = 4;
        ctx.beginPath();
        for (let i = 0; i < e.poly!.length; i++) { const a = (i / e.poly!.length) * Math.PI * 2, r = (e.w / 2) * e.poly![i]; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 18; ctx.shadowColor = bc.accent; ctx.fillStyle = bc.accent;
        ctx.beginPath(); ctx.arc(0, 0, e.w * 0.18, 0, Math.PI * 2); ctx.fill();
      } else if (e.type === "asteroid") {
        ctx.shadowBlur = 18; ctx.shadowColor = "#ff00ff"; ctx.fillStyle = "rgba(255,0,255,0.12)"; ctx.strokeStyle = "#ff00ff"; ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < e.poly!.length; i++) { const a = (i / e.poly!.length) * Math.PI * 2, r = (e.w / 2) * e.poly![i]; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.shadowBlur = 20; ctx.shadowColor = "#00ffff"; ctx.fillStyle = "#00e5ff";
        ctx.beginPath(); ctx.moveTo(0, -e.h * 0.55); ctx.lineTo(-e.w * 0.5, e.h * 0.45); ctx.lineTo(-e.w * 0.22, e.h * 0.2); ctx.lineTo(e.w * 0.22, e.h * 0.2); ctx.lineTo(e.w * 0.5, e.h * 0.45); ctx.closePath(); ctx.fill();
        ctx.shadowColor = "#ff00ff"; ctx.fillStyle = "#ff55ff"; ctx.beginPath(); ctx.arc(0, 0, e.w * 0.18, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function render(dt: number) {
      drawBg(dt); drawStars(dt);
      if (gameMode === "solo") drawSoloGrid(); else drawBattleArena();
      if (state === "start") return;

      ctx.save();
      if (shake > 0) ctx.translate((Math.random() - 0.5) * shake * 1.6, (Math.random() - 0.5) * shake);

      for (const pu of powerups) {
        ctx.save(); ctx.translate(pu.x, pu.y); ctx.rotate(pu.t * 2);
        const col = pu.type === "rapid" ? "#0088ff" : pu.type === "triple" ? "#ff00ff" : "#00ffff";
        ctx.shadowBlur = 20; ctx.shadowColor = col; ctx.strokeStyle = col; ctx.fillStyle = col + "30"; ctx.lineWidth = 2;
        ctx.fillRect(-14, -14, 28, 28); ctx.strokeRect(-14, -14, 28, 28);
        ctx.fillStyle = "#fff"; ctx.font = 'bold 14px "Press Start 2P"'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(pu.type === "rapid" ? "R" : pu.type === "triple" ? "3" : "S", 0, 1); ctx.restore();
      }

      for (const b of bullets) {
        const col = b.owner === "p1" ? "#00ffff" : "#ff00ff";
        ctx.shadowBlur = 16; ctx.shadowColor = col;
        ctx.fillStyle = col + "aa"; ctx.fillRect(b.x - 2, b.y, 4, b.h);
        ctx.fillStyle = col; ctx.fillRect(b.x - 1, b.y, 2, b.h);
      }
      ctx.shadowBlur = 0;

      for (const e of enemies) drawEnemy(e);

      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, p.life / p.max); ctx.shadowBlur = 10; ctx.shadowColor = p.c; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (p1) drawShip(p1);
      if (p2) drawShip(p2);
      ctx.restore();
    }

    function isTypingTarget(t: EventTarget | null): boolean {
      const el = t as HTMLElement | null;
      if (!el) return false;
      const tag = el.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (el as HTMLElement).isContentEditable === true;
    }
    function onKeyDown(e: KeyboardEvent) {
      if (isTypingTarget(e.target)) return;
      const ctrl = ["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","KeyA","KeyD","KeyW","KeyS","KeyP","Enter","ShiftRight","ShiftLeft"];
      if (ctrl.includes(e.code)) e.preventDefault();
      keys[e.code] = true;
      if (e.code === "KeyP") togglePause();
      if (state === "paused" && e.code === "Enter") togglePause();
    }
    function onKeyUp(e: KeyboardEvent) {
      if (isTypingTarget(e.target)) return;
      keys[e.code] = false;
    }

    function cPos(t: Touch) {
      const r = canvas.getBoundingClientRect();
      return { x: (t.clientX - r.left) * (W / r.width), y: (t.clientY - r.top) * (H / r.height) };
    }

    function onTouchStart(e: TouchEvent) {
      e.preventDefault(); initAudio();
      if (state === "start") return;
      if (state === "paused") { togglePause(); return; }
      if (state === "gameover") return;
      const midX = window.innerWidth / 2;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i], p = cPos(t);
        if (onlineRole === "client" && gameMode === "battle") {
          netLocalInput.x = Math.max(0, Math.min(1, p.x / W));
          netLocalInput.shoot = true;
          continue;
        }
        if (gameMode === "battle" && onlineRole === "none") {
          if (t.clientX < midX) {
            if (touchP1.active && touchP1.id !== -1) continue;
            touchP1.active = true; touchP1.joy = true; touchP1.id = t.identifier;
            joyUpdate(joyP1El, joyP1Knob, touchP1, t.clientX, t.clientY);
            if (p1) p1.justShot = true;
          } else {
            if (touchP2.active && touchP2.id !== -1) continue;
            touchP2.active = true; touchP2.joy = true; touchP2.id = t.identifier;
            joyUpdate(joyP2El, joyP2Knob, touchP2, t.clientX, t.clientY);
            if (p2) p2.justShot = true;
          }
        } else if (gameMode === "battle") {
          if (onlineRole === "host") {
            touchP1.active = true; touchP1.x = p.x; p1!.justShot = true;
          } else if (p.y > H * 0.52) {
            touchP1.active = true; touchP1.x = p.x; p1!.justShot = true;
          } else {
            touchP2.active = true; touchP2.x = p.x; p2!.justShot = true;
          }
        } else {
          touchP1.active = true; touchP1.x = p.x;
          p1!.justShot = true;
        }
      }
    }
    function onTouchMove(e: TouchEvent) {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i], p = cPos(t);
        if (onlineRole === "client" && gameMode === "battle") {
          netLocalInput.x = Math.max(0, Math.min(1, p.x / W));
          continue;
        }
        if (gameMode === "battle" && onlineRole === "none") {
          if (t.identifier === touchP1.id) joyUpdate(joyP1El, joyP1Knob, touchP1, t.clientX, t.clientY);
          else if (t.identifier === touchP2.id) joyUpdate(joyP2El, joyP2Knob, touchP2, t.clientX, t.clientY);
        } else if (gameMode === "battle") {
          if (onlineRole === "host") {
            touchP1.active = true; touchP1.x = p.x;
          } else if (p.y > H * 0.52) {
            touchP1.active = true; touchP1.x = p.x;
          } else {
            touchP2.active = true; touchP2.x = p.x;
          }
        } else { touchP1.x = p.x; }
      }
    }
    function onTouchEnd(e: TouchEvent) {
      e.preventDefault();
      if (gameMode === "battle" && onlineRole === "none") {
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (t.identifier === touchP1.id) joyReset(touchP1, joyP1Knob);
          else if (t.identifier === touchP2.id) joyReset(touchP2, joyP2Knob);
        }
      } else if (e.touches.length === 0) { touchP1.active = false; touchP2.active = false; }
    }
    function onMouseDown(e: MouseEvent) {
      initAudio();
      if (state === "playing" && gameMode === "solo" && p1) p1.justShot = true;
    }
    function onDocTouchMove(e: TouchEvent) { if (e.target === canvas) e.preventDefault(); }

    function loop(t: number) {
      animFrameId = requestAnimationFrame(loop);
      const dt = Math.min((t - lastTime) / 1000, 0.033) || 0.016;
      lastTime = t;
      update(dt);
      render(dt);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd, { passive: false });
    canvas.addEventListener("mousedown", onMouseDown);
    document.addEventListener("touchmove", onDocTouchMove, { passive: false });

    soloStartBtn?.addEventListener("click", startSolo);
    battleStartBtn?.addEventListener("click", startBattle);
    hangarBtn?.addEventListener("click", openHangar);
    hangarBackBtn?.addEventListener("click", closeHangar);
    restartBtn?.addEventListener("click", () => {
      if (onlineRole !== "none") {
        // Re-use the same room: tell the peer to restart and start locally too.
        if (ws && ws.readyState === WebSocket.OPEN) {
          try { ws.send(JSON.stringify({ t: "rematch" })); } catch {}
          startOnlineBattle();
        } else {
          // Connection dropped — fall back to the online menu so the player
          // can host/join again instead of getting stuck on the gameover screen.
          teardownWS();
          gameoverOverlay.classList.add("hidden");
          startOverlay.classList.remove("hidden");
          document.getElementById("onlineOv")?.classList.remove("hidden");
          setOnlineStatus("Disconnected");
        }
        return;
      }
      gameMode === "solo" ? startSolo() : startBattle();
    });
    menuBtn?.addEventListener("click", returnToMenu);
    document.getElementById("continueBtn")?.addEventListener("click", doContinue);
    $("pauseBtn")?.addEventListener("click", togglePause);
    $("paused")?.addEventListener("click", togglePause);
    $("pausedMenuBtn")?.addEventListener("click", (e) => { e.stopPropagation(); returnToMenu(); });

    const settingsOverlay = $("settings");
    const setMusicBtn = $("setMusicBtn");
    const setSoundBtn = $("setSoundBtn");
    const setVibrateBtn = $("setVibrateBtn");
    const setAutoBtn = $("setAutoBtn");
    const setLockBtn = document.getElementById("setLockBtn") as HTMLElement | null;
    const setChangePinBtn = document.getElementById("setChangePinBtn") as HTMLElement | null;
    const resetMsg = $("resetMsg");
    let parentalLock = localStorage.getItem("neonParentalLock") === "on";
    let parentalPin = localStorage.getItem("neonParentalPin") || "";
    if (parentalLock && !/^[0-9]{4}$/.test(parentalPin)) { parentalLock = false; localStorage.setItem("neonParentalLock", "off"); }
    // ---- PIN modal ----
    const pinModal = document.getElementById("pinModal") as HTMLElement | null;
    const pinTitleEl = document.getElementById("pinTitle") as HTMLElement | null;
    const pinSubEl = document.getElementById("pinSub") as HTMLElement | null;
    const pinInput = document.getElementById("pinInput") as HTMLInputElement | null;
    const pinMsgEl = document.getElementById("pinMsg") as HTMLElement | null;
    const pinOkBtn = document.getElementById("pinOkBtn") as HTMLButtonElement | null;
    const pinCancelBtn = document.getElementById("pinCancelBtn") as HTMLButtonElement | null;
    let _pinResolve: ((v: string | null) => void) | null = null;
    function askPin(title: string, sub: string): Promise<string | null> {
      return new Promise((resolve) => {
        if (!pinModal || !pinTitleEl || !pinSubEl || !pinInput || !pinMsgEl) { resolve(null); return; }
        if (_pinResolve) { _pinResolve(null); }
        _pinResolve = resolve;
        pinTitleEl.textContent = title; pinSubEl.textContent = sub; pinInput.value = ""; pinMsgEl.textContent = "";
        pinModal.classList.remove("hidden");
        setTimeout(() => { try { pinInput.focus(); } catch {} }, 60);
      });
    }
    function _closePin(val: string | null) { if (pinModal) pinModal.classList.add("hidden"); const r = _pinResolve; _pinResolve = null; if (r) r(val); }
    if (pinOkBtn && pinInput && pinMsgEl) {
      pinOkBtn.addEventListener("click", () => {
        const v = (pinInput.value || "").trim();
        if (!/^[0-9]{4}$/.test(v)) { pinMsgEl.textContent = "PIN must be exactly 4 digits."; return; }
        _closePin(v);
      });
    }
    if (pinCancelBtn) pinCancelBtn.addEventListener("click", () => _closePin(null));
    if (pinInput && pinOkBtn && pinMsgEl) {
      pinInput.addEventListener("keydown", (e) => { if ((e as KeyboardEvent).key === "Enter") pinOkBtn.click(); });
      pinInput.addEventListener("input", () => { pinMsgEl.textContent = ""; pinInput.value = pinInput.value.replace(/[^0-9]/g, "").slice(0, 4); });
    }
    function showPinInfo(title: string, sub: string): Promise<void> {
      return new Promise((resolve) => {
        if (!pinModal || !pinTitleEl || !pinSubEl || !pinInput || !pinCancelBtn || !pinOkBtn || !pinMsgEl) { resolve(); return; }
        if (_pinResolve) { _pinResolve(null); }
        pinTitleEl.textContent = title; pinSubEl.textContent = sub; pinInput.value = ""; pinMsgEl.textContent = "";
        pinInput.style.display = "none"; pinCancelBtn.style.display = "none";
        pinModal.classList.remove("hidden");
        const restore = () => { pinInput.style.display = ""; pinCancelBtn.style.display = ""; };
        const handler = () => { restore(); pinOkBtn.removeEventListener("click", handler); pinModal.classList.add("hidden"); resolve(); };
        pinOkBtn.addEventListener("click", handler);
      });
    }
    function requirePin(reason: string): Promise<boolean> {
      if (!parentalLock || !parentalPin) return Promise.resolve(true);
      return askPin("PARENTAL LOCK", `Enter PIN to ${reason}`).then((entered) => {
        if (entered === null) return false;
        if (entered === parentalPin) return true;
        return showPinInfo("INCORRECT PIN", "The PIN you entered is wrong.").then(() => false);
      });
    }
    function setupParentalPin(): Promise<boolean> {
      return askPin("SET PARENTAL PIN", "Choose a new 4-digit PIN").then((a) => {
        if (a === null) return false;
        return askPin("CONFIRM PIN", "Re-enter your 4-digit PIN").then((b) => {
          if (b === null) return false;
          if (a !== b) return showPinInfo("PINS DO NOT MATCH", "Try setting your PIN again.").then(() => false);
          parentalPin = a; localStorage.setItem("neonParentalPin", parentalPin); return true;
        });
      });
    }
    function styleToggle(btn: HTMLElement, on: boolean) {
      btn.textContent = on ? "ON" : "OFF";
      btn.style.borderColor = on ? "#00ff88" : "#ff5555";
      btn.style.color = on ? "#00ff88" : "#ff5555";
      btn.style.textShadow = on ? "0 0 6px #00ff88" : "0 0 6px #ff5555";
      btn.style.boxShadow = on ? "0 0 14px rgba(0,255,136,0.5)" : "0 0 14px rgba(255,85,85,0.4)";
    }
    function refreshSettingsUI() {
      styleToggle(setMusicBtn, musicOn);
      styleToggle(setSoundBtn, soundOn);
      styleToggle(setVibrateBtn, vibrateOn);
      styleToggle(setAutoBtn, savedAuto);
      if (setLockBtn) styleToggle(setLockBtn, parentalLock);
      if (setChangePinBtn) { if (parentalLock) setChangePinBtn.classList.remove("hidden"); else setChangePinBtn.classList.add("hidden"); }
    }
    function openSettings() { startOverlay.classList.add("hidden"); settingsOverlay.classList.remove("hidden"); resetMsg.textContent = ""; refreshSettingsUI(); }
    function closeSettings() { settingsOverlay.classList.add("hidden"); startOverlay.classList.remove("hidden"); }
    $("settingsBtn")?.addEventListener("click", openSettings);
    $("settingsBackBtn")?.addEventListener("click", closeSettings);
    setMusicBtn.addEventListener("click", () => { toggleMusic(); refreshSettingsUI(); });
    setSoundBtn.addEventListener("click", () => {
      soundOn = !soundOn;
      localStorage.setItem("neonSound", soundOn ? "on" : "off");
      if (soundOn) playLaser();
      refreshSettingsUI();
    });
    setVibrateBtn.addEventListener("click", () => {
      vibrateOn = !vibrateOn;
      localStorage.setItem("neonVibrate", vibrateOn ? "on" : "off");
      if (vibrateOn) vibrate(30);
      refreshSettingsUI();
    });
    setAutoBtn.addEventListener("click", () => {
      const v = !savedAuto;
      autoFire = v; savedAuto = v;
      localStorage.setItem("neonAuto", v ? "on" : "off");
      if (autoFireEl) autoFireEl.checked = v;
      const aSt = $("autoStart") as HTMLInputElement | null; if (aSt) aSt.checked = v;
      refreshSettingsUI();
    });
    if (setLockBtn) setLockBtn.addEventListener("click", () => {
      if (!parentalLock) {
        setupParentalPin().then((ok) => {
          if (!ok) return;
          parentalLock = true; localStorage.setItem("neonParentalLock", "on");
          refreshSettingsUI(); refreshLockedUI();
          showPinInfo("PARENTAL LOCK ON", "Watch Ad is now blocked.");
        });
      } else {
        requirePin("turn off Parental Lock").then((ok) => {
          if (!ok) return;
          parentalLock = false; localStorage.setItem("neonParentalLock", "off");
          refreshSettingsUI(); refreshLockedUI();
        });
      }
    });
    if (setChangePinBtn) setChangePinBtn.addEventListener("click", () => {
      if (!parentalLock) { refreshSettingsUI(); return; }
      requirePin("change your PIN").then((ok) => {
        if (!ok) return;
        setupParentalPin().then((done) => { if (done) showPinInfo("PIN UPDATED", "Your new PIN has been saved."); });
      });
    });
    $("resetProgressBtn")?.addEventListener("click", () => {
      if (!confirm("Reset all progress? This will erase your high score, credits and unlocked ships.")) return;
      localStorage.removeItem("neonCredits");
      localStorage.removeItem("neonOwnedShips");
      localStorage.removeItem("neonCurrentShip");
      localStorage.removeItem("neonArcadeHigh");
      credits = 0;
      ownedShips = ["viper"];
      currentShipId = "viper";
      highScore = 0;
      updateCreditsUI();
      highStart.textContent = "0";
      resetMsg.textContent = "✔ PROGRESS RESET";
    });
    $("musicBtn")?.addEventListener("click", toggleMusic);
    document.getElementById("onlineBtn")?.addEventListener("click", openOnlineMenu);
    document.getElementById("quickPlayBtn")?.addEventListener("click", () => { quickPlay(); });
    document.getElementById("cancelQueueBtn")?.addEventListener("click", () => { cancelQueue(); });
    document.getElementById("onlineHostBtn")?.addEventListener("click", () => { hostGame(); });
    document.getElementById("onlineJoinBtn")?.addEventListener("click", () => {
      const inp = document.getElementById("onlineCodeInput") as HTMLInputElement | null;
      joinGame((inp?.value || "").trim().toUpperCase());
    });
    document.getElementById("onlineBackBtn")?.addEventListener("click", closeOnlineMenu);
    // Capture client local input for online mode
    canvas.addEventListener("pointermove", (e) => {
      if (onlineRole !== "client") return;
      const r = canvas.getBoundingClientRect();
      netLocalInput.x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    });
    canvas.addEventListener("pointerdown", (e) => {
      if (onlineRole !== "client") return;
      const r = canvas.getBoundingClientRect();
      netLocalInput.x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      netLocalInput.shoot = true;
    });
    // Online client: also drive netLocalInput.x with keyboard arrows so
    // joiners aren't forced to use the mouse.
    const clientKeyDx = 0.012;
    const onlineAutoFireInterval = window.setInterval(() => {
      if (onlineRole === "client" && state === "playing") {
        netLocalInput.shoot = true;
        if (keys["ArrowLeft"] || keys["KeyA"]) netLocalInput.x = Math.max(0, netLocalInput.x - clientKeyDx);
        if (keys["ArrowRight"] || keys["KeyD"]) netLocalInput.x = Math.min(1, netLocalInput.x + clientKeyDx);
      }
    }, 16);
    function syncAuto(v: boolean) {
      autoFire = v; savedAuto = v; localStorage.setItem("neonAuto", v ? "on" : "off");
      const a1 = document.getElementById("autofire") as HTMLInputElement | null;
      const a2 = document.getElementById("autoStart") as HTMLInputElement | null;
      if (a1) a1.checked = v; if (a2) a2.checked = v;
    }
    autoFireEl?.addEventListener("change", (e) => syncAuto((e.target as HTMLInputElement).checked));
    document.getElementById("autoStart")?.addEventListener("change", (e) => syncAuto((e.target as HTMLInputElement).checked));
    {
      const a1 = document.getElementById("autofire") as HTMLInputElement | null;
      const a2 = document.getElementById("autoStart") as HTMLInputElement | null;
      if (a1) a1.checked = savedAuto; if (a2) a2.checked = savedAuto;
    }
    updateMusicBtn();
    // start music on first user interaction
    const firstInteract = () => {
      initAudio(); if (musicOn) startMusic();
      document.removeEventListener("pointerdown", firstInteract);
      document.removeEventListener("keydown", firstInteract);
    };
    document.addEventListener("pointerdown", firstInteract);
    document.addEventListener("keydown", firstInteract);

    window.addEventListener("resize", resize);
    resize();
    highStart.textContent = String(highScore);
    updateCreditsUI();
    animFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animFrameId);
      clearInterval(onlineAutoFireInterval);
      teardownWS();
      stopMusic();
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("touchmove", onDocTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="game"
      style={{ display: "block", width: "100vw", height: "100vh", background: "transparent" }}
    />
  );
}
