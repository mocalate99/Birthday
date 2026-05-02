// =====================
// SCREEN ELEMENTS
// =====================
const gameScreen = document.getElementById("gameScreen");
const loginScreen = document.getElementById("loginScreen");
const birthdayScreen = document.getElementById("birthdayScreen");

// =====================
// GAME SECTION (QUIZ)
// =====================
const questionText = document.getElementById("questionText");
const optionButtons = document.querySelectorAll(".optionBtn");
const gameMessage = document.getElementById("gameMessage");
const progressFill = document.getElementById("progressFill");

let currentQuestion = 0;
let score = 0;

const questions = [
  {
    question: "Kalau kamu jadi hewan lucu, kamu pilih jadi apa? 🐾",
    options: ["🐱 Kucing", "🐰 Kelinci", "🐻 Beruang"],
    correct: 0
  },
  {
    question: "Hadiah paling lucu menurut kamu? 🎁",
    options: ["🍫 Coklat", "🧸 Boneka", "💌 Surat manis"],
    correct: 1
  },
  {
    question: "Kalau ulang tahun, kamu maunya... 🎂",
    options: ["🎉 Surprise", "🎶 Musik", "🌸 Semua!"],
    correct: 2
  }
];

function loadQuestion() {
  questionText.innerText = questions[currentQuestion].question;

  optionButtons.forEach((btn, index) => {
    btn.innerText = questions[currentQuestion].options[index];
    btn.onclick = () => checkAnswer(index);
  });

  progressFill.style.width = ((currentQuestion) / questions.length) * 100 + "%";
}

function checkAnswer(answer) {
  if (answer === questions[currentQuestion].correct) {
    score++;
    gameMessage.innerText = "✅ Jawaban kamu lucu banget 😆";
  } else {
    gameMessage.innerText = "😆 Gapapa, tetap lucu kok!";
  }

  setTimeout(() => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
      loadQuestion();
      gameMessage.innerText = "";
    } else {
      progressFill.style.width = "100%";
      gameMessage.innerText = "🎉 Game selesai! Hadiah siap dibuka...";
      setTimeout(() => {
        gameScreen.classList.add("hidden");
        loginScreen.classList.remove("hidden");
      }, 1500);
    }
  }, 1000);
}

loadQuestion();


// =====================
// LOGIN SECTION
// =====================
const nameInput = document.getElementById("nameInput");
const passInput = document.getElementById("passInput");
const loginBtn = document.getElementById("loginBtn");
const loginMessage = document.getElementById("loginMessage");

let correctPassword = "sayang"; // ubah password di sini

loginBtn.addEventListener("click", function () {
  let name = nameInput.value.trim();
  let pass = passInput.value.trim();

  if (name === "") {
    loginMessage.innerText = "⚠️ Namanya jangan kosong yaa 😅";
    return;
  }

  if (pass === correctPassword) {
    loginMessage.innerText = "✅ Login berhasil! Membuka hadiah...";
    setTimeout(() => {
      loginScreen.classList.add("hidden");
      birthdayScreen.classList.remove("hidden");
      startTyping(name);
    }, 1500);
  } else {
    loginMessage.innerText = "❌ Password salah 😭 coba ingat-ingat lagi!";
  }
});


// =====================
// BIRTHDAY SECTION
// =====================
const typingText = document.getElementById("typing-text");
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseBox = document.getElementById("surpriseBox");
const finalMessage = document.getElementById("finalMessage");

function startTyping(name) {
  const text = `Haiii ${name} 🎉 Selamat Ulang Tahun 🎂`;
  let index = 0;
  typingText.innerHTML = "";

  function typeEffect() {
    if (index < text.length) {
      typingText.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeEffect, 100);
    }
  }

  typeEffect();
}

surpriseBtn.addEventListener("click", function () {
  surpriseBox.classList.remove("hidden");
  surpriseBtn.style.display = "none";

  finalMessage.innerText =
    "Semoga kamu selalu bahagia, sehat terus, dan semua impianmu segera tercapai 💖✨";
});