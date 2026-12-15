
document.addEventListener("DOMContentLoaded", () => {
  const welcomeScreen = document.getElementById("welcomeScreen");
  const giftScreen = document.getElementById("giftScreen");
  const scrapbookDesk = document.getElementById("scrapbookDesk");
  const enterButton = document.getElementById("enterButton");

  const giftBox = document.getElementById("giftBox");
  const timingGame = document.getElementById("timingGame");
  const unwrapButton = document.getElementById("unwrapButton");
  const timingMarker = document.getElementById("timingMarker");
  const instruction = document.getElementById("giftInstruction");
  const layerCounter = document.getElementById("layerCounter");
  const gameFeedback = document.getElementById("gameFeedback");

  const questionArea = document.getElementById("questionArea");
  const questionNumber = document.getElementById("questionNumber");
  const questionText = document.getElementById("questionText");
  const answerOptions = document.getElementById("answerOptions");
  const questionFeedback = document.getElementById("questionFeedback");
  const finalUnlock = document.getElementById("finalUnlock");

  const questions = [
    {
      topic: "Physics · Magnetism",
      question: "A straight wire of length 0.2 m carries a current of 5 A perpendicular to a uniform magnetic field of 0.4 T. What is the magnetic force on the wire?",
      options: ["0.04 N", "0.2 N", "0.4 N", "4 N"],
      answer: 2,
      explanation: "F = BIL sin 90°. Therefore F = 0.4 × 5 × 0.2 = 0.4 N."
    },
    {
      topic: "Physics · Magnetism",
      question: "A long straight wire carries current towards the north. What is the direction of the magnetic field at a point directly east of the wire?",
      options: ["Vertically upward", "Vertically downward", "Towards the north", "Towards the east"],
      answer: 1,
      explanation: "Using the right-hand grip rule, the magnetic field at the east side points vertically downward."
    },
    {
      topic: "Biology · Hormones",
      question: "Which hormone from the anterior pituitary stimulates the development of ovarian follicles?",
      options: ["LH", "FSH", "Oxytocin", "Prolactin"],
      answer: 1,
      explanation: "FSH stimulates the growth and development of ovarian follicles."
    },
    {
      topic: "Biology · Human Reproduction",
      question: "In the human female reproductive system, fertilization normally occurs in which structure?",
      options: ["Uterus", "Cervix", "Fallopian tube", "Vagina"],
      answer: 2,
      explanation: "Fertilization normally occurs in the fallopian tube, usually in its ampullary region."
    }
  ];

  let normalLayers = 0;
  let currentQuestion = 0;
  let giftScale = 1;
  let questionLocked = false;
  let animationFrame = null;
  let gameStart = 0;

  function updateCounter() {
    layerCounter.textContent = `Layer ${normalLayers + currentQuestion + 1} of 19`;
  }

  function animateMarker(timestamp) {
    if (!gameStart) gameStart = timestamp;

    const track = document.querySelector(".timing-track");
    const maxPosition = track.clientWidth - timingMarker.offsetWidth;
    const progress = ((timestamp - gameStart) % 3600) / 3600;
    const movement = progress < 0.5 ? progress * 2 : 2 - progress * 2;

    timingMarker.style.left = `${movement * maxPosition}px`;
    animationFrame = requestAnimationFrame(animateMarker);
  }

  function stopMarker() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  function startMarker() {
    stopMarker();
    gameStart = 0;
    animationFrame = requestAnimationFrame(animateMarker);
  }

  function shrinkGift() {
    giftScale *= 0.94;
    giftBox.style.transform = `scale(${giftScale})`;
  }

  enterButton.addEventListener("click", () => {
    welcomeScreen.classList.add("leaving");

    setTimeout(() => {
      welcomeScreen.hidden = true;
      giftScreen.hidden = false;
      giftScreen.classList.add("appearing");
      startMarker();
    }, 700);
  });

  unwrapButton.addEventListener("click", () => {
    const track = document.querySelector(".timing-track");
    const markerPosition = parseFloat(timingMarker.style.left) || 0;
    const markerPercent = markerPosition / track.clientWidth;

    if (markerPercent >= 0.39 && markerPercent <= 0.61) {
      normalLayers++;
      shrinkGift();
      updateCounter();

      if (normalLayers === 14) {
        stopMarker();
        timingGame.hidden = true;
        instruction.textContent = "The last four layers need a little brain power!";
        gameFeedback.textContent = "14 layers down. Now the science questions!";
        showQuestion();
      } else {
        gameFeedback.textContent = `Nice! ${14 - normalLayers} more timing clicks to go.`;
      }
    } else {
      gameFeedback.textContent = "Almost! Try clicking when the marker is in the pink zone.";
    }
  });

  function showQuestion() {
    questionArea.hidden = false;
    questionLocked = false;

    const q = questions[currentQuestion];
    questionNumber.textContent = `${q.topic} · Question ${currentQuestion + 1} of 4`;
    questionText.textContent = q.question;
    questionFeedback.textContent = "";
    answerOptions.replaceChildren();

    q.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.textContent = option;

      button.addEventListener("click", () => {
        if (questionLocked) return;

        if (index === q.answer) {
          questionLocked = true;
          button.textContent += " ✓";
          questionFeedback.textContent = q.explanation;

          answerOptions.querySelectorAll("button").forEach(btn => {
            btn.disabled = true;
          });

          setTimeout(() => {
            currentQuestion++;
            shrinkGift();
            updateCounter();

            if (currentQuestion < questions.length) {
              showQuestion();
            } else {
              showFinalGift();
            }
          }, 1700);
        } else {
          questionFeedback.textContent = "Not quite! Try another answer. You can do it.";
        }
      });

      answerOptions.appendChild(button);
    });
  }

  function showFinalGift() {
    questionArea.hidden = true;
    finalUnlock.hidden = false;
    instruction.textContent = "All 18 layers are complete!";
    layerCounter.textContent = "Layer 19 of 19";
    gameFeedback.textContent = "One last click to reveal your surprise.";
    giftBox.style.transform = "scale(0.35)";
  }

  document.getElementById("openScrapbookButton").addEventListener("click", () => {
    giftScreen.hidden = true;
    scrapbookDesk.hidden = false;
    scrapbookDesk.classList.add("appearing");
    window.scrollTo(0, 0);
  });

  const surpriseButton = document.getElementById("surpriseButton");
  const surpriseMessage = document.getElementById("surpriseMessage");

  surpriseButton.addEventListener("click", () => {
    surpriseMessage.hidden = false;
    surpriseButton.textContent = "A little message for you ♡";
  });
});
const hiddenChallenges = [
  {
    title: "The 19 Challenge ✦",
    text: "Complete 19 total focused study hours before 2027. Every session counts. No excuses, no rushing!"
  },
  {
    title: "The 6-Hour Challenge ♡",
    text: "Complete a 6-hour study day divided into 3 sets of 2 hours. Take proper breaks between sets!"
  },
  {
    title: "The Magnetic Test 🧲",
    text: "Solve 19 Physics questions from Magnetism. Take turns solving and explaining. Both must get at least 15 correct. No notes allowed!"
  }
];

function showChallenge(index) {
  document.getElementById("challengeTitle").textContent =
    hiddenChallenges[index].title;

  document.getElementById("challengeText").textContent =
    hiddenChallenges[index].text;

  document.getElementById("challengeNote").hidden = false;
}

function closeChallenge() {
  document.getElementById("challengeNote").hidden = true;
}
