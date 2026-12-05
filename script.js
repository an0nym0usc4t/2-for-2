let audioCtx = null;
let sfxOn = true;
let timer = null;
let typing = false;
let fullText = "";
let current = null;
let clues = [];

const nodes = {
  start: {
    ch: "CHAPTER I: THE WEARY MARCH TO DUST",
    loc: "MARSHALL RESIDENCE, E15 (1973)",
    img: "[MIRROR REFLECTION // 06:30 HRS]",
    text: "Eden stood before the mirror, glaring at his likeness with an almost hostile grievance. He averted his gaze from the whole of his countenance, fixing instead upon the bruised, hollow shadows beneath his eyes. He tapped them with a frantic softness—a vain attempt to conjure away the months of accumulated stress that had worn his spirit to the bone.\n\nHis dear wife called out to him fretfully, \"Honey, are you alright?\" He sighed wearily, washing his face before shaking his head. Not only were his colleagues belittling him for his complexion, despite his high rank, but the lack of cases was making his salary drop. Not to mention his pregnant wife.\n\nMargaret strode to the bathroom, her footsteps heavy with sudden purpose. She pressed her hands upon his tense shoulders, seeking to soothe the coiled tension within him. Eden exhaled a hollow, simulated smile. He leaned his frame against her, yet held back, keeping a cautious distance.\n\n\"It's going to be alright.\" She murmured.",
    clue: "Margaret is expecting; finances are tight at the station.",
    nextText: "Head into North Stratford Station →",
    next: "office"
  },
  office: {
    ch: "CHAPTER I: THE WEARY MARCH TO DUST",
    loc: "18 WEST HAM LANE, E15 4SG",
    img: "[COMMISSIONER WILLIAMSON'S OFFICE]",
    text: "The next morning, the station was suffocatingly damp, smelling of stale tobacco and floor wax. At his desk, Commissioner Williamson grumbled over the morning ledger, cursing the local street gangs and the brazen, long-haired youth who held the neighborhood in a state of perpetual lawlessness.\n\nEden rapped carefully on the frosted glass before slipping inside. \"Morning, Chief. I need to talk to you about a raise.\"\n\nThe Commissioner set his ceramic mug down with a heavy thud, leaving a dark ring on the laminate desk. His brow furrowed beneath a cloud of blue cigarette smoke. \"A bump in your paycheck, kid? What for? The little lady back home?\"\n\nFortunately for Eden, he and the old man were locked into a tight comradery—bound by the grim secrets of the department. The raise was secured, though not without the predictable, bureaucratic friction.",
    clue: "Pay raise secured via Commissioner Frank Williamson.",
    nextText: "Return to your desk →",
    next: "retire"
  },
  retire: {
    ch: "CHAPTER I: THE WEARY MARCH TO DUST",
    loc: "BULLPEN, STRATFORD STATION",
    img: "[STATION BULLPEN // JULY 1973]",
    text: "It felt like a descent into a fathomless gulf of despair, where the walls echoed with the hollow, ceaseless wailing of the damned. For Eden, the suffocating atmosphere of the station was magnified tenfold by the casual, venomous prejudice of his fellow officers. Every ticking second at his desk became an agonizing exercise in endurance, isolated in a hostile room where the bigotry cut deeper than the city's worst crimes.\n\nFor Margaret and our child. He thought internally. He wasn't going to let racial prejudice get to him, even though most of his colleagues still treated him like he was no less of a man.\n\nAfter a few days, while he was in his office doing some paperwork, he heard loud chatter from outside his room.\n\"Commissioner, are you serious?! We're going to miss you!\" One officer teased.\n\"Oh, shut it. I'm getting too old for this.\" Frank said.\n\nEden exited his office timidly and walked up to his old friend. \"You're... retiring?\"\nFrank's expression fell slightly and gave Eden a pat on the back. \"Yes, I have to. You'll do just fine.\" He reassured him.\nEden frowned and glanced at the oblivious officers. \"They treat me like naff here...\"\nHe offers him a small reassuring smile. \"That's why I'll be giving you a higher rank when I'm gone, and I'll be giving you someone to train with.\"\n\nEden finally cracked a small yet genuine smile. He really owed Frank big time. \"You don't know how much this means to me...\"\nThe old man smiled and dusted Eden's shoulder before speaking. \"Monday next week, okay?\" Eden nodded and made a mental note.",
    clue: "Frank is retiring; Eden promised a promotion and a trainee.",
    nextText: "Drive home after shift →",
    next: "alley"
  },
  alley: {
    ch: "CHAPTER I: THE WEARY MARCH TO DUST",
    loc: "BACK ALLEY OFF STRATFORD HIGH ST",
    img: "[ALLEYWAY SIGHTING // LATE EVENING]",
    text: "By the end of his shift, he got out and into his car to drive home. On his way to the familiar road, something strange caught his eye. There was what seemed to be a shadowy figure crouched over a body.\n\nHis instincts flared up and he got out of the car with his gun hooked on his belt. He turned on his flashlight and walked over to the alley. Once he approached, there seemed to be nothing, other than the stench of garbage and rusty railings. He walked deeper into the alley and was met with a dead end. He covered his nose with his jacket and went back to the car.\n\nI'm probably just seeing things... He pondered, then drove off.",
    clue: "Shadowy figure seen crouched over a body in a dead-end alley—vanished.",
    nextText: "Arrive home to Margaret →",
    next: "home"
  },
  home: {
    ch: "CHAPTER I: THE WEARY MARCH TO DUST",
    loc: "MARSHALL RESIDENCE",
    img: "[KITCHEN TABLE // LATE NIGHT]",
    text: "He came home confused and watched as Margaret greeted him home with a kiss on the cheek. He relaxed and kissed her back. He told her about the surprising news of the commissioner retiring, his new rank, and the strange thing he saw in the alley. Margaret was particularly worried about the alley part.\n\n\"Are you sure no one was there?\" She probed in concern.\n\"I'll have to check the footage on my dash cam... I'm sure it was a person...\" Eden said as he sipped his tea. \"When is your next checkup?\" He said after a few seconds of silence, and placed his hand on top of hers.\n\nMargaret glanced at the calendar and flipped her hand to intertwine with his. \"Next week.\"\nHe handed her some pocket money and murmured. \"Do you want me to go with you?\"\nShe smiled softly and offered him a smile. \"It's fine. I can manage.\"",
    nextText: "Begin Chapter II: A Cataleptic Young Man →",
    next: "ch2_1"
  },
  ch2_1: {
    ch: "CHAPTER II: A CATALEPTIC YOUNG MAN",
    loc: "STRATFORD STATION, E15",
    img: "[MONDAY MORNING // ARRIVAL]",
    text: "A tall, young, and hollow-eyed man navigated his way through the tube with the most unenthusiastic expression on his face, glancing at his watch every five minutes. He bit the inside of his cheeks and took a glance over his resume settled in a folder on his lap. Once the train had stopped, he got up and made his way to the police station around the corner.\n\nThe young man walked into North Stratford Station with this strange, lifeless look on his face and asked for the Detective Lieutenant—Eden Marshall.\n\nOfficer Scott knocked on Eden's door and spoke out loudly. \"Detective Marshall! What was your name?\"\nThe young man muttered audibly in his heavy Russian brogue. \"Martin Ostrovsky.\"\nThe officer knitted his eyebrows together and narrowed his eyes, trying and failing to decipher the young man's name. \"Martin... Ost...\" He began.\n\"Ostrovsky, sir.\" Martin continued politely.\nEventually, he gave up and said to Eden. \"The intern.\"",
    clue: "New Intern: Martin Ostrovsky (Russian brogue, hollow-eyed).",
    nextText: "Let Martin into your office →",
    next: "ch2_2"
  },
  ch2_2: {
    ch: "CHAPTER II: A CATALEPTIC YOUNG MAN",
    loc: "LT. MARSHALL'S OFFICE",
    img: "[INTERN ORIENTATION]",
    text: "The detective opened the door and scanned the intern up and down. He gave Officer Scott a curt nod as a dismissal and let Martin in. He watched the young man sit down on the chair in front of his desk and he brewed some coffee.\n\n\"Thank you, Mr. Marshall.\" Martin said politely and shook Eden's outstretched hand.\n\"No problem. Is this your first internship?\" He said gruffly but not unkindly. Martin nodded while his eyes scanned Eden's office.\n\"Do you have your resume?\" He's a quiet one. Eden thought internally as he watched Martin take out his resume and placed it on his desk.\n\nFollowing their conversation, Eden led him like a phantom through the labyrinthine corridors of the station. He was paraded before hollow-eyed companions of toil, each nodding in silent, ghostly greeting, before being delivered to his designated cubicle—a narrow, claustrophobic vault where his own thoughts would bury him alive.",
    nextText: "Seven days later in the filing room →",
    next: "ch2_3"
  },
  ch2_3: {
    ch: "CHAPTER II: A CATALEPTIC YOUNG MAN",
    loc: "BASEMENT FILING ARCHIVES",
    img: "[ARCHIVE FOLDER // YEAR: 1841]",
text: "Seven agonizing days after their first meeting, Martin found himself trodding upon treacherous, brittle ice. The dual burdens of his monstrous workload and the impending torment of his board examinations pressed upon his mind like a leaden weight, threatening to shatter his fragile intellect. Between him and Eden, there existed a relation strained to the absolute precipice of ruin—a silent, festering antagonism that choked the very air between them.\n\nAs they stood shoulder to shoulder in the dim, flickering light of the filing room, the silence between them was no longer empty—it was a living, breathing malice, wound tight like a spring, waiting for the slightest misstep to snap and destroy them both.\n\nMoments later of insufferable quietude, Martin noticed a case file that was marked unsolved. An unfathomable pull suddenly took over him, and he unclasped the folder. His eyes immediately darted to the date. This misdeed was a hundred thirty-two years ago.\n\nHe flipped the page and noticed how gruesome the crime was. Pictures of marred bodies were overflowing from the file. Grotesque daguerreotypes captured flesh torn by an almost artistic savagery. A cold dread crept into his very soul. The air grew heavy, thick with the phantom stench of ancient iron. He felt a creeping certainty that this malice had not withered, but sat waiting in the shadows.",
clue: "Unsolved File (1841): Gruesome murders in grotesque daguerreotypes.",
nextText: "Look over Martin's shoulder →",
next: "ch2_4"
},
ch2_4: {
ch: "CHAPTER II: A CATALEPTIC YOUNG MAN",
loc: "BASEMENT FILING ARCHIVES",
img: "[DAGUERREOTYPE // MATCH CONFIRMED]",
text: "Eden peeked past Martin's shoulder and his eyebrows knit together.\n\nOne of the photographs caught a familiar sight. A shadowy figure that loomed over one of the bodies. The same figure he saw in the alley.\n\nTheir eyes met, and Eden felt a sudden shiver down his spine. The air around them had turned cold, despite it being in the middle of July.",
clue: "CRITICAL MATCH: Shadowy figure in 1841 photo matches 1973 alley.",
nextText: "[END OF CHAPTER II — AWAITING CHAPTER III]",
next: "ch2_4"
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
el("clues-list").innerHTML = clues.map(c => <li>${c}</li>).join("");
}
const btn = document.createElement("button");
btn.className = "choice-btn";
btn.textContent = current.nextText;
btn.onclick = () => {
clickSound(600);
window.scrollTo({ top: 0, behavior: "smooth" });
load(current.next);
};
el("choices-container").innerHTML = "";
el("choices-container").appendChild(btn);
}
function load(key) {
current = nodes[key];
el("chapter-label").textContent = current.ch;
el("location-label").textContent = current.loc;
el("scene-image").innerHTML = <span>${current.img}</span>;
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
el("clues-list").innerHTML = <li class="empty-clue">No clues logged yet...</li>;
load("start");
};
load("start");
