// ==========================================
// STORY DATA & PLACEHOLDERS
// Edit the text, clues, and choices below!
// ==========================================
const storyNodes = {
  start: {
    chapter: "[CHAPTER I: THE RAIN-SOAKED DESK]",
    location: "[OFFICE - 11:45 PM]",
    imageText: "[PLACEHOLDER: Moody 1974 detective office with venetian blinds]",
    text: `November 1974. The radiator hisses like an angry alley cat while neon light bleeds through the venetian blinds.\n\nA rotary phone rings on your desk. On the blotter sits [PLACEHOLDER ITEM: e.g., a matchbook from The Blue Velvet Lounge] and an unsigned envelope.\n\nWhat is your move, Detective?`,
    clue: null,
    choices: [
      { text: "1. Answer the ringing rotary phone.", nextNode: "phoneCall" },
      { text: "2. Open the unsigned envelope first.", nextNode: "openEnvelope" }
    ]
  },

  phoneCall: {
    chapter: "[CHAPTER I: A VOICE IN THE STATIC]",
    location: "[OFFICE - 11:47 PM]",
    imageText: "[PLACEHOLDER: Close-up of a black 1970s rotary telephone]",
    text: `You pick up the heavy receiver. Rain crackles on the payphone line on the other end.\n\n"[PLACEHOLDER DIALOGUE: 'Listen closely, Detective. Don't trust the precinct captain. Meet me at Pier 9 before midnight.']"\n\nThe line goes dead.`,
    clue: "Mysterious Caller: Warned not to trust the Captain.",
    choices: [
      { text: "1. Head straight to [Pier 9] in your sedan.", nextNode: "endingGood" },
      { text: "2. Go back and inspect the unsigned envelope.", nextNode: "openEnvelope" }
    ]
  },

  openEnvelope: {
    chapter: "[CHAPTER I: PAPER TRAIL]",
    location: "[OFFICE - 11:48 PM]",
    imageText: "[PLACEHOLDER: Polaroid photo and torn matchbook on wooden desk]",
    text: `You slice open the envelope with your letter opener. Inside is a grainy Polaroid of [PLACEHOLDER SUSPECT NAME] standing outside [THE BLUE VELVET LOUNGE] at 2:00 AM.\n\nWritten on the back in red ink: "[PLACEHOLDER CLUE MESSAGE]"`,
    clue: "Polaroid Photo: Suspect spotted at The Blue Velvet Lounge.",
    choices: [
      { text: "1. Drive to [The Blue Velvet Lounge] to question the bartender.", nextNode: "loungeScene" },
      { text: "2. Head to [Pier 9] instead.", nextNode: "endingGood" }
    ]
  },

  loungeScene: {
    chapter: "[CHAPTER II: SMOKE & MIRRORS]",
    location: "[THE BLUE VELVET LOUNGE]",
    imageText: "[PLACEHOLDER: Dimly lit 70s jazz bar with red leather booths]",
    text: `Jazz hums from a jukebox in the corner. The bartender wipes a glass and eyes your trench coat.\n\n"[PLACEHOLDER BARTENDER LINE: 'I don't talk to cops... unless they're buying.']"\n\nYou spot a familiar figure slipping out the back alley door.`,
    clue: "Witness Lead: Suspect fled through the back alley.",
    choices: [
      { text: "1. Chase the figure into the dark alley.", nextNode: "endingBad" },
      { text: "2. Restart and review your clues.", nextNode: "start" }
    ]
  },

  endingGood: {
    chapter: "[CASE UPDATE: LEAD CONFIRMED]",
    location: "[PIER 9 - MIDNIGHT]",
    imageText: "[PLACEHOLDER: Foggy 1970s waterfront pier under streetlamp]",
    text: `You arrive at Pier 9 just as the fog rolls in off the harbor. Waiting under a flickering streetlamp is your informant, holding the missing ledger.\n\n[PLACEHOLDER ENDING TEXT: Write your victory or next-chapter cliffhanger here.]\n\n— END OF DEMO —`,
    clue: "Case Breakthrough: Recovered the missing ledger at Pier 9.",
    choices: [
      { text: "↺ Play Again from the Beginning", nextNode: "start" }
    ]
  },

  endingBad: {
    chapter: "[CASE CLOSED: COLD TRAIL]",
    location: "[BACK ALLEY - 1:15 AM]",
    imageText: "[PLACEHOLDER: Rain-slicked brick alley with a dropped fedora]",
    text: `You round the corner into the alley—too late. Only a tire screech echoes down the wet asphalt.\n\n[PLACEHOLDER ENDING TEXT: Write your alternate ending or game-over scene here.]\n\n— END OF DEMO —`,
    clue: null,
    choices: [
      { text: "↺ Reopen Case & Try Another Path", nextNode: "start" }
    ]
  }
};

// ==========================================
// GAME ENGINE LOGIC
// ==========================================
let collectedClues = [];
let typingTimer = null;

const storyTextEl = document.getElementById("story-text");
const choicesEl = document.getElementById("choices-container");
const chapterEl = document.getElementById("chapter-label");
const locationEl = document.getElementById("location-label");
const imageEl = document.getElementById("scene-image");
const cluesListEl = document.getElementById("clues-list");
const restartBtn = document.getElementById("restart-btn");

function renderNode(nodeKey) {
  const node = storyNodes[nodeKey];
  if (!node) return;

  // Update headers & image placeholder
  chapterEl.textContent = node.chapter;
  locationEl.textContent = node.location;
  imageEl.innerHTML = `<span>${node.imageText}</span>`;

  // Log clue if present and not already collected
  if (node.clue && !collectedClues.includes(node.clue)) {
    collectedClues.push(node.clue);
    updateCluesUI();
  }

  // Clear previous choices & type out text
  choicesEl.innerHTML = "";
  typeWriterEffect(node.text, () => {
    node.choices.forEach(choice => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.textContent = choice.text;
      btn.onclick = () => renderNode(choice.nextNode);
      choicesEl.appendChild(btn);
    });
  });
}

function typeWriterEffect(text, onComplete) {
  clearInterval(typingTimer);
  storyTextEl.textContent = "";
  let i = 0;

  typingTimer = setInterval(() => {
    storyTextEl.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(typingTimer);
      if (onComplete) onComplete();
    }
  }, 15); // Typing speed in milliseconds
}

function updateCluesUI() {
  cluesListEl.innerHTML = "";
  if (collectedClues.length === 0) {
    cluesListEl.innerHTML = `<li class="empty-clue">No clues logged yet...</li>`;
    return;
  }
  collectedClues.forEach(clue => {
    const li = document.createElement("li");
    li.textContent = `• ${clue}`;
    cluesListEl.appendChild(li);
  });
}

restartBtn.addEventListener("click", () => {
  collectedClues = [];
  updateCluesUI();
  renderNode("start");
});

// Start the story
renderNode("start");
