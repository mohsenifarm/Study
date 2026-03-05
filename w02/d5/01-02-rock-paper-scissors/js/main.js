/*----- constants -----*/
<<<<<<< HEAD
const lookupRPS = ["r", "p", "s"];

const rps = {
  r: {
    beats: "s",
    imgUrl: "imgs/rock.png"
  },
  p: {
    beats: "r",
    imgUrl: "imgs/paper.png"
  },
  s: {
    beats: "p",
    imgUrl: "imgs/scissors.png"
  }
};

const beepAudio = new Audio(
  "http://soundbible.com/mp3/Robot_blip-Marianne_Gagnon-120342607.mp3"
);
const goAudio = new Audio(
  "http://soundbible.com/mp3/shooting_star-Mike_Koenig-1132888100.mp3"
);

/*----- app's state (variables) -----*/
let results, scores, winner;

/*----- cached element references -----*/
const playerScoreEl = document.querySelector("#player h2");
const compyterScoreEl = document.querySelector("#computer h2");
const tieScoreEl = document.querySelector("#middle h2");

const playerResultEl = document.querySelector("#player div div");
const computerResultEl = document.querySelector("#computer div div");
/*----- event listeners -----*/
document.querySelector("button").addEventListener("click", handleGo);

/*----- functions -----*/
init();

function handleGo() {
  results.p = getRandomResult();

  render();
}
function getRandomResult() {
  return "rps".charAt(Math.floor(Math.random() * 3));
}
function render() {
  // render scores
  playerScoreEl.textContent = scores.p;
  computerScoreEl.textContent = scores.c;
  tieScoreEl.textContent = scores.t;
  // render images
  playerResultEl.style.backgroundImage = `url(${rps[results.p].imgUrl})`;
  computerResultEl.style.backgroundImage = `url(${rps[results.c].imgUrl})`;
}

function init() {
  scores = {
    p: 0,
    c: 0,
    t: 0
  };
  // display rocks at start
  results = {
    p: "r",
    c: "r"
  };
  winner = null;
  render();
}
=======
const beepAudio = new Audio('http://soundbible.com/mp3/Robot_blip-Marianne_Gagnon-120342607.mp3');
const shootAudio = new Audio('http://soundbible.com/mp3/shooting_star-Mike_Koenig-1132888100.mp3');

/*----- app's state (variables) -----*/


/*----- cached element references -----*/


/*----- event listeners -----*/


/*----- functions -----*/

alert('ready!')
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd
