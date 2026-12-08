const possibleChords = [
    {
        name: "C Major",
        notes: ["C", "E", "G"]
    },
    {
        name: "C Minor",
        notes: ["C", "Eb", "G"]
    },
    {
        name: "A Major",
        notes: ["A", "C#", "E"]
    },
    {
        name: "A Minor",
        notes: ["A", "C", "E"]
    },
    {
        name: "G Major",
        notes: ["G", "B", "D"]
    },
    {
        name: "G Minor",
        notes: ["G", "Bb", "D"]
    },
    {
        name: "D Major",
        notes: ["D", "F#", "A"]
    },
    {
        name: "D Minor",
        notes: ["D", "F", "A"]
    },
    {
        name: "E Major",
        notes: ["E", "G#", "B"]
    },
    {
        name: "E Minor",
        notes: ["E", "G", "B"]
    },
    {
        name: "B Major",
        notes: ["B", "D#", "F#"]
    },
    {
        name: "B Minor",
        notes: ["B", "D", "F#"]
    },
    {
        name: "F Major",
        notes: ["F", "A", "C"]
    },
    {
        name: "F Minor",
        notes: ["F", "Ab", "C"]
    }

];

const allNotes = [
    "C", "C#", "D", "D#",
    "E", "F", "F#", "G",
    "G#", "A", "A#", "B"
];

const noteValues = {

    "C": 0,
    "B#": 0,

    "C#": 1,
    "Db": 1,

    "D": 2,

    "D#": 3,
    "Eb": 3,

    "E": 4,
    "Fb": 4,

    "F": 5,
    "E#": 5,

    "F#": 6,
    "Gb": 6,

    "G": 7,

    "G#": 8,
    "Ab": 8,

    "A": 9,

    "A#": 10,
    "Bb": 10,

    "B": 11,
    "Cb": 11

};

let remainingChords = [];
let currentChord = null;
let selectedNotes = new Set();
let roundLocked = false;

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const startButton = document.getElementById("start-button");
const exitButton = document.getElementById("exit-button");

const playAgainButton = document.getElementById("play-again-button");
const endExitButton = document.getElementById("end-exit-button");

const chordName = document.getElementById("chord-name");
const notesContainer = document.getElementById("notes-container");
const progressDisplay = document.getElementById("progress");

function shuffleChords(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let randomIndex = Math.floor(Math.random() * (i + 1));
        [array[i], array[randomIndex]] =
        [array[randomIndex], array[i]];
    }

}

function prepareGame() {
    remainingChords = [...possibleChords];
    shuffleChords(remainingChords);

}

allNotes.forEach(note => {
    const noteButton = document.createElement("button");
    noteButton.textContent = note;
    noteButton.dataset.note = note;
    noteButton.addEventListener("click", () => {
        checkNote(note, noteButton);
    });
    notesContainer.appendChild(noteButton);

});

function nextChord() {
    if (remainingChords.length === 0) {
        finishGame();
        return;

    }
    currentChord = remainingChords.pop();
    selectedNotes.clear();
    roundLocked = false;
    chordName.textContent = currentChord.name;
    const currentNumber =
        possibleChords.length - remainingChords.length;
    progressDisplay.textContent =
        (`${currentNumber} / ${possibleChords.length}`);
    const allButtons = notesContainer.querySelectorAll("button");
    allButtons.forEach(button => {
        button.classList.remove("correct");
        button.classList.remove("wrong");

    });

}

function checkNote(note, button) {
    if (roundLocked) {
        return;
    }
    const selectedValue = noteValues[note];
    if (selectedNotes.has(selectedValue)) {
        return;
    }
    const isCorrect = currentChord.notes.some(chordNote => {
        return noteValues[chordNote] === selectedValue;

    });
    if (isCorrect) {
        selectedNotes.add(selectedValue);
        button.classList.add("correct");
        if (selectedNotes.size === currentChord.notes.length) {
            roundLocked = true;
            setTimeout(() => {
                nextChord();
            }, 500);

        }
    } else {
        button.classList.add("wrong");
        setTimeout(() => {
            button.classList.remove("wrong");
        }, 500);

    }

}

function startGame() {
    prepareGame();
    startScreen.hidden = true;
    endScreen.hidden = true;
    gameScreen.hidden = false;
    nextChord();

}

function finishGame() {
    gameScreen.hidden = true;
    endScreen.hidden = false;

}

function returnToStart() {
    gameScreen.hidden = true;
    endScreen.hidden = true; 

    startScreen.hidden = false;

    currentChord = null;
    remainingChords = [];
    selectedNotes.clear();
    roundLocked = true;

    const allButtons = notesContainer.querySelectorAll("button");
    allButtons.forEach(button => {
        button.classList.remove("correct");
        button.classList.remove("wrong");

    });

}

startButton.addEventListener("click", startGame);
playAgainButton.addEventListener("click", startGame);
exitButton.addEventListener("click", returnToStart);
endExitButton.addEventListener("click", returnToStart);





