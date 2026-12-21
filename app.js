(() => {
  const SESSION_MS = 180000;
  const BPM = 96;
  const BEAT_MS = 60000 / BPM;

  const PHASES = [
    {
      id: "hips",
      start: 0,
      end: 60000,
      label: "Activity 1 of 3",
      title: "Stand and move",
      cues: [
        "Stand up. Shift your weight to the left.",
        "Shift your weight to the right.",
        "Draw a slow circle with your hips.",
        "Loosen your shoulders and keep moving.",
      ],
    },
    {
      id: "gaze",
      start: 60000,
      end: 120000,
      label: "Activity 2 of 3",
      title: "Look far away",
      cues: [
        "Look at the glowing point. Let your eyes leave the desk.",
        "Find the next far point. Move your head, not only your eyes.",
      ],
    },
    {
      id: "arms",
      start: 120000,
      end: 180000,
      label: "Activity 3 of 3",
      title: "Stretch your arms",
      cues: [
        "Reach both arms up.",
        "Open your arms wide.",
        "Fold your arms across your chest, then open again.",
        "Circle your shoulders back with the beat.",
      ],
    },
  ];

  const GAZE_POINTS = [
    { x: 12, y: 16 },
    { x: 88, y: 18 },
    { x: 90, y: 78 },
    { x: 14, y: 80 },
    { x: 50, y: 12 },
    { x: 50, y: 84 },
    { x: 18, y: 48 },
    { x: 82, y: 50 },
  ];

  const ARM_POSES = ["reach-up", "open-wide", "fold", "open-wide"];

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
  const beatRing = document.getElementById("beat-ring");
  const hipsFigure = document.getElementById("hips-figure");
  const bodyShape = document.getElementById("body-shape");
  const gazeField = document.getElementById("gaze-field");
  const armsFigure = document.getElementById("arms-figure");
  const armPerson = document.getElementById("arm-person");
  const doneSummary = document.getElementById("done-summary");

  const state = {
    running: false,
    paused: false,
    musicPlaying: false,
    startedAt: 0,
    pausedAt: 0,
    pausedAccum: 0,
    elapsed: 0,
    phaseId: null,
    beatCount: 0,
    gazeIndex: 0,
    gazeFound: 0,
    audio: null,
    schedulerId: 0,
    rafId: 0,
    nextNoteTime: 0,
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

  function currentPhase(elapsed) {
    return PHASES.find((phase) => elapsed >= phase.start && elapsed < phase.end) || PHASES[2];
  }

  function ensureAudio() {
    if (state.audio) {
      return state.audio;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContextClass();
    const master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
    state.audio = { ctx, master };
    return state.audio;
  }

  function playTone(time, frequency, duration, gainValue, type) {
    const { ctx, master } = state.audio;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, time);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(gainValue, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(gain).connect(master);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }

  function playNoise(time, duration, gainValue) {
    const { ctx, master } = state.audio;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = buffer;
    filter.type = "highpass";
    filter.frequency.value = 1800;
    gain.gain.setValueAtTime(gainValue, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    source.connect(filter).connect(gain).connect(master);
    source.start(time);
    source.stop(time + duration + 0.02);
  }

  function scheduleBeat(time, beatIndex) {
    const accent = beatIndex % 4 === 0;
    playTone(time, accent ? 92 : 148, 0.16, accent ? 0.9 : 0.45, "sine");
    playNoise(time, 0.05, accent ? 0.18 : 0.1);
    if (beatIndex % 2 === 1) {
      playTone(time, 220, 0.08, 0.12, "triangle");
    }
  }

  function scheduler() {
    if (!state.running || state.paused || !state.audio) {
      return;
    }
    const { ctx } = state.audio;
    while (state.nextNoteTime < ctx.currentTime + 0.12) {
      scheduleBeat(state.nextNoteTime, state.beatCount);
      const delayMs = Math.max(0, (state.nextNoteTime - ctx.currentTime) * 1000);
      const beatNumber = state.beatCount;
      window.setTimeout(() => onBeat(beatNumber), delayMs);
      state.nextNoteTime += BEAT_MS / 1000;
      state.beatCount += 1;
    }
  }

  function onBeat(beatNumber) {
    if (!state.running || state.paused) {
      return;
    }
    beatRing.classList.add("pulse");
    window.setTimeout(() => beatRing.classList.remove("pulse"), 90);
    updateMotionCue(beatNumber);
  }

  function updateMotionCue(beatNumber) {
    const phase = currentPhase(state.elapsed);
    const cueIndex = Math.floor(beatNumber / 8) % phase.cues.length;
    phaseCue.textContent = phase.cues[cueIndex];

    if (phase.id === "hips") {
      const sway = beatNumber % 2 === 0 ? -18 : 18;
      const circle = beatNumber % 8 >= 4 ? 10 : 0;
      bodyShape.style.transform = `translateX(${sway}px) rotate(${sway / 6}deg) translateY(${circle}px)`;
    }

    if (phase.id === "arms") {
      armPerson.className = `arm-person ${ARM_POSES[Math.floor(beatNumber / 4) % ARM_POSES.length]}`;
    }
  }

  function renderGazeTargets() {
    gazeField.querySelectorAll(".gaze-target").forEach((node) => node.remove());
    GAZE_POINTS.forEach((point, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gaze-target";
      button.style.left = `${point.x}%`;
      button.style.top = `${point.y}%`;
      button.setAttribute("aria-label", `Distant point ${index + 1}`);
      button.addEventListener("click", () => markGazeFound(index));
      gazeField.appendChild(button);
    });
    highlightGazeTarget();
  }

  function highlightGazeTarget() {
    const buttons = [...gazeField.querySelectorAll(".gaze-target")];
    buttons.forEach((button, index) => {
      button.classList.toggle("active", index === state.gazeIndex);
    });
  }

  function markGazeFound(index) {
    if (state.phaseId !== "gaze" || index !== state.gazeIndex) {
      return;
    }
    const buttons = [...gazeField.querySelectorAll(".gaze-target")];
    buttons[index].classList.add("found");
    state.gazeFound += 1;
    state.gazeIndex = (state.gazeIndex + 1) % GAZE_POINTS.length;
    highlightGazeTarget();
  }

  function setPhaseView(phase) {
    hipsFigure.hidden = phase.id !== "hips";
    gazeField.hidden = phase.id !== "gaze";
    armsFigure.hidden = phase.id !== "arms";
    phaseLabel.textContent = phase.label;
    phaseTitle.textContent = phase.title;
    phaseCue.textContent = phase.cues[0];
    if (phase.id === "gaze" && state.phaseId !== "gaze") {
      state.gazeIndex = 0;
      renderGazeTargets();
    }
    if (phase.id === "arms") {
      armPerson.className = "arm-person reach-up";
    }
    if (phase.id === "hips") {
      bodyShape.style.transform = "translateX(-18px) rotate(-3deg)";
    }
    state.phaseId = phase.id;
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
    const remaining = SESSION_MS - state.elapsed;
    clockEl.textContent = formatClock(remaining);

    if (state.elapsed >= SESSION_MS) {
      finishSession(true);
      return;
    }

    const phase = currentPhase(state.elapsed);
    if (phase.id !== state.phaseId) {
      setPhaseView(phase);
    }

    if (phase.id === "gaze") {
      const gazeElapsed = state.elapsed - phase.start;
      const autoIndex = Math.min(
        GAZE_POINTS.length - 1,
        Math.floor(gazeElapsed / 7500)
      );
      if (autoIndex > state.gazeIndex) {
        state.gazeIndex = autoIndex;
        highlightGazeTarget();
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
    scheduler();
    state.schedulerId = window.setInterval(scheduler, 25);
  }

  function stopMusic() {
    state.musicPlaying = false;
    window.clearInterval(state.schedulerId);
    state.schedulerId = 0;
    if (state.audio && state.audio.ctx.state === "running") {
      state.audio.master.gain.setTargetAtTime(0.0001, state.audio.ctx.currentTime, 0.03);
      window.setTimeout(() => {
        if (state.audio) {
          state.audio.master.gain.value = 0.22;
        }
      }, 200);
    }
  }

  async function startSession() {
    state.running = true;
    state.paused = false;
    state.startedAt = performance.now();
    state.pausedAt = 0;
    state.pausedAccum = 0;
    state.elapsed = 0;
    state.phaseId = null;
    state.gazeFound = 0;
    pauseBtn.textContent = "Pause";
    showScreen("session");
    clockEl.textContent = formatClock(SESSION_MS);
    setPhaseView(PHASES[0]);
    phaseCue.textContent = PHASES[0].cues[0];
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
      doneSummary.textContent = `You finished a ${seconds}-second session: hips and body, distant looking, and arm stretches. Targets found: ${state.gazeFound}.`;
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
      return {
        running: state.running,
        paused: state.paused,
        musicPlaying: state.musicPlaying,
        audioState: state.audio ? state.audio.ctx.state : "none",
        elapsedMs: Math.round(elapsedNow()),
        remainingMs: Math.max(0, SESSION_MS - elapsedNow()),
        phaseId: state.phaseId,
        beatCount: state.beatCount,
        gazeFound: state.gazeFound,
        sessionMs: SESSION_MS,
        bpm: BPM,
      };
    },
  };
})();
