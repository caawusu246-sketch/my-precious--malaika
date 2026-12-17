const $ = (id) => document.getElementById(id);
const welcome = $("welcome"), choice = $("choice"), result = $("result");

const EMAILJS_PUBLIC_KEY = "CudMQ1oETCH7ddvHH";
const EMAILJS_SERVICE_ID = "service_3zp1dla";
const EMAILJS_TEMPLATE_ID = "template_zuvz6q8";

emailjs.init({
  publicKey: EMAILJS_PUBLIC_KEY
});

function sendAlert(eventName, details) {
  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    message: "Malaika interacted with her surprise website.",
    event: eventName,
    details: details,
    time: new Date().toLocaleString()
  }).then(() => {
    console.log("Email alert sent!");
  }).catch((error) => {
    console.error("Email alert failed:", error);
  });
}

const passCopy = {
  eyebrow: "LOOK AT YOU, MISS MALAIKA",
  title: "YOU DID IT, MY BEAUTIFUL GIRL! ✨",
  message: "BABE, YOU PASSED! I hope you’re taking a second to really let that sink in. I’ve watched you come so far — watched you learn, work through those questions, and sometimes go absolutely crazy over one stupid question until you finally understood it. Even with everything else you had to do, you always found time to study and keep going. I saw the effort, the focus and the energy you put into this. And today, every bit of that energy has paid off. You earned this moment, babyyy. I’m so proud of you.",
  german: "Du hast es geschafft,Babyyyyyyyy. Ich bin unglaublich stolz auf dich. Enjoy this moment — you worked for it. ♡",
  letter: "Miss Malaika,\n\nI hope you know that I’m not only proud because you passed. I’m proud because I got to watch the journey. I saw how much you’ve come, how you kept making time to learn even when life was busy, and how determined you were to understand every little thing yes, even the questions that had you going mad. I watched you keep learning, keep trying and keep pushing yourself.\n\nToday, all that effort has brought you here, every bit of energy you poured into this has been worth it. I wish you could see yourself through my eyes, beautiful. You are capable of so much more than you realise. Celebrate yourself properly, ms nutz. You deserve every bit of happiness today. I love you Miss Mbabazi Asimeng. ♡",
  art: "✦"
};
const retryCopy = {
  eyebrow: "A LITTLE REMINDER FOR MY HONEY BEAR",
  title: "NOT THIS TIME. STILL SO, SO PROUD. ♡",
  message: "Babe, take a breath. I know you wanted a different result, and you’re allowed to feel disappointed. But please don’t let one test make you forget how far you’ve come. I watched you learn, wrestle with those questions, get frustrated, go back, and make time to study even when you had a hundred other things to do. None of that effort disappears because of one result. This is a setback, not a full stop. When you’re ready, take what you learned, get back up and go again. I’ll be beside you, cheering you on every step.",
  german: "Noch nicht, beautiful❤️aber das bedeutet nicht, dass du es nicht schaffen wirst. Schritt für Schritt. Ich glaube an dich. ♡",
  letter: "My babyyy,\n\nPlease read this slowly: I am proud of you, and that does not change today. Not one bit. I’ve seen how hard you’ve worked and how much you’ve grown. I’ve watched you make time to learn, get caught up on a tricky question, and keep going until it made sense. That determination is still yours. One exam cannot take it away.\n\nIf today wasn’t your day, let it become motivation for the next one — not a reason to doubt yourself. Rest if you need to, learn from what happened, and then we go again. Alhamdulillah for the strength to keep trying and for every lesson along the way. No shame, no pressure, and no less love from me. I’m in your corner, Miss Malaika. Always. ♡",
  art: "♡"
};
$("openGift").addEventListener("click", () => { welcome.classList.add("hidden"); choice.classList.remove("hidden"); choice.scrollIntoView({behavior:"smooth", block:"start"}); });
document.querySelectorAll("[data-result]").forEach(button => button.addEventListener("click", () => showResult(button.dataset.result)));
function showResult(type) {
  const copy = type === "pass" ? passCopy : retryCopy;
  $("resultEyebrow").textContent = copy.eyebrow; $("resultTitle").textContent = copy.title;
  $("resultMessage").textContent = copy.message; $("germanNote").textContent = copy.german;
  $("letterText").textContent = copy.letter; $("resultArt").textContent = copy.art;
  choice.classList.add("hidden"); result.classList.remove("hidden"); $("secretNote").classList.add("hidden");
  result.scrollIntoView({behavior:"smooth", block:"start"});

sendAlert(
  "Exam result",
  type === "pass"
    ? "Malaika PASSED her theory test! 🎉"
    : "Malaika selected: Not this time."
);

if (type === "pass") celebrate();
}
document.querySelectorAll(".redeem").forEach(button => button.addEventListener("click", () => {
  button.textContent = "CLAIMED WITH LOVE ✓"; button.classList.add("redeemed"); button.disabled = true;
  showToast(`Coupon saved: ${button.dataset.coupon} ♥`);
  sendAlert(
  "Coupon claimed",
  `Malaika claimed: ${button.dataset.coupon}`
);
}));
$("secretButton").addEventListener("click", () => {
  $("secretNote").classList.toggle("hidden");
  $("secretButton").textContent = $("secretNote").classList.contains("hidden") ? "P.S. THERE’S ONE MORE LITTLE THING… ♡" : "A LITTLE LOVE, JUST FOR YOU ♡";
});
$("restart").addEventListener("click", () => {
  result.classList.add("hidden"); choice.classList.add("hidden"); welcome.classList.remove("hidden");
  document.querySelectorAll(".redeem").forEach(button => { button.disabled = false; button.classList.remove("redeemed"); button.textContent = "REDEEM THIS ♥"; });
  window.scrollTo({top:0, behavior:"smooth"});
});
let toastTimer;
function showToast(message) {
  const toast = $("toast"); toast.textContent = message; toast.classList.remove("hidden");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}
function celebrate() {
  const layer = $("confetti"), colors = ["#d58d96","#e8c99b","#f5d8d2","#b7c6a5","#fff1d9"];
  for (let i=0; i<85; i++) {
    const piece = document.createElement("i"); piece.className = "confetti-piece";
    piece.style.left = `${Math.random()*100}%`; piece.style.background = colors[Math.floor(Math.random()*colors.length)];
    piece.style.animationDelay = `${Math.random()*1.1}s`; piece.style.animationDuration = `${2.3+Math.random()*1.8}s`;
    piece.style.transform = `rotate(${Math.random()*360}deg)`; layer.appendChild(piece);
    setTimeout(() => piece.remove(), 5200);
  }
}
