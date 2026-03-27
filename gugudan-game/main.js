document.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("start-screen");
  const gameScreen = document.getElementById("game-screen");
  const resultScreen = document.getElementById("result-screen");
  
  const startBtn = document.getElementById("start-btn");
  const restartBtn = document.getElementById("restart-btn");
  
  const scoreSpan = document.getElementById("score");
  const timeLeftSpan = document.getElementById("time-left");
  const questionH2 = document.getElementById("question");
  const answersGrid = document.getElementById("answers");
  const feedbackOverlay = document.getElementById("feedback-overlay");
  
  const finalScoreH2 = document.getElementById("final-score");
  const praiseP = document.getElementById("praise");

  let score = 0;
  let timeLeft = 10;
  let timerInterval;
  let currentCorrectAnswer = 0;

  // 이벤트 리스너
  startBtn.addEventListener("click", startGame);
  restartBtn.addEventListener("click", startGame);

  function startGame() {
    score = 0;
    timeLeft = 10;
    updateScoreBoard();
    updateTimeBoard();
    
    startScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    
    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    
    gameScreen.classList.remove("hidden");
    gameScreen.classList.add("active");

    nextQuestion();
  }

  function endGame() {
    clearInterval(timerInterval);
    gameScreen.classList.remove("active");
    gameScreen.classList.add("hidden");
    
    resultScreen.classList.remove("hidden");
    resultScreen.classList.add("active");
    
    finalScoreH2.textContent = `최종 점수: ${score}점`;
    
    if (score >= 100) {
      praiseP.textContent = "우와! 구구단 천재!! 🏆🎉";
    } else if (score >= 50) {
      praiseP.textContent = "잘했어요! 아주 멋져요! 👍✨";
    } else {
      praiseP.textContent = "화이팅! 조금만 더 연습해볼까요? 💪😊";
    }
  }

  function nextQuestion() {
    clearInterval(timerInterval);
    timeLeft = 10; // 문제당 10초
    updateTimeBoard();
    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimeBoard();
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        handleWrongAnswer(); // 시간 초과시 틀린 것으로 간주
      }
    }, 1000);

    // 2~9단 랜덤 출제
    const num1 = Math.floor(Math.random() * 8) + 2; 
    const num2 = Math.floor(Math.random() * 9) + 1; 
    currentCorrectAnswer = num1 * num2;
    
    questionH2.textContent = `${num1} x ${num2} = ?`;

    generateAnswerChoices(currentCorrectAnswer);
  }

  function generateAnswerChoices(correct) {
    answersGrid.innerHTML = "";
    const choices = new Set([correct]);
    
    while (choices.size < 4) {
      // 그럴듯한 오답 생성 로직
      const offset = Math.floor(Math.random() * 10) - 5; // -5 to +4
      let wrongAnswer = correct + offset;
      
      // 양수이고 정답이 아닌 경우 추가
      if (wrongAnswer > 0 && wrongAnswer !== correct) {
        choices.add(wrongAnswer);
      } else {
        // 대체 로직: 다른 구구단 답
        choices.add( (Math.floor(Math.random() * 8) + 2) * (Math.floor(Math.random() * 9) + 1) );
      }
    }

    // 섞기
    const shuffledChoices = Array.from(choices).sort(() => Math.random() - 0.5);

    // 버튼 생성 및 배치
    shuffledChoices.forEach((choice, index) => {
      const btn = document.createElement("button");
      btn.textContent = choice;
      btn.className = `answer-btn color-${index % 4}`; // 색상 다르게
      btn.addEventListener("click", () => checkAnswer(choice));
      answersGrid.appendChild(btn);
    });
  }

  function checkAnswer(chosen) {
    if (chosen === currentCorrectAnswer) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  }

  function handleCorrectAnswer() {
    clearInterval(timerInterval);
    
    score += 10;
    updateScoreBoard();
    
    // 시각적 피드백 O 애니메이션
    feedbackOverlay.textContent = "⭕";
    feedbackOverlay.className = "correct-effect";
    
    setTimeout(() => {
      feedbackOverlay.className = "hidden";
      nextQuestion();
    }, 500);
  }

  function handleWrongAnswer() {
    // 틀렸을 경우 게임 종료 (데스매치 방식)
    clearInterval(timerInterval);
    
    feedbackOverlay.textContent = "❌";
    feedbackOverlay.className = "wrong-effect";
    setTimeout(() => {
      feedbackOverlay.className = "hidden";
      endGame();
    }, 800);
  }

  function updateScoreBoard() {
    scoreSpan.textContent = score;
    // 점수가 오를 때 통통 튀는 애니메이션
    scoreSpan.classList.add("pulse");
    setTimeout(() => scoreSpan.classList.remove("pulse"), 300);
  }

  function updateTimeBoard() {
    timeLeftSpan.textContent = timeLeft;
    // 시간이 3초 이하면 글씨가 빨갛게 변하고 깜빡임
    if (timeLeft <= 3) {
      timeLeftSpan.style.color = "red";
      timeLeftSpan.classList.add("blink");
    } else {
      timeLeftSpan.style.color = ""; // 기본색
      timeLeftSpan.classList.remove("blink");
    }
  }
});
