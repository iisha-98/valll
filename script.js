const music = document.getElementById("bgMusic");
let volume = 0;

document.addEventListener("click", () => {
  if (!music) return;

  music.muted = false;
  music.volume = 0;
  music.play();

  const fade = setInterval(() => {
    if (volume < 0.35) {
      volume += 0.02;
      music.volume = volume;
    } else clearInterval(fade);
  }, 200);
}, { once: true });

function typeText(text, elementId = "typing", speed = 60) {
  const el = document.getElementById(elementId);
  el.innerHTML = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

const lines = [
  "Today is Valentine’s Day… 💗",
  "But this is not just about love. 😐",
  "It’s about the person who became my favourite. 🥰",
  "No grand promises… No dramatic speeches… 🤕",
  "Just one truth — I feel happiest with you ❤️"
];

let index = 0;

typeText(lines[0]);
index = 1;

function next() {
  if (index < lines.length) {
    typeText(lines[index]);
    index++;
  } else {
    openLetter();
  }
}

/* 💌 Final Love Letter */
function openLetter() {
  const page = document.getElementById("letterPage");

  document.querySelector(".container").style.display = "none";

  page.style.opacity = 1;
  page.style.visibility = "visible";
  page.style.pointerEvents = "auto";

  const letter =
    "From the moment you entered my life,\n" +
    "everything felt a more beautiful.\n\n" +
    "You are not just my love,\n" +
    "you are my peace, my happiness,\n" +
    "and my favourite part of every day ❤️,\n\n" +
    "I don’t need grand gestures or promises,\n" +
    "because with you, I have everything.\n\n" +
    "Thank you for being you,\n" +
    "and for making me the happiest person alive.\n\n" +
    "Happy Valentine’s Day, my love! 💖";

  typeText(letter, "letterText", 40);
}

/* Effects */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 3 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 500);

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.innerHTML = "🌸";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 6 + Math.random() * 4 + "s";
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 10000);
}
setInterval(createPetal, 900);
