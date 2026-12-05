document.addEventListener("DOMContentLoaded", () => {
  let audioCtx = null;
  let sfxEnabled = true;

  function initAudio() {
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
    } catch (e) {}
  }

  document.addEventListener("click", initAudio, { once: true });

  function playKeyClick() {
    if (!sfxEnabled) return;
    initAudio();
    if (!audioCtx || audioCtx.state !== "running") return;

    const now = audioCtx.currentTime;
    const bufferSize = Math.floor(audioCtx.sampleRate * 0.025);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1100 + Math.random() * 500;
    filter.Q.value = 1.8;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);
  }

  function playCarriageDing() {
    if (!sfxEnabled) return;
    initAudio();
    if (!audioCtx || audioCtx.state !== "running") return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(2200, now);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.55);
  }

  function playPaperStamp() {
    if (!sfxEnabled) return;
    initAudio();
    if (!audioCtx || audioCtx.state !== "running") return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.12);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  const storyNodes = {
    start: {
      chapter: "CHAPTER I: THE WEARY MARCH TO DUST",
      location: "LOCATION: MARSHALL RESIDENCE, STRATFORD (1973)",
      imageLabel: "[MIRROR REFLECTION // 06:30 HRS]",
      paragraphs: [
        "Eden stood before the mirror, glaring at his likeness with an almost hostile grievance. He averted his gaze from the whole of his countenance, fixing instead upon the bruised, hollow shadows beneath his eyes. He tapped them with a frantic softness—a vain attempt to conjure away the months of accumulated stress that had worn his spirit to the bone.",
        "His dear wife called out to him fretfully, \"Honey, are you alright?\" He sighed wearily, washing his face before shaking his head. Not only were his colleagues belittling him for his complexion, despite his high rank, but the lack of cases was making his salary drop. Not to mention his pregnant wife.",
        "Margaret strode to the bathroom, her footsteps heavy with sudden purpose. She pressed her hands upon his tense shoulders, seeking to soothe the coiled tension within him. Eden exhaled a hollow, simulated smile. He leaned his frame against her, yet held back, keeping a cautious distance.",
        "\"It's going to be alright.\" She murmured."
      ],
      clue: "Personal Note: Margaret is expecting; finances are tight at the station.",
      choices: [
        { text: "Head into North Stratford Station for the morning shift →", next: "commissioner_office" }
      ]
    },

    commissioner_office: {
      chapter: "CHAPTER I: THE WEARY MARCH TO DUST",
      location: "LOCATION: NORTH STRATFORD STATION, E15",
      imageLabel: "[COMMISSIONER WILLIAMSON'S OFFICE]",
      paragraphs: [
        "The next morning, the station was suffocatingly damp, smelling of stale tobacco and floor wax. At his desk, Commissioner Williamson grumbled over the morning ledger, cursing the local street gangs and the brazen, long-haired youth who held the neighborhood in a state of perpetual lawlessness.",
        "Eden rapped carefully on the frosted glass before slipping inside. \"Morning, Chief. I need to talk to you about a raise.\"",
        "The Commissioner set his ceramic mug down with a heavy thud, leaving a dark ring on the laminate desk. His brow furrowed beneath a cloud of blue cigarette smoke. \"A bump in your paycheck, kid? What for? The little lady back home?\"",
        "Fortunately for Eden, he and the old man were locked into a tight comradery—bound by the grim secrets of the department. The raise was secured, though not without the predictable, bureaucratic friction."
      ],
      clue: "Dept. Record: Pay raise secured via Commissioner Frank Williamson.",
      choices: [
        { text: "Return to your desk and endure the shift →", next: "retirement_news" }
      ]
    },

    retirement_news: {
      chapter: "CHAPTER I: THE WEARY MARCH TO DUST",
      location: "LOCATION: BULLPEN, NORTH STRATFORD STATION",
      imageLabel: "[STATION BULLPEN // JULY 1973]",
      paragraphs: [
        "It felt like a descent into a fathomless gulf of despair, where the walls echoed with the hollow, ceaseless wailing of the damned. For Eden, the suffocating atmosphere of the station was magnified tenfold by the casual, venomous prejudice of his fellow officers. Every ticking second at his desk became an agonizing exercise in endurance, isolated in a hostile room where the bigotry cut deeper than the city's worst crimes.",
        "For Margaret and our child. He thought internally. He wasn't going to let racial prejudice get to him, even though most of his colleagues still treated him like he was no less of a man.",
        "After a few days, while he was in his office doing some paperwork, he heard loud chatter from outside his room.\n\"Commissioner, are you serious?! We're going to miss you!\" One officer teased.\n\"Oh, shut it. I'm getting too old for this.\" Frank said.",
        "Eden exited his office timidly and walked up to his old friend. \"You're... retiring?\"\nFrank's expression fell slightly and gave Eden a pat on the back. \"Yes, I have to. You'll do just fine.\" He reassured him.\nEden frowned and glanced at the oblivious officers. \"They treat me like naff here...\"\nHe offers him a small reassuring smile. \"That's why I'll be giving you a higher rank when I'm gone, and I'll be giving you someone to train with.\"",
        "Eden finally cracked a small yet genuine smile. He really owed Frank big time. \"You don't know how much this means to me...\"\nThe old man smiled and dusted Eden's shoulder before speaking. \"Monday next week, okay?\" Eden nodded and made a mental note."
      ],
      clue: "Personnel Update: Commissioner Frank retiring; Eden promised a promotion and a trainee.",
      choices: [
        { text: "Finish shift and drive home through East London →", next: "the_alley" }
      ]
    },

    the_alley: {
      chapter: "CHAPTER I: THE WEARY MARCH TO DUST",
      location: "LOCATION: BACK ALLEY OFF STRATFORD HIGH ST",
      imageLabel: "[ALLEYWAY SIGHTING // LATE EVENING]",
      paragraphs: [
        "By the end of his shift, he got out and into his car to drive home. On his way to the familiar road, something strange caught his eye. There was what seemed to be a shadowy figure crouched over a body.",
        "His instincts flared up and he got out of the car with his gun hooked on his belt. He turned on his flashlight and walked over to the alley. Once he approached, there seemed to be nothing, other than the stench of garbage and rusty railings. He walked deeper into the alley and was met with a dead end. He covered his nose with his jacket and went back to the car.",
        "I'm probably just seeing things... He pondered, then drove off."
      ],
      clue: "Anomaly #1: Shadowy figure seen crouched over a body in a dead-end alley—vanished without a trace.",
      choices: [
        { text: "Drive home to Margaret →", next: "home_tea" }
      ]
    },

    home_tea: {
      chapter: "CHAPTER I: THE WEARY MARCH TO DUST",
      location: "LOCATION: MARSHALL RESIDENCE",
      imageLabel: "[KITCHEN TABLE // LATE NIGHT]",
      paragraphs: [
        "He came home confused and watched as Margaret greeted him home with a kiss on the cheek. He relaxed and kissed her back. He told her about the surprising news of the commissioner retiring, his new rank, and the strange thing he saw in the alley. Margaret was particularly worried about the alley part.",
        "\"Are you sure no one was there?\" She probed in concern.\n\"I'll have to check the footage on my dash cam... I'm sure it was a person...\" Eden said as he sipped his tea. \"When is your next checkup?\" He said after a few seconds of silence, and placed his hand on top of hers.",
        "Margaret glanced at the calendar and flipped her hand to intertwine with his. \"Next week.\"\nHe handed her some pocket money and murmured. \"Do you want me to go with you?\"\nShe smiled softly and offered him a smile. \"It's fine. I can manage.\""
      ],
      choices: [
        { text: "Begin Chapter II: A Cataleptic Young Man →", next: "ch2_tube" }
      ]
    },

    ch2_tube: {
      chapter: "CHAPTER II: A CATALEPTIC YOUNG MAN",
      location: "LOCATION: STRATFORD UNDERGROUND / STATION ENTRANCE",
imageLabel: "[CENTRAL LINE TUBE // MONDAY MORNING]",
paragraphs: [
"A tall, young, and hollow-eyed man navigated his way through the tube with the most unenthusiastic expression on his face, glancing at his watch every five minutes. He bit the inside of his cheeks and took a glance over his resume settled in a folder on his lap. Once the train had stopped, he got up and made his way to the police station around the corner.",
"The young man walked into North Stratford Station with this strange, lifeless look on his face and asked for the Detective Lieutenant—Eden Marshall.",
"Officer Scott knocked on Eden's door and spoke out loudly. "Detective Marshall! What was your name?"\nThe young man muttered audibly in his heavy Russian brogue. "Martin Ostrovsky."\nThe officer knitted his eyebrows together and narrowed his eyes, trying and failing to decipher the young man's name. "Martin... Ost..." He began.\n"Ostrovsky, sir." Martin continued politely.\nEventually, he gave up and said to Eden. "The intern.""
],
clue: "New Intern: Martin Ostrovsky (Russian brogue, hollow-eyed, quiet).",
choices: [
{ text: "Invite Martin Ostrovsky into your office →", next: "ch2_office" }
]
},
ch2_office: {
chapter: "CHAPTER II: A CATALEPTIC YOUNG MAN",
location: "LOCATION: LT. MARSHALL'S OFFICE",
imageLabel: "[INTERN ORIENTATION]",
paragraphs: [
"The detective opened the door and scanned the intern up and down. He gave Officer Scott a curt nod as a dismissal and let Martin in. He watched the young man sit down on the chair in front of his desk and he brewed some coffee.",
""Thank you, Mr. Marshall." Martin said politely and shook Eden's outstretched hand.\n"No problem. Is this your first internship?" He said gruffly but not unkindly. Martin nodded while his eyes scanned Eden's office.\n"Do you have your resume?" He's a quiet one. Eden thought internally as he watched Martin take out his resume and placed it on his desk.",
"Following their conversation, Eden led him like a phantom through the labyrinthine corridors of the station. He was paraded before hollow-eyed companions of toil, each nodding in silent, ghostly greeting, before being delivered to his designated cubicle—a narrow, claustrophobic vault where his own thoughts would bury him alive."
],
choices: [
{ text: "Advance seven days forward →", next: "ch2_filing_room" }
]
},
ch2_filing_room: {
chapter: "CHAPTER II: A CATALEPTIC YOUNG MAN",
location: "LOCATION: BASEMENT FILING ARCHIVES",
imageLabel: "[ARCHIVE FOLDER // YEAR: 1841]",
paragraphs: [
"Seven agonizing days after their first meeting, Martin found himself trodding upon treacherous, brittle ice. The dual burdens of his monstrous workload and the impending torment of his board examinations pressed upon his mind like a leaden weight, threatening to shatter his fragile intellect. Between him and Eden, there existed a relation strained to the absolute precipice of ruin—a silent, festering antagonism that choked the very air between them.",
"As they stood shoulder to shoulder in the dim, flickering light of the filing room, the silence between them was no longer empty—it was a living, breathing malice, wound tight like a spring, waiting for the slightest misstep to snap and destroy them both.",
"Moments later of insufferable quietude, Martin noticed a case file that was marked unsolved. An unfathomable pull suddenly took over him, and he unclasped the folder. His eyes immediately darted to the date. This misdeed was a hundred thirty-two years ago.",
"He flipped the page and noticed how gruesome the crime was. Pictures of marred bodies were overflowing from the file. Grotesque daguerreotypes captured flesh torn by an almost artistic savagery. A cold dread crept into his very soul. The air grew heavy, thick with the phantom stench of ancient iron. He felt a creeping certainty that this malice had not withered, but sat waiting in the shadows."
],
clue: "Unsolved File (1841): Gruesome Victorian murders documented in grotesque daguerreotypes.",
choices: [
{ text: "Peek past Martin's shoulder at the photographs →", next: "ch2_cliffhanger" }
]
},
ch2_cliffhanger: {
chapter: "CHAPTER II: A CATALEPTIC YOUNG MAN",
location: "LOCATION: BASEMENT FILING ARCHIVES",
imageLabel: "[DAGUERREOTYPE EVIDENCE // MATCH CONFIRMED]",
paragraphs: [
"Eden peeked past Martin's shoulder and his eyebrows knit together.",
"One of the photographs caught a familiar sight. A shadowy figure that loomed over one of the bodies. The same figure he saw in the alley.",
"Their eyes met, and Eden felt a sudden shiver down his spine. The air around them had turned cold, despite it being in the middle of July."
],
clue: "CRITICAL MATCH: The shadowy figure in the 1841 daguerreotype is identical to the figure in the 1973 alley.",
choices: [
{ text: "[END OF CURRENT CHAPTER — AWAITING CHAPTER III]", next: "ch2_cliffhanger" }
]
}
};
let collectedClues = [];
let typingTimeout = null;
let isTyping = false;
let currentFullText = "";
let currentNode = null;
const chapterLabel = document.getElementById("chapter-label");
const locationLabel = document.getElementById("location-label");
const sceneImage = document.getElementById("scene-image");
const storyText = document.getElementById("story-text");
const skipHint = document.getElementById("skip-hint");
const choicesContainer = document.getElementById("choices-container");
const cluesList = document.getElementById("clues-list");
const restartBtn = document.getElementById("restart-btn");
const audioToggle = document.getElementById("audio-toggle");
if (audioToggle) {
audioToggle.addEventListener("click", () => {
sfxEnabled = !sfxEnabled;
audioToggle.textContent = sfxEnabled ? "🔊 SFX: ON" : "🔇 SFX: OFF";
if (sfxEnabled) {
initAudio();
playKeyClick();
}
});
}
storyText.addEventListener("click", () => {
if (isTyping) {
finishTypingImmediately();
}
});
function finishTypingImmediately() {
clearTimeout(typingTimeout);
isTyping = false;
storyText.textContent = currentFullText;
storyText.classList.remove("typing-cursor");
if (skipHint) skipHint.classList.remove("visible");
onTypingComplete();
}
function typeWriterEffect(text) {
clearTimeout(typingTimeout);
isTyping = true;
currentFullText = text;
storyText.textContent = "";
storyText.classList.add("typing-cursor");
if (skipHint) skipHint.classList.add("visible");
choicesContainer.innerHTML = "";
let index = 0;
const baseSpeed = 18;
function typeNextChar() {
if (index < text.length) {
const char = text.charAt(index);
storyText.textContent += char;
index++;
if (char !== " " && char !== "\n" && index % 2 === 0) {
playKeyClick();
}
if (char === "\n" && text.charAt(index) === "\n") {
playCarriageDing();
}
let delay = baseSpeed;
if (char === "." || char === "?" || char === "!") delay = 140;
else if (char === ",") delay = 70;
else if (char === "\n") delay = 180;
typingTimeout = setTimeout(typeNextChar, delay);
} else {
isTyping = false;
storyText.classList.remove("typing-cursor");
if (skipHint) skipHint.classList.remove("visible");
onTypingComplete();
}
}
typeNextChar();
}
function onTypingComplete() {
if (!currentNode) return;
if (currentNode.clue && !collectedClues.includes(currentNode.clue)) {
collectedClues.push(currentNode.clue);
playPaperStamp();
updateNotebook();
}
choicesContainer.innerHTML = "";
currentNode.choices.forEach(choice => {
const btn = document.createElement("button");
btn.className = "choice-btn";
btn.textContent = choice.text;
btn.onclick = () => {
initAudio();
playPaperStamp();
window.scrollTo({ top: 0, behavior: "smooth" });
renderNode(choice.next);
};
choicesContainer.appendChild(btn);
});
}
function renderNode(nodeKey) {
const node = storyNodes[nodeKey];
if (!node) return;
currentNode = node;
chapterLabel.textContent = node.chapter;
locationLabel.textContent = node.location;
sceneImage.innerHTML = <span>${node.imageLabel}</span>;
const combinedText = node.paragraphs.join("\n\n");
typeWriterEffect(combinedText);
}
function updateNotebook() {
cluesList.innerHTML = "";
if (collectedClues.length === 0) {
cluesList.innerHTML = <li class="empty-clue">No clues logged yet...</li>;
return;
}
collectedClues.forEach(clue => {
const li = document.createElement("li");
li.textContent = clue;
cluesList.appendChild(li);
});
}
if (restartBtn) {
restartBtn.addEventListener("click", () => {
initAudio();
playCarriageDing();
collectedClues = [];
updateNotebook();
renderNode("start");
});
}
renderNode("start");
});
