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

      <div id="start" className="overlay">
        <h1 className="neon-title">
          NEON
          <br />
          ARCADE
          <br />
          BLASTER
        </h1>
        <div className="high">
          HIGH SCORE <span id="highScoreStart">0</span>
        </div>
        <div className="mode-select">
          <button id="soloStartBtn" className="neon-btn">
            ▶ SOLO MISSION
          </button>
          <button id="battleStartBtn" className="neon-btn neon-btn-battle">
            ⚔ 2P BATTLE ARENA
          </button>
        </div>
        <div className="battle-hint">
          <p>SOLO: ARROWS/WASD + SPACE • DRAG TO MOVE</p>
          <p>BATTLE — P1: WASD+SPACE &nbsp;|&nbsp; P2: ARROWS+ENTER</p>
          <p>SHOOT ENEMIES AND EACH OTHER TO WIN!</p>
        </div>
        <label className="auto-label">
          <input type="checkbox" id="autoStart" /> Auto-Fire (Solo)
        </label>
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
        <div className="high">
          BEST <span id="finalHigh">0</span>
        </div>
        <button id="restartBtn" className="neon-btn" style={{ marginTop: 16 }}>
          PLAY AGAIN
        </button>
        <button
          id="menuBtn"
          className="neon-btn neon-btn-battle"
          style={{ marginTop: 10 }}
        >
          MAIN MENU
        </button>
      </div>
    </>
  );
}

export default App;
