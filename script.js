const $ = (id) => document.getElementById(id);
const welcome = $("welcome"), choice = $("choice"), result = $("result");
const passCopy = {
  eyebrow: "LOOK AT YOU, MY STAR",
  title: "YOU DID IT, MY PRETTY MALAIKA! ✨",
  message: "YOU PASSED! I hope you’re taking a moment to let that sink in. All the learning, the practice, the nerves and the effort — it brought you here. I am so, so proud of you. You deserve to celebrate this moment, and I hope you feel just how loved you are.",
  german: "Du hast es geschafft! Ich bin unglaublich stolz auf dich. Alhamdulillah — what a beautiful blessing.",
  letter: "My love, congratulations! Today is proof of what you can do when you put your mind to something. Thank God for bringing you through this moment, and may this be one of many beautiful doors opening for you. Keep believing in yourself, because I certainly do. Now please accept your official permission to be spoiled. You earned a celebration — and I have a few ideas. ♡",
  art: "✦"
};
const retryCopy = {
  eyebrow: "A GENTLE REMINDER FOR MY GIRL",
  title: "THIS IS NOT THE END OF YOUR STORY. ♡",
  message: "Take a breath, my love. I know this may not be the result you hoped for, and it’s okay to feel disappointed. But one test cannot measure your intelligence, your worth or what you’re capable of. This is one moment, not your whole journey. Rest, learn what you can from today, and when you’re ready, try again. I’ll be right here cheering you on.",
  german: "Noch nicht — aber bald. Kopf hoch, mein Schatz. Ich glaube an dich, heute und jedes Mal danach.",
  letter: "I want you to remember something: I am proud of you for showing up and trying. You were brave enough to take the test, and you can be brave enough to try again. Thank God for the strength to keep going, even when things don't happen on our timeline. We learn, we grow, and we go again. No pressure from me, no disappointment — just love, encouragement and a very big hug. Your next chapter is still waiting for you. ♡",
  art: "♡"
};

$("openGift").addEventListener("click", () => {
  welcome.classList.add("hidden");
  choice.classList.remove("hidden");
  choice.scrollIntoView({behavior:"smooth", block:"start"});
});

document.querySelectorAll("[data-result]").forEach(button => {
  button.addEventListener("click", () => showResult(button.dataset.result));
});

function showResult(type) {
  const copy = type === "pass" ? passCopy : retryCopy;
  $("resultEyebrow").textContent = copy.eyebrow;
  $("resultTitle").textContent = copy.title;
  $("resultMessage").textContent = copy.message;
  $("germanNote").textContent = copy.german;
  $("letterText").textContent = copy.letter;
  $("resultArt").textContent = copy.art;
  choice.classList.add("hidden");
  result.classList.remove("hidden");
  $("secretNote").classList.add("hidden");
  result.scrollIntoView({behavior:"smooth", block:"start"});
  if (type === "pass") celebrate();
}

document.querySelectorAll(".redeem").forEach(button => {
  button.addEventListener("click", () => {
    button.textContent = "CLAIMED WITH LOVE ✓";
    button.classList.add("redeemed");
    button.disabled = true;
    showToast(`Coupon saved: ${button.dataset.coupon} ♥`);
  });
});

$("secretButton").addEventListener("click", () => {
  $("secretNote").classList.toggle("hidden");
  $("secretButton").textContent = $("secretNote").classList.contains("hidden")
    ? "P.S. THERE’S ONE MORE LITTLE THING… ♡"
    : "A LITTLE LOVE, JUST FOR YOU ♡";
});

$("restart").addEventListener("click", () => {
  result.classList.add("hidden");
  choice.classList.add("hidden");
  welcome.classList.remove("hidden");
  document.querySelectorAll(".redeem").forEach(button => {
    button.disabled = false;
    button.classList.remove("redeemed");
    button.textContent = "REDEEM THIS ♥";
  });
  window.scrollTo({top:0, behavior:"smooth"});
});

let toastTimer;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

function celebrate() {
  const layer = $("confetti");
  const colors = ["#d58d96","#e8c99b","#f5d8d2","#b7c6a5","#fff1d9"];
  for (let i=0; i<85; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random()*100}%`;
    piece.style.background = colors[Math.floor(Math.random()*colors.length)];
    piece.style.animationDelay = `${Math.random()*1.1}s`;
    piece.style.animationDuration = `${2.3+Math.random()*1.8}s`;
    piece.style.transform = `rotate(${Math.random()*360}deg)`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 5200);
  }
}
