// Navigasi responsif digunakan pada seluruh halaman MathLearn.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Fitur pencarian sederhana pada halaman materi.
const searchInput = document.getElementById("siteSearch");
if (searchInput && window.location.pathname.endsWith("materi.html")) {
  const params = new URLSearchParams(window.location.search);
  const query = params.get("q");
  if (query) {
    searchInput.value = query;
    const cards = document.querySelectorAll(".materials-cards .topic-card");
    let found = 0;
    cards.forEach(card => {
      const match = card.textContent.toLowerCase().includes(query.toLowerCase());
      card.hidden = !match;
      if (match) found++;
    });
    const heading = document.querySelector(".materials-heading p");
    if (heading) heading.textContent = found
      ? `Menampilkan ${found} topik yang sesuai dengan pencarian "${query}".`
      : `Tidak ada topik yang cocok dengan "${query}". Coba kata kunci Aljabar, Fungsi, Trigonometri, atau Statistika.`;
  }
}

// Bank soal: 10 soal, masing-masing bernilai 10 poin.
const questions = [
  { topic: "Aljabar", q: "Pada bentuk aljabar 7x + 5, angka 7 disebut ...", options: ["Variabel", "Koefisien", "Konstanta", "Suku"], answer: 1, explain: "Koefisien adalah bilangan yang mengalikan variabel. Pada 7x + 5, koefisien x adalah 7." },
  { topic: "Aljabar", q: "Hasil penyederhanaan dari 4a + 3a − 2 adalah ...", options: ["7a − 2", "a − 2", "7a + 2", "12a − 2"], answer: 0, explain: "4a dan 3a merupakan suku sejenis, sehingga 4a + 3a = 7a. Hasilnya 7a − 2." },
  { topic: "Aljabar", q: "Jika 2x + 3 = 11, nilai x adalah ...", options: ["2", "3", "4", "5"], answer: 2, explain: "Kurangi kedua ruas dengan 3: 2x = 8. Bagi kedua ruas dengan 2, diperoleh x = 4." },
  { topic: "Fungsi", q: "Jika f(x) = 3x − 2, maka nilai f(4) adalah ...", options: ["8", "9", "10", "12"], answer: 2, explain: "Substitusikan x = 4: f(4) = 3(4) − 2 = 12 − 2 = 10." },
  { topic: "Fungsi", q: "Himpunan semua nilai masukan pada suatu fungsi disebut ...", options: ["Range", "Kodomain", "Domain", "Grafik"], answer: 2, explain: "Domain adalah himpunan nilai masukan atau daerah asal suatu fungsi." },
  { topic: "Trigonometri", q: "Nilai dari sin 30° adalah ...", options: ["0", "1/2", "√2/2", "1"], answer: 1, explain: "Berdasarkan nilai sudut istimewa, sin 30° = 1/2." },
  { topic: "Trigonometri", q: "Pada segitiga siku-siku, cosinus sudut θ adalah perbandingan ...", options: ["Sisi depan / sisi miring", "Sisi depan / sisi samping", "Sisi samping / sisi miring", "Sisi miring / sisi samping"], answer: 2, explain: "Cosinus (cos) adalah perbandingan sisi samping terhadap sisi miring." },
  { topic: "Statistika", q: "Mean dari data 4, 6, 8, dan 10 adalah ...", options: ["6", "7", "8", "9"], answer: 1, explain: "Mean = (4 + 6 + 8 + 10) / 4 = 28 / 4 = 7." },
  { topic: "Statistika", q: "Median dari data 3, 5, 7, 9, 11 adalah ...", options: ["5", "6", "7", "9"], answer: 2, explain: "Data sudah berurutan dan berjumlah lima. Nilai yang berada di tengah adalah 7." },
  { topic: "Statistika", q: "Modus dari data 2, 3, 3, 4, 5, 3, 6 adalah ...", options: ["2", "3", "4", "6"], answer: 1, explain: "Modus adalah nilai yang paling sering muncul. Angka 3 muncul tiga kali, paling banyak di antara nilai lainnya." }
];

