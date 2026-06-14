const questions = [
  {
    question: '日本で最も長い川はどれですか？',
    choices: ['利根川', '淀川', '信濃川', '石狩川'],
    answer: 2,
    explanation: '信濃川は全長約367kmで、日本最長の川です。新潟県を流れて日本海に注ぎます。'
  },
  {
    question: '元素記号「Au」が表す元素はどれですか？',
    choices: ['銀', '銅', 'アルミニウム', '金'],
    answer: 3,
    explanation: 'Au はラテン語の「Aurum（黄金）」に由来する元素記号で、金を表します。'
  },
  {
    question: '光が1秒間に進む距離として最も近いものはどれですか？',
    choices: ['約3万km', '約30万km', '約300万km', '約3,000万km'],
    answer: 1,
    explanation: '光の速さは真空中でおよそ秒速約29万9,792km（約30万km）です。'
  },
  {
    question: '世界で最も面積が大きい国はどこですか？',
    choices: ['カナダ', '中国', 'アメリカ', 'ロシア'],
    answer: 3,
    explanation: 'ロシアの国土面積は約1,710万km²で、世界第1位です。日本の約45倍に相当します。'
  },
  {
    question: '俳句の季語で「春の季語」に分類されるものはどれですか？',
    choices: ['天の川', '紅葉', '桜', '雪だるま'],
    answer: 2,
    explanation: '「桜」は春を代表する季語です。「天の川」は秋、「紅葉」は秋、「雪だるま」は冬の季語です。'
  },
  {
    question: '日本の国鳥はどれですか？',
    choices: ['ハト', 'ツル', 'キジ', 'ワシ'],
    answer: 2,
    explanation: 'キジは1947年に日本の国鳥に指定されました。オスは美しい羽色を持ち、一万円札にも描かれています。'
  },
  {
    question: '小説「走れメロス」を書いた作家はだれですか？',
    choices: ['夏目漱石', '芥川龍之介', '川端康成', '太宰治'],
    answer: 3,
    explanation: '「走れメロス」は太宰治が1940年に発表した短編小説です。友情と信頼をテーマにした名作です。'
  },
  {
    question: '太陽系で最も大きな惑星はどれですか？',
    choices: ['土星', '木星', '天王星', '海王星'],
    answer: 1,
    explanation: '木星は直径約14万kmで太陽系最大の惑星です。地球が約1,300個すっぽり入る大きさです。'
  },
  {
    question: '富士山の標高として正しいものはどれですか？',
    choices: ['3,567m', '3,666m', '3,776m', '3,886m'],
    answer: 2,
    explanation: '富士山の標高は3,776mで、日本最高峰です。静岡県と山梨県にまたがる成層火山です。'
  },
  {
    question: '世界で最も多くの人が母語として話している言語はどれですか？',
    choices: ['英語', 'スペイン語', 'ヒンディー語', '中国語（普通話）'],
    answer: 3,
    explanation: '中国語（普通話）は約9億人以上が母語として使用しており、母語話者数では世界最多です。'
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById('question-text');
const choicesEl = document.getElementById('choices');
const feedbackEl = document.getElementById('feedback');
const btnNext = document.getElementById('btn-next');
const questionNumber = document.getElementById('question-number');
const progressFill = document.getElementById('progress-fill');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const scoreText = document.getElementById('score-text');
const resultMessage = document.getElementById('result-message');
const btnRetry = document.getElementById('btn-retry');

function loadQuestion() {
  answered = false;
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  btnNext.hidden = true;

  const q = questions[currentIndex];
  questionNumber.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;
  questionText.textContent = q.question;

  choicesEl.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(i));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll('.choice-btn');

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) {
      btn.classList.add('correct');
    }
  });

  if (selectedIndex === q.answer) {
    score++;
    feedbackEl.textContent = '✓ 正解！ ' + q.explanation;
    feedbackEl.className = 'feedback correct';
  } else {
    buttons[selectedIndex].classList.add('incorrect');
    feedbackEl.textContent = '✗ 不正解。 ' + q.explanation;
    feedbackEl.className = 'feedback incorrect';
  }

  const isLast = currentIndex === questions.length - 1;
  btnNext.textContent = isLast ? '結果を見る' : '次の問題へ →';
  btnNext.hidden = false;
}

function showResult() {
  progressFill.style.width = '100%';
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  scoreText.textContent = `${score} / ${questions.length}`;

  const ratio = score / questions.length;
  let message;
  if (ratio === 1) {
    message = '全問正解！素晴らしい知識です！';
  } else if (ratio >= 0.6) {
    message = 'よくできました！次はさらに高得点を目指しましょう。';
  } else {
    message = 'もう少し！復習してもう一度挑戦してみましょう。';
  }
  resultMessage.textContent = message;
}

btnNext.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

btnRetry.addEventListener('click', () => {
  currentIndex = 0;
  score = 0;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  loadQuestion();
});

loadQuestion();
