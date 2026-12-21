(() => {
  const SESSION_MS = 180000;

  const MOVES = [
    {
      start: 0,
      end: 8000,
      phase: "move",
      pose: "ready",
      bpm: 72,
      music: "move",
      hold: "",
      source: "NHS sitting: stable chair, feet flat, knees near right angles. CCOHS: change position.",
      stand: "Stand tall beside the desk. Soften your knees. Let your arms hang.",
      sit: "Sit tall, feet flat, knees near right angles, away from the chair back.",
    },
    {
      start: 8000,
      end: 16000,
      phase: "move",
      pose: "shift-left",
      bpm: 72,
      music: "move",
      hold: "Hold 4 seconds, then change sides.",
      source: "BJSM 2015: standing still is not enough. Keep both feet supported.",
      stand: "Shift your weight onto the left foot. Keep both feet on the floor.",
      sit: "Shift your weight onto the left hip. Keep both feet flat.",
    },
    {
      start: 16000,
      end: 24000,
      phase: "move",
      pose: "shift-right",
      bpm: 72,
      music: "move",
      hold: "Hold 4 seconds, then return to center.",
      source: "Light postural change, not a workout.",
      stand: "Shift your weight onto the right foot. Keep both feet on the floor.",
      sit: "Shift your weight onto the right hip. Keep both feet flat.",
    },
    {
      start: 24000,
      end: 40000,
      phase: "move",
      pose: "march",
      bpm: 72,
      music: "move",
      hold: "Lift with control. NHS seated march uses a bent knee.",
      source: "NHS sitting exercises: hip marching. Hold the chair or desk if you need balance.",
      stand: "March in place. Lift one knee, set it down, then the other. Hold the desk if needed.",
      sit: "Seated march: lift the left knee, set it down, then the right. Hold the chair sides.",
    },
    {
      start: 40000,
      end: 52000,
      phase: "move",
      pose: "ankle",
      bpm: 72,
      music: "move",
      hold: "Point the toes, then draw them back. No bouncing.",
      source: "NHS ankle stretch and CCOHS ankle flex: improve ankle motion after sitting.",
      stand: "Hold the desk. Lift one heel, then point and flex the foot. Switch feet halfway.",
      sit: "Keep the knee bent. Point the toes away, then draw them back toward you. Switch feet halfway.",
    },
    {
      start: 52000,
      end: 72000,
      phase: "gaze",
      pose: "look-left",
      gaze: "Look far to the left",
      bpm: 60,
      music: "gaze",
      hold: "",
      source: "AAO 20-20-20: look at least 20 feet away for at least 20 seconds. Blink.",
      stand: "Turn your head left. Look at a far wall, window, or hallway. Blink.",
      sit: "Turn your head left. Look at a far wall, window, or hallway. Blink.",
    },
    {
      start: 72000,
      end: 92000,
      phase: "gaze",
      pose: "look-right",
      gaze: "Look far to the right",
      bpm: 60,
      music: "gaze",
      hold: "",
      source: "AAO: look up and away. CCOHS: focus on an object far away.",
      stand: "Turn your head right. Keep looking away from this screen. Blink.",
      sit: "Turn your head right. Keep looking away from this screen. Blink.",
    },
    {
      start: 92000,
      end: 112000,
      phase: "gaze",
      pose: "look-ahead",
      gaze: "Look far ahead, past the screen",
      bpm: 60,
      music: "gaze",
      hold: "",
      source: "AAO also advises blinking often; screen use lowers blink rate.",
      stand: "Look past the monitor at the farthest point in the room. Blink.",
      sit: "Look past the monitor at the farthest point in the room. Blink.",
    },
    {
      start: 112000,
      end: 122000,
      phase: "stretch",
      pose: "shrug",
      bpm: 66,
      music: "stretch",
      hold: "Raise, hold 3 to 5 seconds, then drop.",
      source: "CCOHS shoulder shrug: raise toward the ears, hold 3 to 5 seconds, relax. Repeat.",
      stand: "Raise your shoulders toward your ears. Hold 3 to 5 seconds, then drop them.",
      sit: "Raise your shoulders toward your ears. Hold 3 to 5 seconds, then drop them.",
    },
    {
      start: 122000,
      end: 132000,
      phase: "stretch",
      pose: "roll",
      bpm: 66,
      music: "stretch",
      hold: "Slow circles. Do not bounce.",
      source: "CCOHS shoulder roll: slowly roll backward, then forward.",
      stand: "Roll your shoulders backward in a slow circle, then forward.",
      sit: "Roll your shoulders backward in a slow circle, then forward.",
    },
    {
      start: 132000,
      end: 142000,
      phase: "stretch",
      pose: "glide",
      bpm: 66,
      music: "stretch",
      hold: "Hold about 5 seconds. Do not lift the chin.",
      source: "CCOHS head glide: sit or stand upright, glide the head straight back, chin level.",
      stand: "Keep your chin level. Glide your head straight back, as if making a gentle double chin.",
      sit: "Sit tall. Keep your chin level. Glide your head straight back.",
    },
    {
      start: 142000,
      end: 154000,
      phase: "stretch",
      pose: "chest",
      bpm: 66,
      music: "stretch",
      hold: "Hold 5 to 10 seconds.",
      source: "NHS chest stretch: sit or stand tall, open the arms, hold 5 to 10 seconds.",
      stand: "Open your arms to the sides. Ease the chest forward. Hold 5 to 10 seconds.",
      sit: "Sit away from the chair back. Open your arms and ease the chest forward. Hold.",
    },
    {
      start: 154000,
      end: 160000,
      phase: "stretch",
      pose: "twist-left",
      bpm: 66,
      music: "stretch",
      hold: "Hold about 5 seconds. Keep the hips still.",
      source: "NHS upper-body twist: cross the arms, turn the upper body, hold 5 seconds.",
      stand: "Cross your arms. Turn your upper body left. Keep your hips facing forward.",
      sit: "Feet flat. Cross your arms. Turn your upper body left. Keep the hips still.",
    },
    {
      start: 160000,
      end: 166000,
      phase: "stretch",
      pose: "twist-right",
      bpm: 66,
      music: "stretch",
      hold: "Hold about 5 seconds. Keep the hips still.",
      source: "NHS upper-body twist: repeat on the right side.",
      stand: "Turn your upper body right. Keep your hips facing forward. Hold 5 seconds.",
      sit: "Turn your upper body right. Keep your hips facing forward. Hold 5 seconds.",
    },
    {
      start: 166000,
      end: 174000,
      phase: "stretch",
      pose: "side",
      bpm: 66,
      music: "stretch",
      hold: "Lean only as far as is comfortable.",
      source: "CCOHS back and side stretch: arms overhead, lean gently left, then right.",
      stand: "Reach both arms up. Lean a little to the left, then to the right. Keep knees soft.",
      sit: "Reach both arms up. Lean a little to the left, then to the right. Keep feet flat.",
    },
    {
      start: 174000,
      end: 180000,
      phase: "stretch",
      pose: "wrist",
      bpm: 66,
      music: "stretch",
      hold: "Hold 3 to 5 seconds each way.",
      source: "CCOHS wrist: open hand, bend gently, hold 3 to 5 seconds. Mayo: no bouncing.",
      stand: "Open both hands. Gently bend each wrist down, then up. Then rest the arms.",
      sit: "Open both hands. Gently bend each wrist down, then up. Then rest the arms.",
    },
  ];

  const PHASE_META = {
    move: { label: "Activity 1 of 3", title: "Change position" },
    gaze: { label: "Activity 2 of 3", title: "Look far away" },
    stretch: { label: "Activity 3 of 3", title: "Desk stretches" },
  };

  const MUSIC = {
    move: { bpm: 68, master: 0.13, label: "soft pulse" },
    gaze: { bpm: 60, master: 0.08, label: "slow pad" },
    stretch: { bpm: 64, master: 0.11, label: "easy phrase" },
  };

  const CHORDS = [
    [130.81, 196.0, 261.63],
    [110.0, 164.81, 220.0],
    [87.31, 130.81, 174.61],
    [98.0, 146.83, 196.0],
  ];

  const MELODY = [261.63, 329.63, 392.0, 329.63, 293.66, 261.63, 246.94, 261.63];

  const homeScreen = document.getElementById("screen-home");
  const sessionScreen = document.getElementById("screen-session");
  const doneScreen = document.getElementById("screen-done");
  const startBtn = document.getElementById("start-btn");
  const pauseBtn = document.getElementById("pause-btn");
  const stopBtn = document.getElementById("stop-btn");
  const againBtn = document.getElementById("again-btn");
  const clockEl = document.getElementById("session-clock");
  const phaseLabel = document.getElementById("phase-label");
  const phaseTitle = document.getElementById("phase-title");
  const phaseCue = document.getElementById("phase-cue");
  const phaseSource = document.getElementById("phase-source");
  const holdLine = document.getElementById("hold-line");
  const beatRing = document.getElementById("beat-ring");
  const tempoReadout = document.getElementById("tempo-readout");
  const stage = document.getElementById("stage");
  const figureSide = document.getElementById("figure-side");
  const figureFront = document.getElementById("figure-front");
  const sidePerson = document.getElementById("side-person");
  const frontPerson = document.getElementById("front-person");
  const SVG_NS = "http://www.w3.org/2000/svg";
  const figureWrap = document.getElementById("figure-wrap");
  const gazeField = document.getElementById("gaze-field");
  const gazeDirection = document.getElementById("gaze-direction");
  const gazeHold = document.getElementById("gaze-hold");
  const doneSummary = document.getElementById("done-summary");

  const state = {
    running: false,
    paused: false,
    musicPlaying: false,
    posture: "stand",
    startedAt: 0,
    pausedAt: 0,
    pausedAccum: 0,
    elapsed: 0,
    moveIndex: -1,
    poseName: "ready",
    beatCount: 0,
    bpm: 68,
    music: "move",
    chordIndex: 0,
    audio: null,
    schedulerId: 0,
    rafId: 0,
    nextNoteTime: 0,
    padNodes: [],
  };

  function formatClock(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(total / 60);
    const seconds = String(total % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  function showScreen(name) {
    homeScreen.hidden = name !== "home";
    sessionScreen.hidden = name !== "session";
    doneScreen.hidden = name !== "done";
    clockEl.hidden = name !== "session";
  }

  function currentMove(elapsed) {
    return MOVES.find((move) => elapsed >= move.start && elapsed < move.end) || MOVES[MOVES.length - 1];
  }

  function selectedPosture() {
    const checked = document.querySelector('input[name="posture"]:checked');
    return checked ? checked.value : "stand";
  }

  function poseFor(move, elapsed) {
    const t = elapsed - move.start;
    if (move.pose === "march") {
      return state.beatCount % 2 === 0 ? "march-left" : "march-right";
    }
    if (move.pose === "ankle") {
      const cycle = t % 4000;
      return cycle < 2000 ? "ankle-up" : "ankle-down";
    }
    if (move.pose === "shrug") {
      const cycle = t % 8000;
      if (cycle < 2000) {
        return "shrug-up";
      }
      if (cycle < 6000) {
        return "shrug-hold";
      }
      return "ready";
    }
    if (move.pose === "roll") {
      return t < 5000 ? "roll-back" : "roll-forward";
    }
    if (move.pose === "side") {
      return t < 4000 ? "side-left" : "side-right";
    }
    if (move.pose === "wrist") {
      return t < 3000 ? "wrist-down" : "wrist-up";
    }
    return move.pose;
  }

  function ensureAudio() {
    if (state.audio) {
      return state.audio;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContextClass();
    const master = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1800;
    master.gain.value = 0.13;
    master.connect(filter).connect(ctx.destination);
    state.audio = { ctx, master, filter, padOsc: [], padGain: [] };
    return state.audio;
  }

  function stopPad() {
    state.padNodes.forEach((node) => {
      try {
        node.stop();
      } catch (error) {
        // Oscillators can only stop once.
      }
    });
    state.padNodes = [];
    if (state.audio) {
      state.audio.padOsc = [];
      state.audio.padGain = [];
    }
  }

  function currentChord() {
    return CHORDS[state.chordIndex % CHORDS.length];
  }

  function startPad() {
    stopPad();
    const { ctx, master } = state.audio;
    currentChord().forEach((frequency, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.034 : index === 1 ? 0.02 : 0.012;
      osc.connect(gain).connect(master);
      osc.start();
      state.padNodes.push(osc);
      state.audio.padOsc.push(osc);
      state.audio.padGain.push(gain);
    });
  }

  function setChord(index, time) {
    state.chordIndex = index % CHORDS.length;
    if (!state.audio || !state.audio.padOsc.length) {
      return;
    }
    currentChord().forEach((frequency, voice) => {
      state.audio.padOsc[voice].frequency.setTargetAtTime(frequency, time, 0.35);
    });
  }

  function playTone(time, frequency, duration, gainValue) {
    if (!frequency) {
      return;
    }
    const { ctx, master } = state.audio;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    const gain = ctx.createGain();
    osc.type = "sine";
    overtone.type = "sine";
    osc.frequency.setValueAtTime(frequency, time);
    overtone.frequency.setValueAtTime(frequency * 2, time);
    overtoneGain.gain.value = 0.18;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(gainValue, time + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(gain);
    overtone.connect(overtoneGain).connect(gain);
    gain.connect(master);
    osc.start(time);
    overtone.start(time);
    osc.stop(time + duration + 0.05);
    overtone.stop(time + duration + 0.05);
  }

  function applyMusicMode(move) {
    const spec = MUSIC[move.music];
    const modeChanged = state.music !== move.music;
    state.bpm = spec.bpm;
    state.music = move.music;
    tempoReadout.textContent = `${spec.bpm} BPM · ${spec.label}`;
    if (!state.audio) {
      return;
    }
    if (!state.audio.padOsc.length) {
      startPad();
    }
    state.audio.master.gain.setTargetAtTime(spec.master, state.audio.ctx.currentTime, 0.2);
    state.audio.filter.frequency.setTargetAtTime(
      move.music === "gaze" ? 1200 : 1800,
      state.audio.ctx.currentTime,
      0.25
    );
    if (modeChanged && move.music === "gaze") {
      setChord(0, state.audio.ctx.currentTime);
    }
  }

  function scheduleBeat(time, beatIndex) {
    if (beatIndex % 8 === 0) {
      setChord(Math.floor(beatIndex / 8), time);
    }
    if (state.music === "gaze") {
      if (beatIndex % 8 === 0) {
        playTone(time, 261.63, 2.4, 0.028);
      }
      return;
    }
    if (beatIndex % 2 === 0) {
      playTone(time, MELODY[(beatIndex / 2) % MELODY.length], 1.15, 0.038);
    }
  }

  function scheduler() {
    if (!state.running || state.paused || !state.audio) {
      return;
    }
    const { ctx } = state.audio;
    const beatSec = 60 / state.bpm;
    while (state.nextNoteTime < ctx.currentTime + 0.12) {
      scheduleBeat(state.nextNoteTime, state.beatCount);
      const delayMs = Math.max(0, (state.nextNoteTime - ctx.currentTime) * 1000);
      window.setTimeout(() => onBeat(), delayMs);
      state.nextNoteTime += beatSec;
      state.beatCount += 1;
    }
  }

  function onBeat() {
    if (!state.running || state.paused) {
      return;
    }
    beatRing.classList.add("pulse");
    window.setTimeout(() => beatRing.classList.remove("pulse"), 90);
    const move = currentMove(elapsedNow());
    if (move.pose === "march") {
      applyFigure(move, elapsedNow());
    }
  }

  function svgEl(name, attrs) {
    const node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach((key) => node.setAttribute(key, attrs[key]));
    return node;
  }

  function clearGroup(group) {
    while (group.firstChild) {
      group.removeChild(group.firstChild);
    }
  }

  function limb(group, a, b, width, className) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const length = Math.max(8, Math.hypot(dx, dy));
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    group.appendChild(
      svgEl("rect", {
        x: a[0],
        y: a[1] - width / 2,
        width: length,
        height: width,
        rx: width / 2,
        class: className,
        transform: `rotate(${angle} ${a[0]} ${a[1]})`,
      })
    );
  }

  function sidePose(pose) {
    const sit = state.posture === "sit";
    const base = sit
      ? {
          head: [138, 74],
          neck: [134, 98],
          shoulder: [130, 120],
          hip: [122, 192],
          farHip: [116, 194],
          farKnee: [186, 198],
          farAnkle: [188, 308],
          farHeel: [180, 318],
          farToe: [210, 318],
          knee: [198, 196],
          ankle: [200, 308],
          heel: [190, 318],
          toe: [224, 318],
          farElbow: [138, 156],
          farWrist: [156, 186],
          elbow: [150, 156],
          wrist: [172, 186],
        }
      : {
          head: [168, 66],
          neck: [164, 90],
          shoulder: [160, 112],
          hip: [156, 188],
          farHip: [150, 190],
          farKnee: [152, 252],
          farAnkle: [150, 310],
          farHeel: [142, 318],
          farToe: [170, 318],
          knee: [164, 252],
          ankle: [162, 310],
          heel: [152, 318],
          toe: [186, 318],
          farElbow: [154, 156],
          farWrist: [152, 196],
          elbow: [166, 156],
          wrist: [164, 198],
        };

    if (pose === "shift-left" || pose === "shift-right") {
      const dx = pose === "shift-left" ? -6 : 6;
      ["head", "neck", "shoulder", "hip", "farHip", "farElbow", "farWrist", "elbow", "wrist"].forEach((key) => {
        base[key] = [base[key][0] + dx, base[key][1]];
      });
      if (!sit) {
        base.hip = [base.hip[0] + dx, base.hip[1]];
      }
    }
    if (pose === "march-left" || pose === "march-right") {
      if (sit) {
        base.knee = [190, 168];
        base.ankle = [214, 214];
        base.heel = [206, 222];
        base.toe = [236, 220];
      } else {
        base.knee = [186, 214];
        base.ankle = [176, 262];
        base.heel = [168, 270];
        base.toe = [198, 268];
      }
    }
    if (pose === "ankle-up") {
      base.toe = [base.toe[0] - 4, 308];
    }
    if (pose === "ankle-down") {
      base.toe = [base.toe[0] + 4, 322];
      base.heel = [base.heel[0], 312];
    }
    return base;
  }

  function frontPose(pose) {
    const sit = state.posture === "sit";
    const base = sit
      ? {
          head: [140, 70],
          neck: [140, 96],
          shoulderL: [112, 118],
          shoulderR: [168, 118],
          hip: [140, 192],
          kneeL: [112, 206],
          kneeR: [168, 206],
          ankleL: [112, 308],
          ankleR: [168, 308],
          elbowL: [96, 156],
          elbowR: [184, 156],
          wristL: [100, 188],
          wristR: [180, 188],
        }
      : {
          head: [140, 58],
          neck: [140, 84],
          shoulderL: [110, 108],
          shoulderR: [170, 108],
          hip: [140, 176],
          kneeL: [122, 246],
          kneeR: [158, 246],
          ankleL: [122, 308],
          ankleR: [158, 308],
          elbowL: [96, 154],
          elbowR: [184, 154],
          wristL: [96, 196],
          wristR: [184, 196],
        };

    if (pose === "shrug-up" || pose === "shrug-hold") {
      base.shoulderL = [base.shoulderL[0], base.shoulderL[1] - 10];
      base.shoulderR = [base.shoulderR[0], base.shoulderR[1] - 10];
      base.elbowL = [base.elbowL[0], base.elbowL[1] - 8];
      base.elbowR = [base.elbowR[0], base.elbowR[1] - 8];
      base.wristL = [base.wristL[0], base.wristL[1] - 8];
      base.wristR = [base.wristR[0], base.wristR[1] - 8];
    }
    if (pose === "roll-back") {
      base.elbowL = [base.elbowL[0] - 8, base.elbowL[1] - 4];
      base.elbowR = [base.elbowR[0] + 8, base.elbowR[1] - 4];
    }
    if (pose === "roll-forward") {
      base.elbowL = [base.elbowL[0] + 6, base.elbowL[1] + 4];
      base.elbowR = [base.elbowR[0] - 6, base.elbowR[1] + 4];
    }
    if (pose === "glide") {
      base.head = [base.head[0], base.head[1] + 3];
    }
    if (pose === "chest") {
      base.elbowL = [78, base.shoulderL[1] + 2];
      base.elbowR = [202, base.shoulderR[1] + 2];
      base.wristL = [50, base.shoulderL[1]];
      base.wristR = [230, base.shoulderR[1]];
    }
    if (pose === "twist-left") {
      base.shoulderL = [base.shoulderL[0] - 8, base.shoulderL[1] + 2];
      base.shoulderR = [base.shoulderR[0] - 14, base.shoulderR[1]];
      base.head = [base.head[0] - 8, base.head[1]];
      base.elbowL = [base.elbowL[0] - 10, base.elbowL[1]];
      base.wristL = [base.wristL[0] - 8, base.wristL[1]];
    }
    if (pose === "twist-right") {
      base.shoulderR = [base.shoulderR[0] + 8, base.shoulderR[1] + 2];
      base.shoulderL = [base.shoulderL[0] + 14, base.shoulderL[1]];
      base.head = [base.head[0] + 8, base.head[1]];
      base.elbowR = [base.elbowR[0] + 10, base.elbowR[1]];
      base.wristR = [base.wristR[0] + 8, base.wristR[1]];
    }
    if (pose === "side-left" || pose === "side-right") {
      const dir = pose === "side-left" ? -1 : 1;
      base.head = [base.head[0] + dir * 10, base.head[1] + 2];
      base.shoulderL = [base.shoulderL[0] + dir * 6, base.shoulderL[1] - 8];
      base.shoulderR = [base.shoulderR[0] + dir * 6, base.shoulderR[1] - 8];
      base.elbowL = [base.shoulderL[0] - 2, base.shoulderL[1] - 28];
      base.elbowR = [base.shoulderR[0] + 2, base.shoulderR[1] - 28];
      base.wristL = [base.elbowL[0], base.elbowL[1] - 26];
      base.wristR = [base.elbowR[0], base.elbowR[1] - 26];
    }
    if (pose === "wrist-down") {
      base.wristL = [base.wristL[0] - 4, base.wristL[1] + 12];
      base.wristR = [base.wristR[0] + 4, base.wristR[1] + 12];
    }
    if (pose === "wrist-up") {
      base.wristL = [base.wristL[0] - 2, base.wristL[1] - 10];
      base.wristR = [base.wristR[0] + 2, base.wristR[1] - 10];
    }
    return base;
  }

  function drawFoot(group, heel, toe, far) {
    const x = Math.min(heel[0], toe[0]) - 2;
    const y = Math.min(heel[1], toe[1]) - 6;
    group.appendChild(
      svgEl("ellipse", {
        cx: (heel[0] + toe[0]) / 2,
        cy: 318,
        rx: Math.max(14, Math.abs(toe[0] - heel[0]) / 2 + 4),
        ry: 5,
        class: far ? "shoe-fill far" : "shoe-fill",
      })
    );
    return { x, y };
  }

  function drawSide(pose) {
    const p = sidePose(pose);
    clearGroup(sidePerson);
    limb(sidePerson, p.farHip, p.farKnee, 14, "limb pants far");
    limb(sidePerson, p.farKnee, p.farAnkle, 12, "limb pants far");
    drawFoot(sidePerson, p.farHeel, p.farToe, true);
    limb(sidePerson, p.shoulder, p.farElbow, 12, "limb shirt far");
    limb(sidePerson, p.farElbow, p.farWrist, 10, "limb skin far");
    sidePerson.appendChild(
      svgEl("path", {
        d: `M${p.shoulder[0] - 16} ${p.shoulder[1] - 4}
            C${p.shoulder[0] - 18} ${p.hip[1] - 20}, ${p.hip[0] - 16} ${p.hip[1] - 8}, ${p.hip[0] - 14} ${p.hip[1]}
            L${p.hip[0] + 16} ${p.hip[1]}
            C${p.hip[0] + 18} ${p.hip[1] - 18}, ${p.shoulder[0] + 16} ${p.shoulder[1] + 8}, ${p.shoulder[0] + 12} ${p.shoulder[1] - 6}
            Z`,
        class: "torso-fill",
      })
    );
    sidePerson.appendChild(
      svgEl("ellipse", {
        cx: p.hip[0],
        cy: p.hip[1] + 2,
        rx: 16,
        ry: 10,
        class: "pelvis-fill",
      })
    );
    limb(sidePerson, p.hip, p.knee, 17, "limb pants");
    limb(sidePerson, p.knee, p.ankle, 14, "limb pants");
    sidePerson.appendChild(svgEl("circle", { cx: p.knee[0], cy: p.knee[1], r: 7, class: "pelvis-fill" }));
    drawFoot(sidePerson, p.heel, p.toe, false);
    limb(sidePerson, p.shoulder, p.elbow, 13, "limb shirt");
    limb(sidePerson, p.elbow, p.wrist, 11, "limb skin");
    sidePerson.appendChild(svgEl("ellipse", { cx: p.wrist[0] + 4, cy: p.wrist[1] + 2, rx: 7, ry: 5, class: "hand-fill" }));
    sidePerson.appendChild(
      svgEl("rect", {
        x: p.neck[0] - 6,
        y: p.neck[1] - 8,
        width: 12,
        height: 18,
        rx: 5,
        class: "neck-fill",
      })
    );
    sidePerson.appendChild(svgEl("ellipse", { cx: p.head[0], cy: p.head[1], rx: 16, ry: 18, class: "head-fill" }));
    sidePerson.appendChild(svgEl("ellipse", { cx: p.head[0] - 12, cy: p.head[1] + 2, rx: 3.5, ry: 5, class: "head-fill" }));
    sidePerson.appendChild(svgEl("circle", { cx: p.head[0] + 8, cy: p.head[1] - 2, r: 2, class: "eye-fill" }));
    sidePerson.appendChild(
      svgEl("path", {
        d: `M${p.head[0] + 14} ${p.head[1] + 1} l7 3 h-7 z`,
        class: "nose-fill",
      })
    );
  }

  function drawFront(pose) {
    const p = frontPose(pose);
    const sit = state.posture === "sit";
    clearGroup(frontPerson);
    limb(frontPerson, [p.hip[0] - 12, p.hip[1]], p.kneeL, 15, "limb pants");
    limb(frontPerson, p.kneeL, p.ankleL, 13, "limb pants");
    limb(frontPerson, [p.hip[0] + 12, p.hip[1]], p.kneeR, 15, "limb pants");
    limb(frontPerson, p.kneeR, p.ankleR, 13, "limb pants");
    frontPerson.appendChild(svgEl("ellipse", { cx: p.ankleL[0], cy: 318, rx: 14, ry: 5, class: "shoe-fill" }));
    frontPerson.appendChild(svgEl("ellipse", { cx: p.ankleR[0], cy: 318, rx: 14, ry: 5, class: "shoe-fill" }));
    frontPerson.appendChild(
      svgEl("path", {
        d: `M${p.shoulderL[0]} ${p.shoulderL[1]}
            L${p.shoulderR[0]} ${p.shoulderR[1]}
            L${p.hip[0] + 22} ${p.hip[1] - 4}
            L${p.hip[0] - 22} ${p.hip[1] - 4}
            Z`,
        class: "torso-fill",
      })
    );
    frontPerson.appendChild(
      svgEl("ellipse", {
        cx: p.hip[0],
        cy: p.hip[1],
        rx: sit ? 26 : 22,
        ry: 11,
        class: "pelvis-fill",
      })
    );
    limb(frontPerson, p.shoulderL, p.elbowL, 13, "limb shirt");
    limb(frontPerson, p.elbowL, p.wristL, 11, "limb skin");
    limb(frontPerson, p.shoulderR, p.elbowR, 13, "limb shirt");
    limb(frontPerson, p.elbowR, p.wristR, 11, "limb skin");
    frontPerson.appendChild(svgEl("circle", { cx: p.wristL[0], cy: p.wristL[1], r: 7, class: "hand-fill" }));
    frontPerson.appendChild(svgEl("circle", { cx: p.wristR[0], cy: p.wristR[1], r: 7, class: "hand-fill" }));
    frontPerson.appendChild(
      svgEl("rect", {
        x: p.neck[0] - 7,
        y: p.neck[1] - 6,
        width: 14,
        height: 16,
        rx: 6,
        class: "neck-fill",
      })
    );
    frontPerson.appendChild(svgEl("ellipse", { cx: p.head[0], cy: p.head[1], rx: 20, ry: 22, class: "head-fill" }));
    frontPerson.appendChild(svgEl("circle", { cx: p.head[0] - 7, cy: p.head[1] - 2, r: 2.1, class: "eye-fill" }));
    frontPerson.appendChild(svgEl("circle", { cx: p.head[0] + 7, cy: p.head[1] - 2, r: 2.1, class: "eye-fill" }));
  }

  function applyFigure(move, elapsed) {
    const pose = poseFor(move, elapsed);
    state.poseName = pose;
    const gazing = move.phase === "gaze";
    const useFront = move.phase === "stretch";
    if (gazing || useFront) {
      figureSide.setAttribute("hidden", "");
    } else {
      figureSide.removeAttribute("hidden");
    }
    if (gazing || !useFront) {
      figureFront.setAttribute("hidden", "");
    } else {
      figureFront.removeAttribute("hidden");
    }
    const figure = useFront ? figureFront : figureSide;
    figure.setAttribute("class", `figure figure-${useFront ? "front" : "side"} pose-${pose} is-${state.posture}`);
    if (!gazing) {
      if (useFront) {
        drawFront(pose);
      } else {
        drawSide(pose);
      }
    }
  }

  function applyMove(move, elapsed) {
    const meta = PHASE_META[move.phase];
    phaseLabel.textContent = meta.label;
    phaseTitle.textContent = meta.title;
    phaseCue.textContent = state.posture === "sit" ? move.sit : move.stand;
    phaseSource.textContent = move.source;
    if (move.hold) {
      holdLine.hidden = false;
      holdLine.textContent = move.hold;
    } else {
      holdLine.hidden = true;
      holdLine.textContent = "";
    }
    applyFigure(move, elapsed);
    const gazing = move.phase === "gaze";
    gazeField.hidden = !gazing;
    figureWrap.hidden = gazing;
    stage.classList.toggle("gaze-mode", gazing);
    if (gazing) {
      gazeDirection.textContent = move.gaze;
      const remain = Math.max(0, Math.ceil((move.end - elapsed) / 1000));
      gazeHold.textContent = `Hold for ${remain} seconds`;
    }
    applyMusicMode(move);
  }

  function elapsedNow() {
    if (!state.running) {
      return state.elapsed;
    }
    if (state.paused) {
      return state.pausedAt - state.startedAt - state.pausedAccum;
    }
    return performance.now() - state.startedAt - state.pausedAccum;
  }

  function tick() {
    if (!state.running) {
      return;
    }
    state.elapsed = elapsedNow();
    clockEl.textContent = formatClock(SESSION_MS - state.elapsed);
    if (state.elapsed >= SESSION_MS) {
      finishSession(true);
      return;
    }
    const move = currentMove(state.elapsed);
    const index = MOVES.indexOf(move);
    if (index !== state.moveIndex) {
      state.moveIndex = index;
      applyMove(move, state.elapsed);
    } else {
      applyFigure(move, state.elapsed);
      if (move.phase === "gaze") {
        const remain = Math.max(0, Math.ceil((move.end - state.elapsed) / 1000));
        gazeHold.textContent = `Hold for ${remain} seconds`;
      }
    }
    state.rafId = window.requestAnimationFrame(tick);
  }

  async function startMusic() {
    const audio = ensureAudio();
    if (audio.ctx.state === "suspended") {
      await audio.ctx.resume();
    }
    state.beatCount = 0;
    state.chordIndex = 0;
    state.nextNoteTime = audio.ctx.currentTime + 0.05;
    state.musicPlaying = true;
    applyMusicMode(currentMove(state.elapsed));
    scheduler();
    state.schedulerId = window.setInterval(scheduler, 25);
  }

  function stopMusic() {
    state.musicPlaying = false;
    window.clearInterval(state.schedulerId);
    state.schedulerId = 0;
    stopPad();
    if (state.audio && state.audio.ctx.state === "running") {
      state.audio.master.gain.setTargetAtTime(0.0001, state.audio.ctx.currentTime, 0.03);
      window.setTimeout(() => {
        if (state.audio) {
          state.audio.master.gain.value = MUSIC[state.music].master;
        }
      }, 200);
    }
  }

  async function startSession() {
    state.posture = selectedPosture();
    state.running = true;
    state.paused = false;
    state.startedAt = performance.now();
    state.pausedAt = 0;
    state.pausedAccum = 0;
    state.elapsed = 0;
    state.moveIndex = -1;
    pauseBtn.textContent = "Pause";
    showScreen("session");
    clockEl.textContent = formatClock(SESSION_MS);
    applyMove(MOVES[0], 0);
    state.moveIndex = 0;
    await startMusic();
    state.rafId = window.requestAnimationFrame(tick);
  }

  function pauseSession() {
    if (!state.running) {
      return;
    }
    if (!state.paused) {
      state.paused = true;
      state.pausedAt = performance.now();
      pauseBtn.textContent = "Resume";
      stopMusic();
      return;
    }
    state.paused = false;
    state.pausedAccum += performance.now() - state.pausedAt;
    pauseBtn.textContent = "Pause";
    startMusic();
    state.rafId = window.requestAnimationFrame(tick);
  }

  function finishSession(completed) {
    const elapsed = Math.min(SESSION_MS, elapsedNow());
    state.running = false;
    state.paused = false;
    state.elapsed = elapsed;
    window.cancelAnimationFrame(state.rafId);
    stopMusic();
    showScreen(completed ? "done" : "home");
    if (completed) {
      const seconds = Math.round(elapsed / 1000);
      doneSummary.textContent = `You finished a ${seconds}-second ${state.posture === "sit" ? "seated" : "standing"} session: position change, distant looking, and desk stretches.`;
    }
  }

  startBtn.addEventListener("click", () => {
    startSession();
  });
  againBtn.addEventListener("click", () => {
    startSession();
  });
  pauseBtn.addEventListener("click", pauseSession);
  stopBtn.addEventListener("click", () => finishSession(false));

  window.OfficeBreak = {
    getState() {
      const move = currentMove(elapsedNow());
      const spec = MUSIC[state.music] || MUSIC.move;
      return {
        running: state.running,
        paused: state.paused,
        musicPlaying: state.musicPlaying,
        audioState: state.audio ? state.audio.ctx.state : "none",
        elapsedMs: Math.round(elapsedNow()),
        remainingMs: Math.max(0, SESSION_MS - elapsedNow()),
        phaseId: state.running || state.elapsed ? move.phase : null,
        pose: state.poseName,
        movePose: move.pose,
        bpm: state.bpm,
        chordRoot: currentChord()[0],
        music: state.music,
        musicLabel: spec.label,
        posture: state.posture,
        beatCount: state.beatCount,
        sessionMs: SESSION_MS,
        gazeAway: move.phase === "gaze",
        figureView: move.phase === "stretch" ? "front" : move.phase === "gaze" ? "none" : "side",
      };
    },
  };
})();
