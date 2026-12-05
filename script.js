let audioCtx = null;
let sfxOn = true;
let timer = null;
let typing = false;
let fullText = "";
let current = null;
let clues = [];

const nodes = {
  start: {
    ch: "CHAPTER I: The Weary March To Dust",
    loc: "Marshall Residence",
    img: "[IMAGE LABEL]",
    text: "Write your first scene paragraph here.\n\nUse \\n\\n to separate paragraphs.",
    clue: "Optional clue added to the notebook (or delete this line).",
    choices: [
      { text: "Next scene button text →", next: "scene2" }
    ]
  },

  scene2: {
    ch: "CHAPTER II: A Cataleptic Young Man",
    loc: "Stratford Police Station",
    img: "[IMAGE LABEL]",
    text: "Proceed?",
    choices: [
      { text: "Yes →", next: "start" },
      { text: "No →", next: "start" }
    ]
  }
};


function clickSound(freq = 1200) {
  if (!sfxOn) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq + Math.random() * 300;
  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.03);
}

const el = id => document.getElementById(id);

function finish() {
  clearTimeout(timer);
  typing = false;
  el("story-text").textContent = fullText;
  el("story-text").classList.remove("typing-cursor");
  if (el("skip-hint")) el("skip-hint").classList.remove("visible");

  if (current.clue && !clues.includes(current.clue)) {
    clues.push(current.clue);
    el("clues-list").innerHTML = clues.map(c => `<li>${c}</li>`).join("");
  }

  el("choices-container").innerHTML = "";
  current.choices.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = c.text;
    btn.onclick = () => {
      clickSound(600);
      window.scrollTo({ top: 0, behavior: "smooth" });
      load(c.next);
    };
    el("choices-container").appendChild(btn);
  });
}

function load(key) {
  current = nodes[key];
  el("chapter-label").textContent = current.ch;
  el("location-label").textContent = current.loc;
  el("scene-image").innerHTML = `<span>${current.img}</span>`;
  el("choices-container").innerHTML = "";

  fullText = current.text;
  el("story-text").textContent = "";
  el("story-text").classList.add("typing-cursor");
  if (el("skip-hint")) el("skip-hint").classList.add("visible");

  typing = true;
  let i = 0;

  function step() {
    if (i < fullText.length) {
      el("story-text").textContent += fullText[i];
      if (fullText[i] !== " " && i % 2 === 0) clickSound();
      i++;
      timer = setTimeout(step, 18);
    } else {
      finish();
    }
  }
  step();
}

el("story-text").onclick = () => { if (typing) finish(); };

if (el("audio-toggle")) {
  el("audio-toggle").onclick = () => {
    sfxOn = !sfxOn;
    el("audio-toggle").textContent = sfxOn ? "🔊 SFX: ON" : "🔇 SFX: OFF";
    clickSound(800);
  };
}

el("restart-btn").onclick = () => {
  clues = [];
  el("clues-list").innerHTML = `<li class="empty-clue">No clues logged yet...</li>`;
  load("start");
};

load("start");
