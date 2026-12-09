/* ==========================================================
   Made for Anuja 💖 — edit the text below to personalise more
   ========================================================== */

const NICKNAMES = [
  "baby 💕",
  "sunshine ☀️",
  "favourite person 🥰",
  "cutie pie 🍰",
  "whole heart ❤️",
  "favourite notification 📱",
  "reason to smile like an idiot 😁",
  "forever 💍",
];

const REASONS = [
  "Your smile literally fixes my worst days. 😊",
  "The way you pout when you want something. Illegal levels of cute. 😗",
  "You look like a goddess in a saree and a rockstar in sunglasses. How?! 🪷😎",
  "You make ordinary days feel like a festival. 🎉",
  "Your laugh is my favourite song. 🎶",
  "You're the first thing on my mind every morning. ☀️",
  "And the last thing on my mind every night. 🌙",
  "You care so deeply about the people you love. 🤍",
  "Talking to you never gets boring, not even for a second. 💬",
  "You're my best friend AND my girlfriend. Jackpot. 🎰",
  "Your eyes. Just... your eyes. 👀✨",
  "You make me want to be a better person every day. 🌱",
  "Even your tantrums are adorable (don't tell anyone I said that). 🤭",
  "You're beautiful inside and out, and you don't even realise it. 🌸",
  "Being with you feels like home. 🏡",
  "You believe in me even when I don't. 💪",
  "Your hugs could cure literally anything. 🤗",
  "You have the softest heart in the world. 💗",
  "You make my phone the most important thing I own (because you're in it). 📱",
  "I could stare at your pictures for hours. I actually have. 🙈",
  "You're my favourite 'what if' that came true. 🌠",
  "Every love song suddenly makes sense because of you. 🎧",
  "You're stubborn, cute, funny and mine. Perfect combo. 🧩",
  "Simply because you're YOU, Anuja. 💖",
];

const NO_TEXTS = [
  "No",
  "Are you sure? 🤨",
  "Think again, baby 🥺",
  "Wrong button! 😤",
  "Nope, try again 😜",
  "You can't catch me 🏃‍♂️",
  "Pleaseee? 🥹",
  "I'll cry 😭",
  "Just press YES 💖",
];

/* ---------------- Helpers ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rand = (a, b) => Math.random() * (b - a) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function heartPath(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
  ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
  ctx.closePath();
}

function fitCanvas(canvas, opts) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = canvas.clientHeight * dpr;
  const ctx = canvas.getContext("2d", opts);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

/* ---------------- Floating background hearts ---------------- */
(() => {
  const canvas = $("#bg-hearts");
  let ctx = fitCanvas(canvas);
  const colors = ["#ff5c8a", "#ff8fb1", "#e63972", "#ffb3c7", "#c86bfa"];
  const hearts = Array.from({ length: 28 }, () => newHeart(true));

  function newHeart(initial) {
    return {
      x: rand(0, innerWidth),
      y: initial ? rand(0, innerHeight) : innerHeight + 30,
      s: rand(10, 28),
      v: rand(0.3, 1),
      sway: rand(0, Math.PI * 2),
      a: rand(0.15, 0.45),
      c: pick(colors),
    };
  }

  addEventListener("resize", () => (ctx = fitCanvas(canvas)));

  (function loop() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    hearts.forEach((h, i) => {
      h.y -= h.v;
      h.sway += 0.015;
      const x = h.x + Math.sin(h.sway) * 20;
      ctx.globalAlpha = h.a;
      ctx.fillStyle = h.c;
      heartPath(ctx, x, h.y, h.s);
      ctx.fill();
      if (h.y < -40) hearts[i] = newHeart(false);
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  })();
})();

/* ---------------- Confetti ---------------- */
const Confetti = (() => {
  const canvas = $("#confetti");
  let ctx = fitCanvas(canvas);
  const colors = ["#ff5c8a", "#ffd166", "#e63972", "#c86bfa", "#ffb3c7", "#7bdff2", "#ffffff"];
  let parts = [];
  let running = false;

  addEventListener("resize", () => (ctx = fitCanvas(canvas)));

  function burst({ x = innerWidth / 2, y = innerHeight / 2, count = 150, spread = 1 } = {}) {
    for (let i = 0; i < count; i++) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(4, 14) * spread;
      parts.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(3, 8),
        s: rand(6, 14),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.2, 0.2),
        c: pick(colors),
        heart: Math.random() < 0.45,
        life: 1,
      });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  function rain(duration = 3000) {
    const end = Date.now() + duration;
    (function drop() {
      for (let i = 0; i < 6; i++) {
        parts.push({
          x: rand(0, innerWidth), y: -20,
          vx: rand(-2, 2), vy: rand(2, 5),
          s: rand(6, 14), rot: rand(0, 6), vr: rand(-0.2, 0.2),
          c: pick(colors), heart: Math.random() < 0.5, life: 1,
        });
      }
      if (!running) { running = true; requestAnimationFrame(tick); }
      if (Date.now() < end) setTimeout(drop, 60);
    })();
  }

  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts.forEach((p) => {
      p.vy += 0.25;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y > innerHeight * 0.75) p.life -= 0.02;
      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      if (p.heart) { heartPath(ctx, 0, -p.s / 2, p.s * 1.3); ctx.fill(); }
      else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    });
    parts = parts.filter((p) => p.life > 0 && p.y < innerHeight + 50);
    if (parts.length) requestAnimationFrame(tick);
    else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  return { burst, rain };
})();

