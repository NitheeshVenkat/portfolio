(() => {
  const game = document.getElementById('skill-game');
  if (!game) return;

  const roundsPerGame = 10;
  const startingTime = 45;
  const questions = [
    {
      category: 'COMPUTER VISION',
      prompt: 'A CCTV frame needs fast vehicle detection with bounding boxes. Which model do you reach for?',
      answer: 'YOLOv8',
      hint: 'Think real-time object detection.'
    },
    {
      category: 'VIDEO PIPELINE',
      prompt: 'You need to read, resize, and prepare video frames before inference. Which library fits?',
      answer: 'OpenCV',
      hint: 'It is a popular open-source computer vision library.'
    },
    {
      category: 'PLATE RECOGNITION',
      prompt: 'A cropped number plate image must become readable text. Which technique handles that?',
      answer: 'Tesseract OCR',
      hint: 'The answer expands to Optical Character Recognition.'
    },
    {
      category: 'BACKEND / API',
      prompt: 'The dashboard needs an endpoint for video uploads and investigation records. What would you build it with?',
      answer: 'Flask',
      hint: 'A lightweight Python web framework used for REST APIs.'
    },
    {
      category: 'FRONTEND',
      prompt: 'You are building a component-based investigation dashboard with live status panels. Which UI library?',
      answer: 'React.js',
      hint: 'A JavaScript library for building component-based interfaces.'
    },
    {
      category: 'DATABASE',
      prompt: 'Vehicle records and case documents need flexible document storage. Which database is a match?',
      answer: 'MongoDB',
      hint: 'A document-oriented NoSQL database.'
    },
    {
      category: 'AI / NLP',
      prompt: 'An FAQ bot should find relevant answers even when the user phrases a question differently. What approach?',
      answer: 'Semantic Search',
      hint: 'Match meaning and embeddings, not just exact keywords.'
    },
    {
      category: 'RELATIONAL DATA',
      prompt: 'An insurance platform stores structured plans, quotes, and customer data with relations. Choose the database.',
      answer: 'MySQL',
      hint: 'A relational SQL database.'
    },
    {
      category: 'PROGRAMMING',
      prompt: 'You need a versatile language for model pipelines, data handling, and backend services. Which one?',
      answer: 'Python',
      hint: 'The same language used with Flask and many ML libraries.'
    },
    {
      category: 'COLLABORATION',
      prompt: 'You need to track code changes, branches, and collaborate through pull requests. Which toolchain?',
      answer: 'Git & GitHub',
      hint: 'Version control plus a platform for hosting repositories.'
    },
    {
      category: 'WEB STYLING',
      prompt: 'You want utility classes to rapidly style responsive dashboard components. Which tool?',
      answer: 'Tailwind CSS',
      hint: 'A utility-first CSS framework.'
    }
  ];

  const optionPool = [
    'YOLOv8', 'OpenCV', 'Tesseract OCR', 'Flask', 'React.js', 'MongoDB',
    'Semantic Search', 'MySQL', 'Python', 'Git & GitHub', 'Tailwind CSS'
  ];
  const intro = document.getElementById('game-intro');
  const questionWrap = document.getElementById('game-question-wrap');
  const results = document.getElementById('game-results');
  const startButton = document.getElementById('game-start');
  const restartButton = document.getElementById('game-restart');
  const questionText = document.getElementById('game-question');
  const categoryText = document.getElementById('game-category');
  const optionsBox = document.getElementById('game-options');
  const feedback = document.getElementById('game-feedback');
  const hintButton = document.getElementById('game-hint');
  const scoreText = document.getElementById('game-score');
  const streakText = document.getElementById('game-streak');
  const timeText = document.getElementById('game-time');
  const roundText = document.getElementById('game-round');
  const timerBar = document.getElementById('game-timer-bar');
  const bestText = document.getElementById('game-best');
  const resultTitle = document.getElementById('game-result-title');
  const resultCopy = document.getElementById('game-result-copy');

  let deck = [];
  let round = 0;
  let score = 0;
  let streak = 0;
  let secondsLeft = startingTime;
  let locked = false;
  let hintUsed = false;
  let gameOver = false;
  let timerId = null;

  function getBestScore() {
    try {
      return Number(window.localStorage.getItem('nitheesh-skill-sprint-best')) || 0;
    } catch {
      return 0;
    }
  }

  function setBestScore(value) {
    try {
      window.localStorage.setItem('nitheesh-skill-sprint-best', String(value));
    } catch {
      // The game remains playable when browser storage is unavailable.
    }
  }

  function updateStats() {
    scoreText.textContent = String(score).padStart(4, '0');
    streakText.textContent = `x${streak}`;
    timeText.textContent = String(secondsLeft).padStart(2, '0');
    roundText.textContent = `${String(Math.min(round + 1, roundsPerGame)).padStart(2, '0')} / ${roundsPerGame}`;
    timerBar.style.transform = `scaleX(${secondsLeft / startingTime})`;
  }

  function shuffled(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function makeDeck() {
    deck = shuffled(questions).slice(0, roundsPerGame);
  }

  function setBestDisplay() {
    bestText.textContent = String(getBestScore()).padStart(4, '0');
  }

  function showQuestion() {
    if (round >= roundsPerGame) {
      finishGame(false);
      return;
    }

    locked = false;
    hintUsed = false;
    const question = deck[round];
    const distractors = shuffled(optionPool.filter(option => option !== question.answer)).slice(0, 3);
    const choices = shuffled([question.answer, ...distractors]);
    categoryText.textContent = question.category;
    questionText.textContent = question.prompt;
    feedback.textContent = '';
    feedback.className = 'game-feedback';
    hintButton.disabled = false;
    hintButton.textContent = 'Need a hint?';
    optionsBox.replaceChildren();

    choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'game-option';
      button.dataset.answer = choice;
      button.setAttribute('aria-label', `${index + 1}: ${choice}`);
      button.innerHTML = `<span class="game-option-key">${index + 1}</span><span>${choice}</span>`;
      button.addEventListener('click', () => chooseAnswer(button));
      optionsBox.appendChild(button);
    });

    updateStats();
  }

  function chooseAnswer(selected) {
    if (locked) return;
    locked = true;
    const question = deck[round];
    const correct = selected.dataset.answer === question.answer;
    const buttons = Array.from(optionsBox.querySelectorAll('.game-option'));
    buttons.forEach(button => {
      button.disabled = true;
      if (button.dataset.answer === question.answer) button.classList.add('is-correct');
    });

    if (correct) {
      streak += 1;
      score += 100 + Math.min(streak - 1, 5) * 20;
      if (hintUsed) score = Math.max(0, score - 40);
      feedback.textContent = hintUsed
        ? `Correct — ${question.answer}. Hint used: 40 point deduction.`
        : `Correct — ${question.answer}. ${streak > 1 ? `${streak} in a row!` : 'Nice start!'}`;
      feedback.classList.add('is-correct');
    } else {
      streak = 0;
      selected.classList.add('is-wrong');
      feedback.textContent = `Not quite — the right tool is ${question.answer}.`;
      feedback.classList.add('is-wrong');
    }

    updateStats();
    window.setTimeout(() => {
      if (gameOver) return;
      round += 1;
      if (secondsLeft <= 0) finishGame(true);
      else showQuestion();
    }, 850);
  }

  function finishGame(timeUp) {
    if (gameOver) return;
    gameOver = true;
    window.clearInterval(timerId);
    timerId = null;
    locked = true;
    questionWrap.hidden = true;
    results.hidden = false;
    const best = getBestScore();
    const newBest = score > best;
    if (newBest) setBestScore(score);
    setBestDisplay();

    resultTitle.textContent = newBest ? 'New high score!' : score >= 700 ? 'Systems specialist.' : 'Good run.';
    resultCopy.textContent = `${timeUp ? 'Time is up' : 'All missions complete'} — you scored ${score} points${round > 0 ? ` across ${Math.min(round, roundsPerGame)} missions` : ''}. ${newBest ? 'That is your personal best.' : 'Play again and beat your best.'}`;
    roundText.textContent = `${String(Math.min(round, roundsPerGame)).padStart(2, '0')} / ${roundsPerGame}`;
  }

  function startGame() {
    window.clearInterval(timerId);
    makeDeck();
    round = 0;
    score = 0;
    streak = 0;
    secondsLeft = startingTime;
    locked = false;
    gameOver = false;
    intro.hidden = true;
    results.hidden = true;
    questionWrap.hidden = false;
    updateStats();
    showQuestion();
    timerId = window.setInterval(() => {
      secondsLeft = Math.max(0, secondsLeft - 1);
      updateStats();
      if (secondsLeft === 0) finishGame(true);
    }, 1000);
  }

  startButton.addEventListener('click', startGame);
  restartButton.addEventListener('click', startGame);
  hintButton.addEventListener('click', () => {
    if (locked || hintUsed) return;
    hintUsed = true;
    feedback.textContent = deck[round].hint;
    feedback.className = 'game-feedback';
    hintButton.disabled = true;
    hintButton.textContent = 'Hint revealed · −40 points';
  });

  document.addEventListener('keydown', event => {
    if (questionWrap.hidden || locked || !/^[1-4]$/.test(event.key)) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const activeElement = document.activeElement;
    if (activeElement && /INPUT|TEXTAREA|SELECT/.test(activeElement.tagName)) return;
    const option = optionsBox.querySelectorAll('.game-option')[Number(event.key) - 1];
    if (option) {
      event.preventDefault();
      chooseAnswer(option);
    }
  });

  setBestDisplay();
  updateStats();
})();
