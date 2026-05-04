import NeonArcadeGame from "./NeonArcadeGame";

function App() {
  return (
    <>
      <NeonArcadeGame />

      <div id="soloHUD">
        <div id="hud">
          <div id="score">000000</div>
          <div id="topCenter">
            <div id="autoWrap">
              <input type="checkbox" id="autofire" />
              <label htmlFor="autofire">AUTO</label>
            </div>
            <div id="level">LVL 1</div>
          </div>
          <div id="lives">
            ♥♥♥<span style={{ opacity: 0.22 }}></span>
          </div>
        </div>
        <div id="powerBar">
          <div id="powerFill"></div>
          <div id="powerText"></div>
        </div>
      </div>

      <div id="battleHUD" style={{ display: "none" }}>
        <div className="battle-panel battle-p1">
          <div>P1 ◀ WASD</div>
          <div id="p1Score">000000</div>
          <div id="p1Lives">♥♥♥</div>
        </div>
        <div className="battle-panel battle-p2">
          <div>ARROWS ▶ P2</div>
          <div id="p2Score">000000</div>
          <div id="p2Lives">♥♥♥</div>
        </div>
        <div id="arenaLevel" className="arena-level">LVL 1</div>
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
          <button id="hangarBtn" className="neon-btn" style={{ borderColor: "#ffdd33", boxShadow: "0 0 18px #ffdd33, inset 0 0 18px rgba(255,221,51,0.12)", textShadow: "0 0 8px #ffdd33" }}>
            🛸 SHIP HANGAR
          </button>
        </div>
        <div className="battle-hint">
          <p>SOLO: ARROWS/WASD + SPACE • DRAG TO MOVE</p>
          <p>BATTLE — P1: WASD+SPACE &nbsp;|&nbsp; P2: ARROWS+ENTER</p>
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
        </div>
        <div id="shipsGrid" className="ships-grid"></div>
        <button id="hangarBackBtn" className="neon-btn" style={{ marginTop: 16 }}>
          ◀ BACK
        </button>
      </div>

      <div id="paused" className="overlay hidden">
        <h1>PAUSED</h1>
        <p>Press P or Tap to Resume</p>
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
        <button id="restartBtn" className="neon-btn" style={{ marginTop: 14 }}>
          PLAY AGAIN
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
