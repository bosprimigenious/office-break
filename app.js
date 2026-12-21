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
    move: {
      bpm: 72,
      pad: [110, 164.81, 220],
      melody: [220, 261.63, 329.63, 293.66, 246.94, 220, 196, 220],
      bass: 55,
      master: 0.18,
      label: "110 Hz",
    },
    gaze: {
      bpm: 60,
      pad: [98, 146.83, 196],
      melody: [196, 0, 146.83, 0, 174.61, 0, 146.83, 0],
      bass: 49,
      master: 0.11,
      label: "98 Hz",
    },
    stretch: {
      bpm: 66,
      pad: [87.31, 130.81, 174.61],
      melody: [174.61, 196, 220, 196, 174.61, 164.81, 146.83, 174.61],
      bass: 43.65,
      master: 0.15,
      label: "87 Hz",
    },
  };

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
    bpm: 72,
    music: "move",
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
    filter.frequency.value = 1400;
    master.gain.value = 0.18;
    master.connect(filter).connect(ctx.destination);
    state.audio = { ctx, master, filter };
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
  }

  function startPad(frequencies) {
    stopPad();
    const { ctx, master } = state.audio;
    frequencies.forEach((frequency, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      osc.type = index === 0 ? "sine" : "triangle";
      osc.frequency.value = frequency;
      osc.detune.value = index === 2 ? 6 : index === 1 ? -4 : 0;
      gain.gain.value = index === 0 ? 0.05 : index === 1 ? 0.028 : 0.016;
      if (pan) {
        pan.pan.value = index === 0 ? 0 : index === 1 ? -0.25 : 0.25;
        osc.connect(gain).connect(pan).connect(master);
      } else {
        osc.connect(gain).connect(master);
      }
      osc.start();
      state.padNodes.push(osc);
    });
  }

  function playTone(time, frequency, duration, gainValue, type) {
    if (!frequency) {
      return;
    }
    const { ctx, master } = state.audio;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, time);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(gainValue, time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(gain).connect(master);
    osc.start(time);
    osc.stop(time + duration + 0.04);
  }

  function applyMusicMode(move) {
    const spec = MUSIC[move.music];
    state.bpm = spec.bpm;
    state.music = move.music;
    const modeLabel = move.music === "gaze" ? "look-away" : move.music;
    tempoReadout.textContent = `${spec.bpm} BPM · ${spec.label} · ${modeLabel}`;
    if (!state.audio) {
      return;
    }
    startPad(spec.pad);
    state.audio.master.gain.setTargetAtTime(spec.master, state.audio.ctx.currentTime, 0.08);
    state.audio.filter.frequency.setTargetAtTime(
      move.music === "gaze" ? 900 : move.music === "stretch" ? 1200 : 1500,
      state.audio.ctx.currentTime,
      0.1
    );
  }

  function scheduleBeat(time, beatIndex) {
    const spec = MUSIC[state.music];
    const accent = beatIndex % 4 === 0;
    const melodyNote = spec.melody[beatIndex % spec.melody.length];
    if (state.music === "gaze") {
      playTone(time, accent ? spec.pad[0] : 0, 0.42, 0.16, "sine");
      if (accent) {
        playTone(time, spec.melody[0], 0.8, 0.08, "sine");
      }
      return;
    }
    playTone(time, accent ? spec.bass : spec.pad[1], accent ? 0.28 : 0.16, accent ? 0.22 : 0.1, "sine");
    playTone(time, melodyNote, state.music === "stretch" ? 0.36 : 0.22, 0.09, "triangle");
    if (beatIndex % 2 === 1 && state.music === "move") {
      playTone(time, spec.pad[2], 0.08, 0.05, "sine");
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

  function bone(group, a, b, width, className) {
    group.appendChild(
      svgEl("line", {
        x1: a[0],
        y1: a[1],
        x2: b[0],
        y2: b[1],
        "stroke-width": width,
        "stroke-linecap": "round",
        class: className,
      })
    );
  }

  function joint(group, point, radius) {
    group.appendChild(svgEl("circle", { cx: point[0], cy: point[1], r: radius, class: "joint" }));
  }

  function sidePose(pose) {
    const sit = state.posture === "sit";
    const base = sit
      ? {
          head: [150, 72],
          neck: [146, 96],
          shoulder: [142, 118],
          hip: [128, 188],
          farKnee: [188, 194],
          farAnkle: [190, 306],
          farToe: [216, 312],
          knee: [200, 192],
          ankle: [202, 306],
          toe: [230, 312],
          farElbow: [150, 154],
          farWrist: [158, 188],
          elbow: [168, 150],
          wrist: [196, 168],
        }
      : {
          head: [176, 56],
          neck: [172, 82],
          shoulder: [168, 108],
          hip: [160, 176],
          farKnee: [154, 242],
          farAnkle: [152, 300],
          farToe: [176, 308],
          knee: [164, 242],
          ankle: [162, 300],
          toe: [188, 308],
          farElbow: [160, 154],
          farWrist: [158, 196],
          elbow: [176, 156],
          wrist: [174, 198],
        };

    if (pose === "shift-left" || pose === "shift-right") {
      const dx = pose === "shift-left" ? -8 : 8;
      Object.keys(base).forEach((key) => {
        base[key] = [base[key][0] + dx, base[key][1]];
      });
    }
    if (pose === "march-left" || pose === "march-right") {
      if (sit) {
        base.knee = [198, 164];
        base.ankle = [214, 214];
        base.toe = [236, 220];
      } else {
        base.knee = [190, 214];
        base.ankle = [176, 262];
        base.toe = [198, 268];
      }
    }
    if (pose === "ankle-up") {
      base.toe = [base.ankle[0] + 18, base.ankle[1] - 10];
    }
    if (pose === "ankle-down") {
      base.toe = [base.ankle[0] + 22, base.ankle[1] + 10];
    }
    return base;
  }

  function frontPose(pose) {
    const sit = state.posture === "sit";
    const base = sit
      ? {
          head: [140, 68],
          neck: [140, 94],
          shoulderL: [108, 116],
          shoulderR: [172, 116],
          hip: [140, 186],
          kneeL: [108, 202],
          kneeR: [172, 202],
          ankleL: [108, 300],
          ankleR: [172, 300],
          elbowL: [90, 156],
          elbowR: [190, 156],
          wristL: [90, 194],
          wristR: [190, 194],
        }
      : {
          head: [140, 56],
          neck: [140, 84],
          shoulderL: [108, 110],
          shoulderR: [172, 110],
          hip: [140, 176],
          kneeL: [122, 240],
          kneeR: [158, 240],
          ankleL: [122, 300],
          ankleR: [158, 300],
          elbowL: [90, 156],
          elbowR: [190, 156],
          wristL: [90, 198],
          wristR: [190, 198],
        };

    if (pose === "shrug-up" || pose === "shrug-hold") {
      base.shoulderL = [base.shoulderL[0], base.shoulderL[1] - 10];
      base.shoulderR = [base.shoulderR[0], base.shoulderR[1] - 10];
      base.elbowL = [base.elbowL[0], base.elbowL[1] - 8];
      base.elbowR = [base.elbowR[0], base.elbowR[1] - 8];
    }
    if (pose === "roll-back") {
      base.elbowL = [base.elbowL[0] - 8, base.elbowL[1] - 6];
      base.elbowR = [base.elbowR[0] + 8, base.elbowR[1] - 6];
    }
    if (pose === "roll-forward") {
      base.elbowL = [base.elbowL[0] + 6, base.elbowL[1] + 4];
      base.elbowR = [base.elbowR[0] - 6, base.elbowR[1] + 4];
    }
    if (pose === "glide") {
      base.head = [base.head[0], base.head[1] + 4];
      base.neck = [base.neck[0], base.neck[1] + 2];
    }
    if (pose === "chest") {
      base.elbowL = [78, base.shoulderL[1]];
      base.elbowR = [202, base.shoulderR[1]];
      base.wristL = [48, base.shoulderL[1] - 4];
      base.wristR = [232, base.shoulderR[1] - 4];
    }
    if (pose === "twist-left") {
      base.shoulderL = [base.shoulderL[0] - 10, base.shoulderL[1] + 4];
      base.shoulderR = [base.shoulderR[0] - 16, base.shoulderR[1] - 2];
      base.head = [base.head[0] - 10, base.head[1]];
    }
    if (pose === "twist-right") {
      base.shoulderR = [base.shoulderR[0] + 10, base.shoulderR[1] + 4];
      base.shoulderL = [base.shoulderL[0] + 16, base.shoulderL[1] - 2];
      base.head = [base.head[0] + 10, base.head[1]];
    }
    if (pose === "side-left" || pose === "side-right") {
      const dir = pose === "side-left" ? -1 : 1;
      base.head = [base.head[0] + dir * 12, base.head[1] + 4];
      base.shoulderL = [base.shoulderL[0] + dir * 8, base.shoulderL[1] - 18];
      base.shoulderR = [base.shoulderR[0] + dir * 8, base.shoulderR[1] - 18];
      base.elbowL = [base.shoulderL[0] - 4, base.shoulderL[1] - 28];
      base.elbowR = [base.shoulderR[0] + 4, base.shoulderR[1] - 28];
      base.wristL = [base.elbowL[0] - 2, base.elbowL[1] - 26];
      base.wristR = [base.elbowR[0] + 2, base.elbowR[1] - 26];
    }
    if (pose === "wrist-down") {
      base.wristL = [base.wristL[0] - 8, base.wristL[1] + 10];
      base.wristR = [base.wristR[0] + 8, base.wristR[1] + 10];
    }
    if (pose === "wrist-up") {
      base.wristL = [base.wristL[0] - 6, base.wristL[1] - 10];
      base.wristR = [base.wristR[0] + 6, base.wristR[1] - 10];
    }
    return base;
  }

  function drawSide(pose) {
    const p = sidePose(pose);
    clearGroup(sidePerson);
    bone(sidePerson, p.hip, p.farKnee, 13, "bone pants far");
    bone(sidePerson, p.farKnee, p.farAnkle, 12, "bone pants far");
    bone(sidePerson, p.farAnkle, p.farToe, 8, "bone shoe far");
    bone(sidePerson, p.shoulder, p.farElbow, 12, "bone shirt far");
    bone(sidePerson, p.farElbow, p.farWrist, 10, "bone skin far");
    bone(sidePerson, p.shoulder, p.hip, 28, "bone shirt");
    bone(sidePerson, p.neck, p.shoulder, 12, "bone skin");
    bone(sidePerson, p.hip, p.knee, 15, "bone pants");
    bone(sidePerson, p.knee, p.ankle, 13, "bone pants");
    bone(sidePerson, p.ankle, p.toe, 9, "bone shoe");
    bone(sidePerson, p.shoulder, p.elbow, 13, "bone shirt");
    bone(sidePerson, p.elbow, p.wrist, 11, "bone skin");
    sidePerson.appendChild(svgEl("circle", { cx: p.head[0], cy: p.head[1], r: 18, class: "head-fill" }));
    sidePerson.appendChild(svgEl("circle", { cx: p.head[0] + 10, cy: p.head[1] - 2, r: 2.1, class: "eye-fill" }));
    joint(sidePerson, p.knee, 4);
    joint(sidePerson, p.elbow, 3.5);
  }

  function drawFront(pose) {
    const p = frontPose(pose);
    clearGroup(frontPerson);
    bone(frontPerson, p.hip, p.kneeL, 16, "bone pants");
    bone(frontPerson, p.kneeL, p.ankleL, 14, "bone pants");
    bone(frontPerson, p.hip, p.kneeR, 16, "bone pants");
    bone(frontPerson, p.kneeR, p.ankleR, 14, "bone pants");
    bone(frontPerson, [p.ankleL[0] - 8, p.ankleL[1] + 6], [p.ankleL[0] + 10, p.ankleL[1] + 6], 8, "bone shoe");
    bone(frontPerson, [p.ankleR[0] - 8, p.ankleR[1] + 6], [p.ankleR[0] + 10, p.ankleR[1] + 6], 8, "bone shoe");
    bone(frontPerson, p.shoulderL, p.shoulderR, 26, "bone shirt");
    bone(frontPerson, p.neck, [p.hip[0], p.hip[1] - 10], 28, "bone shirt");
    bone(frontPerson, [p.hip[0] - 24, p.hip[1]], [p.hip[0] + 24, p.hip[1]], 16, "bone pants");
    frontPerson.appendChild(
      svgEl("circle", { cx: p.wristL[0], cy: p.wristL[1], r: 7, class: "head-fill" })
    );
    frontPerson.appendChild(
      svgEl("circle", { cx: p.wristR[0], cy: p.wristR[1], r: 7, class: "head-fill" })
    );
    bone(frontPerson, p.shoulderL, p.elbowL, 14, "bone shirt");
    bone(frontPerson, p.elbowL, p.wristL, 12, "bone skin");
    bone(frontPerson, p.shoulderR, p.elbowR, 14, "bone shirt");
    bone(frontPerson, p.elbowR, p.wristR, 12, "bone skin");
    bone(frontPerson, p.neck, [p.head[0], p.head[1] + 16], 12, "bone skin");
    frontPerson.appendChild(svgEl("circle", { cx: p.head[0], cy: p.head[1], r: 22, class: "head-fill" }));
    frontPerson.appendChild(svgEl("circle", { cx: p.head[0] - 7, cy: p.head[1] - 2, r: 2.2, class: "eye-fill" }));
    frontPerson.appendChild(svgEl("circle", { cx: p.head[0] + 7, cy: p.head[1] - 2, r: 2.2, class: "eye-fill" }));
    joint(frontPerson, p.kneeL, 4);
    joint(frontPerson, p.kneeR, 4);
    joint(frontPerson, p.elbowL, 3.5);
    joint(frontPerson, p.elbowR, 3.5);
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
        padHz: spec.pad[0],
        music: state.music,
        posture: state.posture,
        beatCount: state.beatCount,
        sessionMs: SESSION_MS,
        gazeAway: move.phase === "gaze",
        figureView: move.phase === "stretch" ? "front" : move.phase === "gaze" ? "none" : "side",
      };
    },
  };
})();