/* ---------------- Music box (generated, no files needed) ---------------- */
const Music = (() => {
  let ctx, master, timer;
  let step = 0, nextTime = 0, playing = false;
  const STEP = 0.3;
  const chords = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 57, 60, 65]];
  const melody = [
    76, null, 79, null, 77, 76, 74, null,
    74, null, 79, null, 74, 72, 71, null,
    72, null, 76, null, 74, 72, 71, 72,
    69, null, 72, null, 74, null, 76, null,
  ];
  const arp = [1, 2, 3, 2, 1, 2, 3, 2];
  const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function note(m, t, dur, vol, type = "sine") {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq(m);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function schedule() {
    while (nextTime < ctx.currentTime + 0.25) {
      const bar = Math.floor(step / 8) % 4;
      const i = step % 8;
      const chord = chords[bar];
      if (i === 0) note(chord[0], nextTime, 2.2, 0.25);
      note(chord[arp[i]], nextTime, 0.9, 0.08, "triangle");
      const mel = melody[(step % 32)];
      if (mel) {
        note(mel, nextTime, 1.4, 0.22);
        note(mel + 12, nextTime, 0.6, 0.04);
      }
      nextTime += STEP;
      step++;
    }
  }

  function start() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.35;
      master.connect(ctx.destination);
    }
    ctx.resume();
    nextTime = ctx.currentTime + 0.1;
    clearInterval(timer);
    timer = setInterval(schedule, 60);
    playing = true;
    return true;
  }

  function stop() {
    clearInterval(timer);
    if (ctx) ctx.suspend();
    playing = false;
  }

  document.addEventListener("visibilitychange", () => {
    if (!ctx || !playing) return;
    if (document.hidden) ctx.suspend();
    else { ctx.resume(); nextTime = ctx.currentTime + 0.1; }
  });

  return { start, stop, toggle: () => (playing ? stop() : start(), playing), isPlaying: () => playing };
})();

/* ---------------- Intro envelope ---------------- */
(() => {
  const envelope = $("#envelope");
  const enterBtn = $("#enter-btn");
  const musicBtn = $("#music-btn");

  function openEnvelope() {
    if (envelope.classList.contains("open")) return;
    envelope.classList.add("open");
    $("#intro-tap").classList.add("hidden");
    setTimeout(() => enterBtn.classList.remove("hidden"), 1300);
  }
  envelope.addEventListener("click", openEnvelope);
  envelope.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && openEnvelope());

  enterBtn.addEventListener("click", () => {
    $("#intro").classList.add("gone");
    document.body.classList.remove("locked");
    musicBtn.classList.remove("hidden");
    $("#made-by").classList.remove("hidden");
    if (Music.start()) musicBtn.classList.add("playing");
    Confetti.burst({ count: 180 });
    startTypewriter();
  });

  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const on = Music.toggle();
    musicBtn.classList.toggle("playing", on);
    musicBtn.classList.toggle("muted", !on);
  });
})();

/* ---------------- Typewriter ---------------- */
function startTypewriter() {
  const el = $("#typewriter");
  let w = 0, c = 0, deleting = false;
  (function type() {
    const word = NICKNAMES[w];
    const chars = [...word];
    el.textContent = chars.slice(0, c).join("");
    if (!deleting && c < chars.length) { c++; setTimeout(type, 90); }
    else if (!deleting) { deleting = true; setTimeout(type, 1600); }
    else if (c > 0) { c--; setTimeout(type, 40); }
    else { deleting = false; w = (w + 1) % NICKNAMES.length; setTimeout(type, 300); }
  })();
}

