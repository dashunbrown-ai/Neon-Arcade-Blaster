import NeonArcadeGame from "./NeonArcadeGame";

function App() {
  return (
    <>
      <NeonArcadeGame />

      <div id="hud">
        <div id="score">000000</div>
        <div id="topCenter">
          <div id="autoWrap">
            <input type="checkbox" id="autofire" />
            <label htmlFor="autofire">AUTO</label>
          </div>
          <div id="level">LVL 1</div>
        </div>
        <div id="lives">♥♥♥<span style={{ opacity: 0.22 }}></span></div>
      </div>

      <div id="powerBar">
        <div id="powerFill"></div>
        <div id="powerText"></div>
      </div>
      <div id="pauseBtn">⏸</div>

      <div id="start" className="overlay">
        <h1 className="neon-title">NEON<br />ARCADE<br />BLASTER</h1>
        <div className="high">HIGH SCORE <span id="highScoreStart">0</span></div>
        <div className="instructions">
          <p>DESKTOP: ← → / A D MOVE • SPACE SHOOT • P PAUSE</p>
          <p>MOBILE: DRAG ANYWHERE TO MOVE • TAP UPPER SCREEN TO SHOOT</p>
          <p>DESTROY WAVES • GRAB POWER-UPS • SURVIVE</p>
        </div>
        <button id="startBtn" className="neon-btn">TAP TO START</button>
        <label className="auto-label">
          <input type="checkbox" id="autoStart" /> Enable Auto-Fire
        </label>
      </div>

      <div id="paused" className="overlay hidden">
        <h1>PAUSED</h1>
        <p>Press P or Tap to Resume</p>
      </div>

      <div id="gameover" className="overlay hidden">
        <h1>GAME OVER</h1>
        <p>SCORE <span id="finalScore">0</span></p>
        <div className="high">BEST <span id="finalHigh">0</span></div>
        <button id="restartBtn" className="neon-btn">PLAY AGAIN</button>
      </div>
    </>
  );
}

export default App;
