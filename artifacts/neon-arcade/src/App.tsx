import NeonArcadeGame from "./NeonArcadeGame";

function App() {
  return (
    <>
      <NeonArcadeGame />

      <div id="soloHUD">
        <div id="hud">
          <div id="score">000000</div>
          <div id="topCenter">
            <div id="level">LVL 1</div>
          </div>
          <div id="lives">
            ♥♥♥♥♥<span style={{ opacity: 0.22 }}></span>
          </div>
        </div>
      </div>

      <div id="battleHUD" style={{ display: "none" }}>
        <div className="battle-panel battle-p1">
          <div className="bp-role">P1 ◀ WASD</div>
          <div id="p1Score">000000</div>
          <div id="p1Lives">♥♥♥♥♥</div>
        </div>
        <div className="battle-panel battle-p2">
          <div className="bp-role">ARROWS ▶ P2</div>
          <div id="p2Score">000000</div>
          <div id="p2Lives">♥♥♥♥♥</div>
        </div>
        <div id="arenaLevel" className="arena-level">LVL 1</div>
      </div>

      <div id="joyP1" className="joystick joy-p1 hidden"><div className="joy-knob"></div></div>
      <div id="joyP2" className="joystick joy-p2 hidden"><div className="joy-knob"></div></div>

      <div id="autoBar">
        <input type="checkbox" id="autofire" />
        <label htmlFor="autofire">AUTO-FIRE</label>
      </div>

      <div id="powerBar">
        <div id="powerFill"></div>
        <div id="powerText"></div>
      </div>

      <div id="pauseBtn">⏸</div>
      <div id="musicBtn" title="Toggle Music">♪</div>

      <div id="start" className="overlay">
        <h1 className="neon-title">
          NEON
          <br />
          ARCADE
          <br />
          BLASTER
        </h1>
        <div className="high">
          HIGH <span id="highScoreStart">0</span> &nbsp;|&nbsp; CREDITS{" "}
          <span id="creditsStart" style={{ color: "#ffdd33" }}>0</span>
        </div>
        <div className="mode-select">
          <button id="soloStartBtn" className="neon-btn">
            ▶ SOLO MISSION
          </button>
          <button id="battleStartBtn" className="neon-btn neon-btn-battle">
            ⚔ 2P BATTLE ARENA
          </button>
          <button id="onlineBtn" className="neon-btn" style={{ borderColor: "#00ff88", boxShadow: "0 0 18px #00ff88, inset 0 0 18px rgba(0,255,136,0.12)", textShadow: "0 0 8px #00ff88", color: "#00ff88" }}>
            🌐 ONLINE BATTLE
          </button>
          <button id="hangarBtn" className="neon-btn" style={{ borderColor: "#ffdd33", boxShadow: "0 0 18px #ffdd33, inset 0 0 18px rgba(255,221,51,0.12)", textShadow: "0 0 8px #ffdd33" }}>
            🛸 SHIP HANGAR
          </button>
          <button id="settingsBtn" className="neon-btn" style={{ borderColor: "#bbbbff", boxShadow: "0 0 18px #bbbbff, inset 0 0 18px rgba(187,187,255,0.12)", textShadow: "0 0 8px #bbbbff", color: "#ddddff" }}>
            ⚙ SETTINGS
          </button>
        </div>
        <div className="battle-hint">
          <p>SOLO: ARROWS/WASD + SPACE • DRAG TO MOVE</p>
          <p>BATTLE — P1: WASD+SPACE &nbsp;|&nbsp; P2: ARROWS+ENTER</p>
          <p>MOBILE BATTLE: LEFT JOYSTICK = P1 &nbsp;|&nbsp; RIGHT JOYSTICK = P2</p>
          <p>EARN 1 CREDIT PER 10 POINTS — UNLOCK SHIPS!</p>
        </div>
        <label className="auto-label">
          <input type="checkbox" id="autoStart" /> Auto-Fire (Solo)
        </label>
      </div>

      <div id="shipSelect" className="overlay hidden">
        <h1 className="neon-title" style={{ fontSize: "clamp(20px,6vw,46px)" }}>
          SHIP HANGAR
        </h1>
        <div className="high">
          CREDITS: <span id="creditsHangar" style={{ color: "#ffdd33" }}>0</span>
          {" | "}
          <span style={{ color: "#8ff" }}>OWNED <span id="ownedCount">1</span></span>
        </div>
        <div id="shipsGrid" className="ships-grid"></div>
        <div id="hangarPager" style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center", marginTop: 12, fontSize: 11, color: "#8ff" }}>
          <button id="pgPrev" className="neon-btn" style={{ fontSize: 11, padding: "8px 14px" }}>◀ PREV</button>
          <span id="pgLabel" style={{ minWidth: 110, textAlign: "center" }}>PAGE 1 · ∞</span>
          <button id="pgNext" className="neon-btn" style={{ fontSize: 11, padding: "8px 14px" }}>NEXT ▶</button>
          <button id="pgMine" className="neon-btn" style={{ fontSize: 10, padding: "8px 12px", borderColor: "#00ff88", color: "#00ff88" }}>MY TIER</button>
        </div>
        <button id="hangarBackBtn" className="neon-btn" style={{ marginTop: 16 }}>
          ◀ BACK
        </button>
      </div>

      <div id="onlineOv" className="overlay hidden">
        <h1 className="neon-title" style={{ fontSize: "clamp(20px,6vw,46px)", color: "#fff", textShadow: "0 0 8px #00ff88, 0 0 18px #00ff88, 0 0 36px #00ffff" }}>
          ONLINE BATTLE
        </h1>
        <div id="onlineMain">
          <button id="quickPlayBtn" className="neon-btn" style={{ borderColor: "#00ff88", color: "#00ff88", boxShadow: "0 0 22px #00ff88, inset 0 0 22px rgba(0,255,136,0.18)", textShadow: "0 0 8px #00ff88", marginTop: 16, fontSize: 14, padding: "16px 28px" }}>
            ⚡ QUICK PLAY
          </button>
          <div style={{ marginTop: 6, color: "#8ff", fontSize: 9 }}>Auto-match with anyone else looking for a game</div>
          <button id="cancelQueueBtn" className="neon-btn hidden" style={{ marginTop: 10, fontSize: 10, padding: "8px 16px" }}>
            ✕ CANCEL SEARCH
          </button>
          <div style={{ margin: "20px auto 8px", maxWidth: 340, borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: 14, color: "#888", fontSize: 8 }}>— OR PRIVATE GAME —</div>
          <button id="onlineHostBtn" className="neon-btn" style={{ fontSize: 10, padding: "8px 14px" }}>
            🏠 HOST PRIVATE ROOM
          </button>
          <div style={{ margin: "12px 0 6px", color: "#aaa", fontSize: 9 }}>JOIN BY CODE:</div>
          <input id="onlineCodeInput" type="text" maxLength={4} placeholder="CODE" style={{
            background: "rgba(0,0,0,0.6)", border: "2px solid #00ffff", color: "#00ffff",
            padding: "8px 12px", fontFamily: "inherit", fontSize: 18, textAlign: "center",
            letterSpacing: 4, width: 120, borderRadius: 8, textTransform: "uppercase",
            outline: "none", boxShadow: "0 0 12px rgba(0,255,255,0.4)"
          }} />
          <br />
          <button id="onlineJoinBtn" className="neon-btn" style={{ marginTop: 8, fontSize: 10, padding: "8px 14px" }}>
            ▶ JOIN
          </button>
        </div>
        <div id="onlineStatus" style={{ marginTop: 24, color: "#00ff88", fontSize: 11, minHeight: 20, textShadow: "0 0 6px #00ff88" }}></div>
        <div id="onlineRoomBox" className="hidden" style={{ marginTop: 12 }}>
          <div style={{ color: "#aaa", fontSize: 9 }}>SHARE THIS CODE:</div>
          <div id="onlineRoomCode" style={{ fontSize: 38, color: "#00ffff", letterSpacing: 8, textShadow: "0 0 14px #00ffff", margin: "8px 0" }}></div>
        </div>
        <button id="onlineBackBtn" className="neon-btn neon-btn-battle" style={{ marginTop: 18 }}>
          ◀ BACK
        </button>
        <p style={{ color: "#888", fontSize: 9, marginTop: 14, maxWidth: 320 }}>
          Host plays as CYAN (bottom). Joiner plays as MAGENTA (top). Auto-fire is on for online play.
        </p>
      </div>

      <div id="settings" className="overlay hidden">
        <h1 className="neon-title" style={{ fontSize: "clamp(20px,6vw,46px)" }}>SETTINGS</h1>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 18, width: "min(360px,90vw)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#aef", fontSize: 11 }}>♪ MUSIC</span>
            <button id="setMusicBtn" className="neon-btn" style={{ fontSize: 10, padding: "8px 16px", minWidth: 80 }}>ON</button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#aef", fontSize: 11 }}>🔊 SOUND FX</span>
            <button id="setSoundBtn" className="neon-btn" style={{ fontSize: 10, padding: "8px 16px", minWidth: 80 }}>ON</button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#aef", fontSize: 11 }}>📳 VIBRATION</span>
            <button id="setVibrateBtn" className="neon-btn" style={{ fontSize: 10, padding: "8px 16px", minWidth: 80 }}>ON</button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#aef", fontSize: 11 }}>🔫 AUTO-FIRE</span>
            <button id="setAutoBtn" className="neon-btn" style={{ fontSize: 10, padding: "8px 16px", minWidth: 80 }}>OFF</button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#aef", fontSize: 11 }}>🔒 PARENTAL LOCK</span>
            <button id="setLockBtn" className="neon-btn" style={{ fontSize: 10, padding: "8px 16px", minWidth: 80 }}>OFF</button>
          </div>
          <button id="setChangePinBtn" className="neon-btn hidden" style={{ fontSize: 10, padding: "8px 16px" }}>🔑 CHANGE PIN</button>
          <div style={{ fontSize: 8, color: "#889", textAlign: "center", lineHeight: 1.6, marginTop: -6 }}>
            Locks Watch Ad with a 4-digit PIN.
          </div>
          <button id="resetProgressBtn" className="neon-btn" style={{ marginTop: 12, borderColor: "#ff5555", color: "#ff5555", boxShadow: "0 0 14px rgba(255,85,85,0.5), inset 0 0 14px rgba(255,85,85,0.12)", textShadow: "0 0 6px #ff5555", fontSize: 10 }}>
            ⚠ RESET PROGRESS
          </button>
          <div id="resetMsg" style={{ minHeight: 14, fontSize: 9, color: "#ffdd33", textAlign: "center" }}></div>
        </div>
        <button id="settingsBackBtn" className="neon-btn" style={{ marginTop: 18 }}>◀ BACK</button>
      </div>

      <div id="pinModal" className="overlay hidden" style={{ zIndex: 9999, background: "rgba(0,0,8,0.92)" }}>
        <h1 className="neon-title" id="pinTitle" style={{ fontSize: "clamp(18px,5vw,32px)" }}>ENTER PIN</h1>
        <p id="pinSub" style={{ color: "#aef", fontSize: 11, margin: "8px 12px", textAlign: "center", maxWidth: 320 }}></p>
        <input id="pinInput" type="tel" inputMode="numeric" pattern="[0-9]*" maxLength={4} autoComplete="off"
          style={{ marginTop: 14, fontSize: 30, textAlign: "center", letterSpacing: 14, width: 200, padding: 10, background: "rgba(0,255,255,0.06)", border: "2px solid #00ffff", color: "#0ff", borderRadius: 8, outline: "none" }} />
        <div id="pinMsg" style={{ minHeight: 16, fontSize: 10, color: "#ff5555", marginTop: 10, textAlign: "center" }}></div>
        <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
          <button id="pinCancelBtn" className="neon-btn" style={{ padding: "10px 18px", borderColor: "#ff5555", color: "#ff5555", textShadow: "0 0 6px #ff5555", boxShadow: "0 0 14px rgba(255,85,85,0.5), inset 0 0 14px rgba(255,85,85,0.12)" }}>CANCEL</button>
          <button id="pinOkBtn" className="neon-btn" style={{ padding: "10px 18px" }}>OK</button>
        </div>
      </div>

      <div id="paused" className="overlay hidden">
        <h1>PAUSED</h1>
        <p>Press P or Tap to Resume</p>
        <button id="pausedMenuBtn" className="nbtn nbtn-m" style={{ marginTop: 18 }}>
          MAIN MENU
        </button>
      </div>

      <div id="gameover" className="overlay hidden">
        <h1>GAME OVER</h1>
        <div id="winnerText" className="winner-text"></div>
        <p>
          SCORE <span id="finalScore">0</span>
        </p>
        <p style={{ color: "#ffdd33", fontSize: 11 }}>
          + <span id="creditsEarned">0</span> CREDITS EARNED
        </p>
        <div className="high">
          BEST <span id="finalHigh">0</span>
        </div>
        <button
          id="continueBtn"
          className="neon-btn hidden"
          style={{
            marginTop: 14,
            borderColor: "#00ff88",
            color: "#00ff88",
            textShadow: "0 0 8px #00ff88",
            boxShadow: "0 0 16px rgba(0,255,136,0.5), inset 0 0 16px rgba(0,255,136,0.12)",
          }}
        >
          ▶ WATCH AD · CONTINUE
        </button>
        <button id="restartBtn" className="neon-btn" style={{ marginTop: 8 }}>
          RESTART
        </button>
        <button
          id="menuBtn"
          className="neon-btn neon-btn-battle"
          style={{ marginTop: 8 }}
        >
          MAIN MENU
        </button>
      </div>
    </>
  );
}

export default App;