const quizForm = document.getElementById("quizForm");
if (quizForm) {
  let current = 0;
  let score = 0;
  let checked = false;
  let answers = Array(questions.length).fill(null);
  let verified = Array(questions.length).fill(false);
  let timeLeft = 15 * 60;
  let timerId = null;

  const topic = document.getElementById("quizTopic");
  const counter = document.getElementById("questionCounter");
  const progressText = document.getElementById("progressText");
  const progressBar = document.getElementById("progressBar");
  const questionText = document.getElementById("questionText");
  const optionsBox = document.getElementById("answerOptions");
  const feedback = document.getElementById("quizFeedback");
  const checkButton = document.getElementById("checkButton");
  const nextButton = document.getElementById("nextButton");
  const scoreDisplay = document.getElementById("scoreDisplay");
  const liveScore = document.getElementById("liveScore");
  const scoreBar = document.getElementById("scoreBar");
  const scoreMessage = document.getElementById("scoreMessage");
  const timerDisplay = document.getElementById("timer");
  const numberGrid = document.getElementById("questionNumbers");
  const finalPanel = document.getElementById("finalResult");

  function renderQuestion() {
    const item = questions[current];
    topic.textContent = item.topic;
    counter.textContent = `Soal No. ${current + 1} dari ${questions.length}`;
    progressText.textContent = `${Math.round(((current + 1) / questions.length) * 100)}%`;
    progressBar.style.width = `${((current + 1) / questions.length) * 100}%`;
    questionText.textContent = `${current + 1}. ${item.q}`;
    optionsBox.innerHTML = item.options.map((option, index) => `
      <label class="answer-option">
        <input type="radio" name="answer" value="${index}" ${answers[current] === index ? "checked" : ""} ${checked ? "disabled" : ""}>
        <span class="option-letter">${String.fromCharCode(65 + index)}</span>
        <span>${option}</span>
      </label>
    `).join("");
    feedback.textContent = "";
    checkButton.hidden = checked;
    nextButton.hidden = !checked;
    nextButton.textContent = current === questions.length - 1 ? "Lihat Hasil →" : "Soal Berikutnya →";
    renderNumberGrid();
  }

  function renderNumberGrid() {
    numberGrid.innerHTML = questions.map((item, index) => {
      const state = answers[index] !== null ? "answered" : "";
      const active = index === current ? "current" : "";
      return `<span class="question-number ${state} ${active}" aria-label="Soal ${index + 1}">${index + 1}</span>`;
    }).join("");
  }

  function updateScore() {
    const value = score * 10;
    scoreDisplay.textContent = value;
    liveScore.textContent = value;
    scoreBar.style.width = `${value}%`;
    scoreMessage.textContent = value === 0
      ? "Nilai akan bertambah setelah jawaban diperiksa."
      : `${score} jawaban benar dari ${questions.length} soal yang tersedia.`;
  }

  quizForm.addEventListener("change", event => {
    if (event.target.name === "answer" && !checked) {
      answers[current] = Number(event.target.value);
    }
  });

  quizForm.addEventListener("submit", event => {
    event.preventDefault();
    if (checked) return;
    const selected = quizForm.querySelector('input[name="answer"]:checked');
    if (!selected) {
      feedback.textContent = "Pilih salah satu jawaban terlebih dahulu.";
      feedback.className = "quiz-feedback warning";
      return;
    }
    answers[current] = Number(selected.value);
    checked = true;
    verified[current] = true;
    const correct = answers[current] === questions[current].answer;
    if (correct) score++;
    feedback.textContent = correct
      ? "Benar! " + questions[current].explain
      : "Belum tepat. " + questions[current].explain;
    feedback.className = correct ? "quiz-feedback correct" : "quiz-feedback incorrect";
    updateScore();
    renderQuestion();
    feedback.textContent = (correct ? "Benar! " : "Belum tepat. ") + questions[current].explain;
    feedback.className = correct ? "quiz-feedback correct" : "quiz-feedback incorrect";
  });

  nextButton.addEventListener("click", () => {
    if (!checked) return;
    if (current < questions.length - 1) {
      current++;
      checked = false;
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  function finishQuiz() {
    clearInterval(timerId);
    document.querySelector(".quiz-layout").hidden = true;
    finalPanel.hidden = false;
    const finalValue = score * 10;
    document.getElementById("finalScore").textContent = `${finalValue} / 100`;
    document.getElementById("finalMessage").textContent =
      finalValue >= 80 ? "Hebat! Pemahamanmu sudah sangat baik. Pertahankan dan terus berlatih."
      : finalValue >= 60 ? "Bagus! Pelajari kembali pembahasan agar pemahamanmu semakin kuat."
      : "Jangan menyerah. Baca kembali materi dan pembahasan, lalu coba latihan sekali lagi.";
    document.getElementById("answerReview").innerHTML = questions.map((item, index) => {
      const isCorrect = verified[index] && answers[index] === item.answer;
      return `<article class="review-item">
        <div class="review-heading"><strong>${index + 1}. ${item.topic}</strong><span class="${isCorrect ? "review-correct" : "review-wrong"}">${isCorrect ? "Benar" : "Perlu dipelajari"}</span></div>
        <p>${item.q}</p><p class="review-answer">Jawaban benar: <strong>${String.fromCharCode(65 + item.answer)}. ${item.options[item.answer]}</strong></p>
        <p class="review-explain">${item.explain}</p>
      </article>`;
    }).join("");
    finalPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      feedback.textContent = "Waktu latihan selesai. Periksa jawaban yang sudah dipilih untuk melihat hasil.";
      feedback.className = "quiz-feedback warning";
      // Waktu habis: jawaban yang belum diperiksa tidak dihitung benar.
      questions.forEach((item, index) => {
        if (!verified[index]) answers[index] = -1;
      });
      finishQuiz();
      return;
    }
    timeLeft--;
  }

  document.getElementById("retryButton").addEventListener("click", () => {
    current = 0; score = 0; checked = false;
    answers = Array(questions.length).fill(null);
    verified = Array(questions.length).fill(false);
    timeLeft = 15 * 60;
    finalPanel.hidden = true;
    document.querySelector(".quiz-layout").hidden = false;
    updateScore();
    renderQuestion();
    updateTimer();
    timerId = setInterval(updateTimer, 1000);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateScore();
  renderQuestion();
  updateTimer();
  timerId = setInterval(updateTimer, 1000);
}
