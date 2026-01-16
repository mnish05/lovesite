// ELEMENTS
const home = document.getElementById("home");
const quiz = document.getElementById("quiz");
const end = document.getElementById("end");

const startBtn = document.getElementById("startBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const title = document.getElementById("title");
const questionEl = document.getElementById("question");
const gifEl = document.getElementById("gif");
const nameInput = document.getElementById("nameInput");

// DATA (SAME AS BEFORE)
let name = "Kuchupuchu";
let index = 0;

const questions = [
  {
    text: n => `Hey ${n}… do you know you’re the reason my heart smiles? 💖`,
    gif: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif"
  },
  {
    text: n => "Every time I think about you, I smile automatically 😊",
    gif: "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
  },
  {
    text: n => "If I could pause time, I’d pause it with you ⏳💕",
    gif: "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
  },
  {
    text: n => "Your smile feels like home to me 🏡❤️",
    gif: "https://media.giphy.com/media/l0HlNQ03J5JxX6lva/giphy.gif"
  },
  {
    text: n => "Will you be my girlfriend? 💍❤️",
    gif: "https://media.giphy.com/media/26FLdmIp6wJr91JAI/giphy.gif"
  }
];

// START
startBtn.onclick = () => {
  if (nameInput.value.trim()) name = nameInput.value.trim();

  home.classList.remove("show");
  quiz.classList.add("show");

  index = 0;
  showQuestion();
};

// SHOW QUESTION
function showQuestion() {
  title.innerText = `My Lovely ${name} 💕`;
  questionEl.innerText = questions[index].text(name);
  gifEl.src = questions[index].gif;

  noBtn.style.display = index === questions.length - 1 ? "block" : "none";
}

// YES CLICK
yesBtn.onclick = () => {
  if (index < questions.length - 1) {
    index++;
    showQuestion();
  } else {
    quiz.classList.remove("show");
    end.classList.add("show");
  }
};

// NO BUTTON RUNS
noBtn.onmouseenter = moveNo;
noBtn.ontouchstart = moveNo;

function moveNo() {
  noBtn.style.left = Math.random() * 150 + "px";
  noBtn.style.top = Math.random() * 50 + "px";
}