/* ---------------- Scroll reveal ---------------- */
(() => {
  const els = $$(".section > *");
  els.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  els.forEach((el) => io.observe(el));
})();

/* ---------------- Tap anywhere for hearts ---------------- */
function spawnTapHearts(x, y, n = 5) {
  const emojis = ["💖", "💕", "💗", "✨", "💓"];
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "tap-heart";
    h.textContent = pick(emojis);
    h.style.left = x + rand(-15, 15) + "px";
    h.style.top = y + rand(-10, 10) + "px";
    h.style.setProperty("--dx", rand(-50, 50) + "px");
    h.style.animationDelay = i * 40 + "ms";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1300);
  }
}
document.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".scratch, .game-box, #intro")) return;
  spawnTapHearts(e.clientX, e.clientY, 4);
});

/* ---------------- Polaroids ---------------- */
$$(".polaroid").forEach((p) =>
  p.addEventListener("click", (e) => {
    p.classList.toggle("flipped");
    if (p.classList.contains("flipped")) spawnTapHearts(e.clientX, e.clientY, 8);
  })
);

/* ---------------- Reasons jar ---------------- */
(() => {
  const jar = $("#jar");
  const note = $("#reason-note");
  const text = $("#reason-text");
  const num = $("#reason-num");
  let deck = shuffle(REASONS);
  let count = 0;

  jar.addEventListener("click", () => {
    jar.classList.remove("shake");
    note.classList.remove("pop");
    void jar.offsetWidth;
    jar.classList.add("shake");
    note.classList.add("pop");
    count++;
    if (!deck.length) {
      text.textContent = "...and infinity more reasons that don't fit in any jar. 💞";
      num.textContent = "#∞";
      deck = shuffle(REASONS);
      Confetti.burst({ count: 80 });
      return;
    }
    text.textContent = deck.pop();
    num.textContent = "#" + count;
  });
})();

/* ---------------- Love meter ---------------- */
(() => {
  const btn = $("#meter-btn");
  const fill = $("#meter-fill");
  const value = $("#meter-value");
  const card = $("#meter-card");

  btn.addEventListener("click", () => {
    btn.disabled = true;
    card.classList.remove("broken");
    let v = 0;
    const steps = [100, 200, 500, 1000, 5000, 99999];
    (function grow() {
      if (v < 100) {
        v += 2;
        fill.style.width = v + "%";
        value.textContent = v + "%";
        setTimeout(grow, 25);
        return;
      }
      let k = 0;
      (function overflow() {
        if (k < steps.length) {
          value.textContent = steps[k].toLocaleString() + "%";
          k++;
          setTimeout(overflow, 350);
        } else {
          value.innerHTML = "∞%<br><small style='font-size:1.2rem'>ERROR: love too big to measure 💥</small>";
          card.classList.add("broken");
          const r = card.getBoundingClientRect();
          Confetti.burst({ x: r.left + r.width / 2, y: r.top + r.height / 2, count: 120 });
          btn.textContent = "Measure again 😏";
          btn.disabled = false;
        }
      })();
    })();
  });
})();

/* ---------------- Catch the kisses game ---------------- */
(() => {
  const box = $("#game-box");
  const startBtn = $("#game-start");
  const win = $("#game-win");
  const countEl = $("#kiss-count");
  const GOAL = 15;
  let score = 0, spawner = null;

  function spawn() {
    const k = document.createElement("span");
    k.className = "kiss";
    k.textContent = pick(["💋", "😘", "💖", "💗", "💋"]);
    k.style.left = rand(5, 85) + "%";
    k.style.animationDuration = rand(2.6, 4.4) + "s";
    k.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      score++;
      countEl.textContent = score;
      const r = box.getBoundingClientRect();
      const pop = document.createElement("span");
      pop.className = "kiss-pop";
      pop.textContent = pick(["+1 😘", "mwah!", "+1 💖", "yay!", "+1 💋"]);
      pop.style.left = e.clientX - r.left - 20 + "px";
      pop.style.top = e.clientY - r.top - 20 + "px";
      box.appendChild(pop);
      setTimeout(() => pop.remove(), 800);
      k.remove();
      if (score >= GOAL) finish();
    });
    k.addEventListener("animationend", () => k.remove());
    box.appendChild(k);
  }

  function start() {
    score = 0;
    countEl.textContent = 0;
    startBtn.classList.add("hidden");
    win.classList.add("hidden");
    spawner = setInterval(spawn, 550);
    spawn();
  }

  function finish() {
    clearInterval(spawner);
    $$(".kiss", box).forEach((k) => k.remove());
    win.classList.remove("hidden");
    const r = box.getBoundingClientRect();
    Confetti.burst({ x: r.left + r.width / 2, y: r.top + r.height / 2, count: 160 });
  }

  startBtn.addEventListener("click", start);
  $("#game-again").addEventListener("click", start);
})();

/* ---------------- Scratch coupons ---------------- */
(() => {
  $$(".scratch").forEach((canvas) => {
    let ctx, drawing = false, moves = 0, done = false;

    function paint() {
      ctx = fitCanvas(canvas, { willReadFrequently: true });
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#ff8fb1");
      g.addColorStop(0.5, "#ffb3c7");
      g.addColorStop(1, "#e679c9");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      for (let i = 0; i < 18; i++) { heartPath(ctx, rand(0, w), rand(0, h), rand(8, 18)); ctx.fill(); }
      ctx.fillStyle = "#fff";
      ctx.font = "700 24px 'Dancing Script', cursive";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Scratch me ✨", w / 2, h / 2);
      ctx.globalCompositeOperation = "destination-out";
    }

    function scratch(e) {
      if (!drawing || done) return;
      const r = canvas.getBoundingClientRect();
      ctx.beginPath();
      ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2);
      ctx.fill();
      if (++moves % 12 === 0) checkCleared();
    }

    function checkCleared() {
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 64) { total++; if (data[i] === 0) clear++; }
      if (clear / total > 0.5) {
        done = true;
        canvas.classList.add("done");
        const r = canvas.getBoundingClientRect();
        Confetti.burst({ x: r.left + r.width / 2, y: r.top + r.height / 2, count: 60, spread: 0.6 });
      }
    }

    canvas.addEventListener("pointerdown", (e) => { drawing = true; canvas.setPointerCapture(e.pointerId); scratch(e); });
    canvas.addEventListener("pointermove", scratch);
    ["pointerup", "pointercancel"].forEach((ev) => canvas.addEventListener(ev, () => (drawing = false)));

    paint();
    if (document.fonts) document.fonts.ready.then(() => !moves && paint());
    addEventListener("resize", () => !done && !moves && paint());
  });
})();

/* ---------------- The big question ---------------- */
(() => {
  const yes = $("#yes-btn");
  const no = $("#no-btn");
  let tries = 0;

  function runAway(e) {
    if (e) e.preventDefault();
    tries++;
    if (!no.classList.contains("runaway")) {
      const r = no.getBoundingClientRect();
      no.style.left = r.left + "px";
      no.style.top = r.top + "px";
      no.classList.add("runaway");
      document.body.appendChild(no);
    }
    no.textContent = NO_TEXTS[Math.min(tries, NO_TEXTS.length - 1)];
    requestAnimationFrame(() => {
      const bw = no.offsetWidth, bh = no.offsetHeight;
      no.style.left = rand(10, innerWidth - bw - 10) + "px";
      no.style.top = rand(60, innerHeight - bh - 60) + "px";
    });
    yes.style.transform = `scale(${Math.min(1 + tries * 0.15, 2.2)})`;
  }

  no.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && runAway(e));
  no.addEventListener("pointerdown", runAway);
  no.addEventListener("click", runAway);

  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && no.classList.contains("runaway")) no.style.visibility = "hidden";
    else no.style.visibility = "";
  });
  io.observe($("#question"));

  yes.addEventListener("click", () => {
    no.remove();
    yes.style.transform = "";
    $(".q-text").textContent = "Yayyy! I love you more, baby! 🥳💖";
    $("#q-buttons").classList.add("hidden");
    const finale = $("#finale");
    finale.classList.remove("hidden");
    $$("#finale > *").forEach((el) => el.classList.add("visible"));
    Confetti.burst({ count: 250, spread: 1.2 });
    Confetti.rain(3500);
    setTimeout(() => finale.scrollIntoView({ behavior: "smooth" }), 700);
  });

  $("#replay-btn").addEventListener("click", () => {
    Confetti.burst({ count: 220, spread: 1.2 });
    Confetti.rain(2000);
  });
})();
